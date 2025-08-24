class HomeInventoryManager {
    constructor() {
        this.inventory = {
            rooms: [],
            selectedRoom: null,
            selectedSubsection: null
        };
        
        this.init();
    }

    init() {
        this.loadInventory();
        this.setupEventListeners();
        this.renderRoomsList();
        this.updateButtonStates();
    }

    setupEventListeners() {
        // Modal buttons
        document.getElementById('addRoomBtn').addEventListener('click', () => this.showModal('addRoomModal'));
        document.getElementById('addSubsectionBtn').addEventListener('click', () => this.showModal('addSubsectionModal'));
        document.getElementById('addItemBtn').addEventListener('click', () => this.showModal('addItemModal'));

        // Modal close buttons
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => this.closeModal(e.target.closest('.modal').id));
        });

        // Form submissions
        document.getElementById('addRoomForm').addEventListener('submit', (e) => this.handleAddRoom(e));
        document.getElementById('addSubsectionForm').addEventListener('submit', (e) => this.handleAddSubsection(e));
        document.getElementById('addItemForm').addEventListener('submit', (e) => this.handleAddItem(e));

        // Search functionality
        document.getElementById('searchBtn').addEventListener('click', () => this.performSearch());
        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.performSearch();
        });

        // Export/Import functionality
        document.getElementById('exportDataBtn').addEventListener('click', () => this.exportData());
        document.getElementById('importDataBtn').addEventListener('click', () => this.importData());
        
        // Test button
        document.getElementById('testBtn').addEventListener('click', () => this.testSelection());

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target.id);
            }
        });
    }

    showModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
        this.clearModalForms();
    }

    closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
        this.clearModalForms();
    }

    clearModalForms() {
        document.querySelectorAll('form').forEach(form => form.reset());
    }

    handleAddRoom(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const roomName = formData.get('roomName') || document.getElementById('roomName').value;
        const roomDescription = formData.get('roomDescription') || document.getElementById('roomDescription').value;

        if (!roomName.trim()) return;

        const newRoom = {
            id: Date.now().toString(),
            name: roomName.trim(),
            description: roomDescription.trim(),
            subsections: []
        };

        this.inventory.rooms.push(newRoom);
        this.saveInventory();
        this.renderRoomsList();
        this.closeModal('addRoomModal');
        this.showNotification('Room added successfully!', 'success');
    }

    handleAddSubsection(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const subsectionName = formData.get('subsectionName') || document.getElementById('subsectionName').value;
        const subsectionDescription = formData.get('subsectionDescription') || document.getElementById('subsectionDescription').value;

        if (!subsectionName.trim() || !this.inventory.selectedRoom) return;

        const newSubsection = {
            id: Date.now().toString(),
            name: subsectionName.trim(),
            description: subsectionDescription.trim(),
            items: []
        };

        this.inventory.selectedRoom.subsections.push(newSubsection);
        this.saveInventory();
        this.renderRoomsList();
        this.closeModal('addSubsectionModal');
        this.showNotification('Subsection added successfully!', 'success');
    }

    handleAddItem(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const itemName = formData.get('itemName') || document.getElementById('itemName').value;
        const itemDescription = formData.get('itemDescription') || document.getElementById('itemDescription').value;
        const itemQuantity = parseInt(formData.get('itemQuantity') || document.getElementById('itemQuantity').value) || 1;

        if (!itemName.trim() || !this.inventory.selectedSubsection) return;

        const newItem = {
            id: Date.now().toString(),
            name: itemName.trim(),
            description: itemDescription.trim(),
            quantity: itemQuantity
        };

        this.inventory.selectedSubsection.items.push(newItem);
        this.saveInventory();
        this.renderRoomsList();
        this.closeModal('addItemModal');
        this.showNotification('Item added successfully!', 'success');
    }

    selectRoom(roomId) {
        console.log('Selecting room:', roomId);
        this.inventory.selectedRoom = this.inventory.rooms.find(room => room.id === roomId);
        this.inventory.selectedSubsection = null;
        console.log('Selected room:', this.inventory.selectedRoom);
        this.updateButtonStates();
        this.renderRoomView();
        
        // Expand the room content to show subsections
        const roomContent = document.getElementById(`room-${roomId}`);
        if (roomContent) {
            roomContent.style.display = 'block';
            const icon = roomContent.previousElementSibling.querySelector('i');
            icon.className = 'fas fa-chevron-up';
        }
    }

    selectSubsection(subsectionId) {
        if (!this.inventory.selectedRoom) return;
        
        this.inventory.selectedSubsection = this.inventory.selectedRoom.subsections.find(
            subsection => subsection.id === subsectionId
        );
        this.updateButtonStates();
        
        // Expand the subsection content to show items
        const subsectionContent = document.getElementById(`subsection-${subsectionId}`);
        if (subsectionContent) {
            subsectionContent.style.display = 'block';
            const icon = subsectionContent.previousElementSibling.querySelector('i');
            icon.className = 'fas fa-chevron-up';
        }
    }

    updateButtonStates() {
        const addSubsectionBtn = document.getElementById('addSubsectionBtn');
        const addItemBtn = document.getElementById('addItemBtn');

        // Update subsection button
        if (this.inventory.selectedRoom) {
            addSubsectionBtn.disabled = false;
            addSubsectionBtn.innerHTML = '<i class="fas fa-folder-plus"></i> Add Subsection to ' + this.inventory.selectedRoom.name;
            
            // Highlight selected room
            this.highlightSelected('room');
        } else {
            addSubsectionBtn.disabled = true;
            addSubsectionBtn.innerHTML = '<i class="fas fa-folder-plus"></i> Add Subsection<br><small style="display: block; margin-top: 5px; opacity: 0.8;">Select a room first</small>';
        }

        // Update item button
        if (this.inventory.selectedSubsection) {
            addItemBtn.disabled = false;
            addItemBtn.innerHTML = '<i class="fas fa-box"></i> Add Item to ' + this.inventory.selectedSubsection.name;
            
            // Highlight selected subsection
            this.highlightSelected('subsection');
        } else {
            addItemBtn.disabled = true;
            addItemBtn.innerHTML = '<i class="fas fa-box"></i> Add Item<br><small style="display: block; margin-top: 5px; opacity: 0.8;">Select a subsection first</small>';
        }
    }

    highlightSelected(type) {
        // Remove previous highlights
        document.querySelectorAll('.room-header, .subsection-header').forEach(header => {
            header.style.background = '';
            header.style.border = '';
        });

        if (type === 'room' && this.inventory.selectedRoom) {
            const roomHeader = document.querySelector(`[onclick*="selectRoom('${this.inventory.selectedRoom.id}')"]`);
            if (roomHeader) {
                roomHeader.style.background = '#e3f2fd';
                roomHeader.style.border = '2px solid #2196f3';
            }
        } else if (type === 'subsection' && this.inventory.selectedSubsection) {
            const subsectionHeader = document.querySelector(`[onclick*="selectSubsection('${this.inventory.selectedSubsection.id}')"]`);
            if (subsectionHeader) {
                subsectionHeader.style.background = '#e8f5e8';
                subsectionHeader.style.border = '2px solid #4caf50';
            }
        }
    }

    renderRoomsList() {
        const roomsList = document.getElementById('roomsList');
        roomsList.innerHTML = '';

        if (this.inventory.rooms.length === 0) {
            roomsList.innerHTML = '<p style="color: #6c757d; text-align: center; font-style: italic;">No rooms added yet</p>';
            return;
        }

        this.inventory.rooms.forEach(room => {
            const roomElement = this.createRoomElement(room);
            roomsList.appendChild(roomElement);
        });
    }

    createRoomElement(room) {
        const roomDiv = document.createElement('div');
        roomDiv.className = 'room-item';
        roomDiv.innerHTML = `
            <div class="room-header" onclick="inventoryManager.selectRoom('${room.id}')">
                <span>${room.name}</span>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="room-content" id="room-${room.id}" style="display: none;">
                ${this.renderSubsections(room)}
            </div>
        `;
        return roomDiv;
    }

    renderSubsections(room) {
        if (room.subsections.length === 0) {
            return '<p style="color: #6c757d; text-align: center; font-style: italic; margin: 10px 0;">No subsections</p>';
        }

        return room.subsections.map(subsection => `
            <div class="subsection-item">
                <div class="subsection-header" onclick="inventoryManager.selectSubsection('${subsection.id}')">
                    <span>${subsection.name}</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="subsection-content" id="subsection-${subsection.id}" style="display: none;">
                    ${this.renderItems(subsection)}
                </div>
            </div>
        `).join('');
    }

    renderItems(subsection) {
        if (subsection.items.length === 0) {
            return '<p style="color: #6c757d; text-align: center; font-style: italic; margin: 10px 0;">No items</p>';
        }

        return `
            <ul class="item-list">
                ${subsection.items.map(item => `
                    <li>
                        <div class="item-info">
                            <div class="item-name">${item.name}</div>
                            ${item.description ? `<div class="item-description">${item.description}</div>` : ''}
                        </div>
                        <span class="item-quantity">${item.quantity}</span>
                    </li>
                `).join('')}
            </ul>
        `;
    }

    toggleRoom(roomId) {
        const roomContent = document.getElementById(`room-${roomId}`);
        const icon = roomContent.previousElementSibling.querySelector('i');
        
        if (roomContent.style.display === 'none') {
            roomContent.style.display = 'block';
            icon.className = 'fas fa-chevron-up';
        } else {
            roomContent.style.display = 'none';
            icon.className = 'fas fa-chevron-down';
        }
    }

    toggleSubsection(roomId, subsectionId) {
        const subsectionContent = document.getElementById(`subsection-${subsectionId}`);
        const icon = subsectionContent.previousElementSibling.querySelector('i');
        
        if (subsectionContent.style.display === 'none') {
            subsectionContent.style.display = 'block';
            icon.className = 'fas fa-chevron-up';
        } else {
            subsectionContent.style.display = 'none';
            icon.className = 'fas fa-chevron-down';
        }
    }

    renderRoomView() {
        if (!this.inventory.selectedRoom) {
            this.showWelcomeMessage();
            return;
        }

        const contentDisplay = document.getElementById('contentDisplay');
        contentDisplay.innerHTML = `
            <div class="room-view">
                <h1 class="room-title">${this.inventory.selectedRoom.name}</h1>
                ${this.inventory.selectedRoom.description ? `<p style="color: #6c757d; margin-bottom: 20px;">${this.inventory.selectedRoom.description}</p>` : ''}
                <div class="subsection-grid">
                    ${this.renderSubsectionCards()}
                </div>
            </div>
        `;
    }

    renderSubsectionCards() {
        if (this.inventory.selectedRoom.subsections.length === 0) {
            return '<p style="color: #6c757d; text-align: center; font-style: italic; grid-column: 1 / -1;">No subsections in this room yet</p>';
        }

        return this.inventory.selectedRoom.subsections.map(subsection => `
            <div class="subsection-card">
                <h3>${subsection.name}</h3>
                ${subsection.description ? `<p style="color: #6c757d; margin-bottom: 15px;">${subsection.description}</p>` : ''}
                <div class="item-list">
                    ${subsection.items.length === 0 ? 
                        '<p style="color: #6c757d; text-align: center; font-style: italic;">No items</p>' :
                        subsection.items.map(item => `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #f1f3f4;">
                                <div>
                                    <div style="font-weight: 500; color: #495057;">${item.name}</div>
                                    ${item.description ? `<div style="font-size: 0.8rem; color: #6c757d;">${item.description}</div>` : ''}
                                </div>
                                <span class="item-quantity">${item.quantity}</span>
                            </div>
                        `).join('')
                    }
                </div>
            </div>
        `).join('');
    }

    showWelcomeMessage() {
        const contentDisplay = document.getElementById('contentDisplay');
        contentDisplay.innerHTML = `
            <div class="welcome-message">
                <i class="fas fa-search fa-3x"></i>
                <h2>Welcome to Your Home Inventory</h2>
                <p>Add rooms, subsections, and items to get started. Use the search bar to find items quickly!</p>
            </div>
        `;
    }

    performSearch() {
        const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
        
        if (!searchTerm) {
            this.showWelcomeMessage();
            return;
        }

        const results = this.searchItems(searchTerm);
        this.displaySearchResults(results, searchTerm);
    }

    searchItems(searchTerm) {
        const results = [];
        
        this.inventory.rooms.forEach(room => {
            room.subsections.forEach(subsection => {
                subsection.items.forEach(item => {
                    if (item.name.toLowerCase().includes(searchTerm) || 
                        (item.description && item.description.toLowerCase().includes(searchTerm))) {
                        results.push({
                            ...item,
                            roomName: room.name,
                            subsectionName: subsection.name
                        });
                    }
                });
            });
        });

        return results;
    }

    displaySearchResults(results, searchTerm) {
        const contentDisplay = document.getElementById('contentDisplay');
        
        if (results.length === 0) {
            contentDisplay.innerHTML = `
                <div class="search-results">
                    <h3>Search Results for "${searchTerm}"</h3>
                    <p style="color: #6c757d; text-align: center; font-style: italic;">No items found matching your search.</p>
                </div>
            `;
            return;
        }

        contentDisplay.innerHTML = `
            <div class="search-results">
                <h3>Search Results for "${searchTerm}" (${results.length} items found)</h3>
                ${results.map(item => `
                    <div class="result-item">
                        <div class="result-location">${item.roomName} → ${item.subsectionName}</div>
                        <div class="result-name">${item.name}</div>
                        ${item.description ? `<div class="result-description">${item.description}</div>` : ''}
                        <div style="margin-top: 8px;">
                            <span class="item-quantity">${item.quantity}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#28a745' : '#007bff'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 1001;
            animation: slideInRight 0.3s ease-out;
        `;
        notification.textContent = message;

        // Add animation keyframes
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    saveInventory() {
        localStorage.setItem('homeInventory', JSON.stringify(this.inventory));
    }

    loadInventory() {
        const saved = localStorage.getItem('homeInventory');
        if (saved) {
            this.inventory = { ...this.inventory, ...JSON.parse(saved) };
        }
    }

    exportData() {
        const dataToExport = {
            rooms: this.inventory.rooms,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };
        
        const dataStr = JSON.stringify(dataToExport, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `home-inventory-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        this.showNotification('Data exported successfully!', 'success');
    }

    importData() {
        // Check if we're on mobile
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        if (isMobile) {
            this.showMobileImportOptions();
        } else {
            this.showFilePicker();
        }
    }

    showMobileImportOptions() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'block';
        
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 400px;">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2><i class="fas fa-mobile-alt"></i> Import Data on Mobile</h2>
                
                <div style="margin-bottom: 20px;">
                    <p style="color: #6c757d; margin-bottom: 15px;">
                        Choose how you want to import your data:
                    </p>
                </div>
                
                <button class="btn btn-primary" style="margin-bottom: 10px;" onclick="inventoryManager.showFilePicker(); this.parentElement.parentElement.remove();">
                    <i class="fas fa-file"></i> Browse Files
                </button>
                
                <button class="btn btn-info" style="margin-bottom: 10px;" onclick="inventoryManager.showPasteOption(); this.parentElement.parentElement.remove();">
                    <i class="fas fa-paste"></i> Paste JSON Text
                </button>
                
                <button class="btn btn-warning" onclick="inventoryManager.showMobileInstructions(); this.parentElement.parentElement.remove();">
                    <i class="fas fa-question-circle"></i> Help - Can't Find File
                </button>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    showFilePicker() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json,application/json,text/plain';
        input.multiple = false;
        
        // Add mobile-specific attributes
        input.setAttribute('capture', 'false');
        input.setAttribute('webkitdirectory', 'false');
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            this.processImportedFile(file);
        };
        
        input.click();
    }

    showPasteOption() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'block';
        
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2><i class="fas fa-paste"></i> Paste JSON Data</h2>
                
                <div style="margin-bottom: 20px;">
                    <p style="color: #6c757d; margin-bottom: 15px;">
                        Copy the content from your exported JSON file and paste it here:
                    </p>
                </div>
                
                <div class="form-group">
                    <label for="jsonPaste">JSON Data:</label>
                    <textarea id="jsonPaste" rows="10" placeholder="Paste your JSON data here..."></textarea>
                </div>
                
                <button class="btn btn-primary" onclick="inventoryManager.importFromPaste(); this.parentElement.parentElement.remove();">
                    <i class="fas fa-upload"></i> Import from Text
                </button>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    showMobileInstructions() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'block';
        
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
                <h2><i class="fas fa-question-circle"></i> Finding Your File on Mobile</h2>
                
                <div style="margin-bottom: 20px;">
                    <h3 style="color: #495057; margin-bottom: 10px;">📱 Android:</h3>
                    <ul style="margin: 0 0 15px 20px; color: #6c757d;">
                        <li>Open "Files" or "My Files" app</li>
                        <li>Go to "Downloads" folder</li>
                        <li>Look for "home-inventory-*.json"</li>
                        <li>Or use "Browse" option in file picker</li>
                    </ul>
                    
                    <h3 style="color: #495057; margin-bottom: 10px;">🍎 iPhone:</h3>
                    <ul style="margin: 0 0 15px 20px; color: #6c757d;">
                        <li>Open "Files" app</li>
                        <li>Go to "Downloads" or "On My iPhone"</li>
                        <li>Look for your JSON file</li>
                    </ul>
                </div>
                
                <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove();">
                    <i class="fas fa-check"></i> Got It
                </button>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    importFromPaste() {
        const jsonText = document.getElementById('jsonPaste').value.trim();
        
        if (!jsonText) {
            this.showNotification('Please paste some JSON data', 'error');
            return;
        }
        
        try {
            const importedData = JSON.parse(jsonText);
            this.processImportedData(importedData);
        } catch (error) {
            this.showNotification('Invalid JSON format. Please check your data.', 'error');
            console.error('JSON parse error:', error);
        }
    }

    processImportedFile(file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedData = JSON.parse(event.target.result);
                this.processImportedData(importedData);
            } catch (error) {
                this.showNotification('Error reading file. Please check the format.', 'error');
                console.error('File read error:', error);
            }
        };
        reader.readAsText(file);
    }

    processImportedData(importedData) {
        if (importedData.rooms && Array.isArray(importedData.rooms)) {
            this.inventory.rooms = importedData.rooms;
            this.saveInventory();
            this.renderRoomsList();
            this.showNotification('Data imported successfully!', 'success');
            
            // Show imported data
            if (this.inventory.rooms.length > 0) {
                this.showNotification(`Imported ${this.inventory.rooms.length} rooms`, 'info');
            }
        } else {
            this.showNotification('Invalid data format. File must contain rooms array.', 'error');
        }
    }

    testSelection() {
        console.log('=== TESTING SELECTION ===');
        console.log('Selected Room:', this.inventory.selectedRoom);
        console.log('Selected Subsection:', this.inventory.selectedSubsection);
        console.log('Total Rooms:', this.inventory.rooms.length);
        
        if (this.inventory.rooms.length > 0) {
            console.log('First Room:', this.inventory.rooms[0]);
            console.log('First Room Subsections:', this.inventory.rooms[0].subsections);
        }
        
        this.showNotification('Check console for selection status', 'info');
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.inventoryManager = new HomeInventoryManager();
    
    // Register service worker for PWA functionality
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('ServiceWorker registration successful');
            })
            .catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
    }
});
