# Home Inventory Manager

A modern, responsive web application to help you organize and locate items in your home. Perfect for keeping track of where things are stored across different rooms and storage areas.

## Features

### 🏠 **Room Management**
- Add unlimited rooms (e.g., Living Room, Kitchen, Bedroom, Garage)
- Each room can have an optional description
- Rooms are displayed in an organized sidebar

### 📁 **Subsection Organization**
- Create subsections within each room (e.g., Cabinet, Drawer, Shelf, Closet)
- Organize storage areas logically
- Add descriptions for better organization

### 📦 **Item Tracking**
- Add items with names, descriptions, and quantities
- Items are automatically organized by room and subsection
- Easy to see what's stored where

### 🔍 **Smart Search**
- Search across all items by name or description
- Results show exact location (Room → Subsection)
- Quick item location without browsing

### 💾 **Data Persistence**
- All data is saved locally in your browser
- No need for accounts or internet connection
- Data persists between sessions

## How to Use

### Getting Started

1. **Open the app** by opening `index.html` in your web browser
2. **Add your first room** using the "Add Room" button
3. **Select a room** by clicking on it in the sidebar
4. **Add subsections** to organize storage areas within the room
5. **Add items** to track what's stored in each subsection

### Step-by-Step Workflow

#### 1. Adding a Room
- Click "Add Room" button
- Enter room name (e.g., "Kitchen")
- Add optional description
- Click "Add Room"

#### 2. Adding a Subsection
- Select a room from the sidebar
- Click "Add Subsection" button
- Enter subsection name (e.g., "Upper Cabinet")
- Add optional description
- Click "Add Subsection"

#### 3. Adding Items
- Select a subsection within a room
- Click "Add Item" button
- Enter item name (e.g., "Coffee Mugs")
- Add optional description
- Set quantity
- Click "Add Item"

#### 4. Finding Items
- Use the search bar at the top
- Type item name or description
- Results show exact location (Room → Subsection)
- Click on rooms in sidebar to browse organized view

### Example Setup

Here's how you might organize your kitchen:

```
Kitchen
├── Upper Cabinet
│   ├── Coffee Mugs (6)
│   ├── Plates (8)
│   └── Bowls (4)
├── Lower Cabinet
│   ├── Pots and Pans
│   └── Baking Sheets
├── Drawer
│   ├── Silverware
│   └── Kitchen Tools
└── Pantry
    ├── Canned Goods
    └── Dry Ingredients
```

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: Local Storage (browser-based)
- **Responsive**: Works on desktop, tablet, and mobile
- **No Dependencies**: Pure vanilla JavaScript, no frameworks required
- **Cross-browser**: Compatible with all modern browsers

## File Structure

```
home-inventory-manager/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── demo-data.js        # Sample data for testing
├── manifest.json       # PWA manifest for mobile installation
├── sw.js              # Service worker for offline functionality
├── create-icons.html   # Tool to generate app icons
├── deploy-instructions.md # Detailed deployment guide
└── README.md           # This file
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Local Storage

The app uses your browser's local storage to save all inventory data. This means:
- Data is stored locally on your device
- No data is sent to external servers
- Data persists between browser sessions
- Clearing browser data will remove your inventory

## Tips for Best Organization

1. **Be Consistent**: Use similar naming conventions for rooms and subsections
2. **Be Specific**: Instead of "Stuff", use "Books" or "Electronics"
3. **Use Descriptions**: Add helpful descriptions for better context
4. **Regular Updates**: Update your inventory when you move or reorganize items
5. **Logical Grouping**: Group similar items in the same subsections

## Troubleshooting

### App Not Working?
- Make sure you're using a modern web browser
- Check that all files are in the same folder
- Try refreshing the page

### Data Lost?
- Check if you cleared your browser data
- Local storage data is tied to the specific browser and domain
- Consider backing up important inventory data

### Search Not Working?
- Make sure you've added some items first
- Check spelling in your search terms
- Try searching for partial item names

## Future Enhancements

Potential features for future versions:
- Export/Import functionality
- Categories and tags for items
- Photo attachments for items
- Multiple user support
- Cloud backup options
- Barcode scanning
- Inventory reports and statistics

## 📱 **Mobile Deployment**

### **Make it Work on Phones:**

1. **Generate App Icons:**
   - Open `create-icons.html` in your browser
   - Download all icon sizes
   - Create an `icons` folder and place icons there

2. **Deploy Online (Free Options):**
   - **GitHub Pages:** Upload to GitHub and enable Pages
   - **Netlify:** Drag & drop your folder
   - **Vercel:** Connect your GitHub repo

3. **Install on Phones:**
   - **Android:** Chrome → Menu → "Add to Home screen"
   - **iPhone:** Safari → Share → "Add to Home Screen"

### **Share with Others:**
- Send them the URL
- They can install it like a native app
- Works on any phone with internet

**📖 See `deploy-instructions.md` for detailed steps!**

## Support

This is a standalone application that runs entirely in your browser. For issues or questions:
- Check that all files are present and properly named
- Ensure your browser supports local storage
- Try opening the browser's developer console for error messages

---

**Happy Organizing!** 🎉
