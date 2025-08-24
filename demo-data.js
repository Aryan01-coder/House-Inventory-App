// Demo data for Home Inventory Manager
// To use this demo data, open the browser console and run: loadDemoData()

function loadDemoData() {
    const demoInventory = {
        rooms: [
            {
                id: "1",
                name: "Kitchen",
                description: "Main kitchen area with cooking and storage",
                subsections: [
                    {
                        id: "1-1",
                        name: "Upper Cabinet",
                        description: "Storage above the counter",
                        items: [
                            { id: "1-1-1", name: "Coffee Mugs", description: "Various coffee mugs", quantity: 6 },
                            { id: "1-1-2", name: "Plates", description: "Dinner plates", quantity: 8 },
                            { id: "1-1-3", name: "Bowls", description: "Soup and cereal bowls", quantity: 4 }
                        ]
                    },
                    {
                        id: "1-2",
                        name: "Lower Cabinet",
                        description: "Storage below the counter",
                        items: [
                            { id: "1-2-1", name: "Pots and Pans", description: "Cooking pots and frying pans", quantity: 5 },
                            { id: "1-2-2", name: "Baking Sheets", description: "Cookie sheets and baking pans", quantity: 3 }
                        ]
                    },
                    {
                        id: "1-3",
                        name: "Drawer",
                        description: "Kitchen utensils and tools",
                        items: [
                            { id: "1-3-1", name: "Silverware", description: "Forks, spoons, knives", quantity: 12 },
                            { id: "1-3-2", name: "Kitchen Tools", description: "Spatulas, whisks, tongs", quantity: 8 }
                        ]
                    }
                ]
            },
            {
                id: "2",
                name: "Living Room",
                description: "Main living area and entertainment space",
                subsections: [
                    {
                        id: "2-1",
                        name: "Entertainment Center",
                        description: "TV and media equipment",
                        items: [
                            { id: "2-1-1", name: "TV Remote", description: "Samsung TV remote control", quantity: 1 },
                            { id: "2-1-2", name: "DVD Player", description: "Blu-ray DVD player", quantity: 1 },
                            { id: "2-1-3", name: "Cables", description: "HDMI and power cables", quantity: 4 }
                        ]
                    },
                    {
                        id: "2-2",
                        name: "Bookshelf",
                        description: "Books and decorative items",
                        items: [
                            { id: "2-2-1", name: "Novels", description: "Fiction books", quantity: 15 },
                            { id: "2-2-2", name: "Photo Frames", description: "Family photos", quantity: 6 }
                        ]
                    }
                ]
            },
            {
                id: "3",
                name: "Bedroom",
                description: "Main bedroom with closet storage",
                subsections: [
                    {
                        id: "3-1",
                        name: "Closet",
                        description: "Clothes and accessories",
                        items: [
                            { id: "3-1-1", name: "Winter Clothes", description: "Sweaters and jackets", quantity: 8 },
                            { id: "3-1-2", name: "Shoes", description: "Various footwear", quantity: 12 }
                        ]
                    },
                    {
                        id: "3-2",
                        name: "Nightstand",
                        description: "Bedside storage",
                        items: [
                            { id: "3-2-1", name: "Books", description: "Bedtime reading", quantity: 3 },
                            { id: "3-2-2", name: "Phone Charger", description: "USB phone charger", quantity: 1 }
                        ]
                    }
                ]
            }
        ],
        selectedRoom: null,
        selectedSubsection: null
    };

    // Save demo data to localStorage
    localStorage.setItem('homeInventory', JSON.stringify(demoInventory));
    
    // Reload the page to show demo data
    alert('Demo data loaded! The page will refresh to show the sample inventory.');
    location.reload();
}

// Add a button to the page for easy demo data loading
function addDemoButton() {
    const header = document.querySelector('header');
    const demoButton = document.createElement('button');
    demoButton.innerHTML = '<i class="fas fa-play"></i> Load Demo Data';
    demoButton.style.cssText = `
        background: #ffc107;
        color: #212529;
        border: none;
        padding: 10px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 0.9rem;
        font-weight: 500;
        margin-top: 15px;
        transition: all 0.3s;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    `;
    demoButton.onclick = loadDemoData;
    demoButton.onmouseover = function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    };
    demoButton.onmouseout = function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    };
    
    header.appendChild(demoButton);
}

// Auto-add demo button when page loads
document.addEventListener('DOMContentLoaded', addDemoButton);

console.log('Demo data script loaded! Use loadDemoData() to load sample inventory data.');
