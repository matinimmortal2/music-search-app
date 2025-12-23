# 🎵 Music Search App

A beautiful, responsive music search application that allows users to search for songs, artists, and albums using the iTunes API. Features a modern dark purple theme with smooth animations and full mobile responsiveness.

## ✨ Features

- **Free API Integration**: Uses iTunes API (no API key required)
- **Modern UI/UX**: Dark purple theme with smooth animations
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Music Search**: Search by song name, artist, or album
- **Music Cards**: Beautiful card-based display with artwork
- **Audio Preview**: Play 30-second previews directly in the browser
- **Auto-load**: Automatically loads random music on page load
- **Error Handling**: User-friendly error messages
- **Loading States**: Smooth loading animations
- **RTL Support**: Right-to-left layout for Persian/Arabic languages

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - works with static file hosting
- No API key needed

### Installation

1. Clone or download this repository
2. Open `music-search.html` in your web browser
3. That's it! No build process or dependencies required.

### File Structure

```
music-search-app/
│
├── music-search.html    # Main HTML file
├── music-style.css      # Styles and animations
├── music-api.js         # JavaScript logic and API integration
└── README.md           # This file
```

## 🎨 Design Features

### Color Scheme
- **Background**: Dark gradient (black to deep purple)
- **Accents**: Purple (#8a2be2) and dark purple (#4b0082)
- **Text**: White and light purple (#dda0dd)

### Animations
- Smooth fade-in animations for cards
- Hover effects with scale and glow
- Pulsing background effects
- Ripple effects on buttons
- Staggered card entrance animations
- Smooth transitions on all interactive elements

### Responsive Breakpoints
- **Desktop**: > 768px
- **Tablet**: ≤ 768px
- **Mobile**: ≤ 480px
- **Small Mobile**: ≤ 360px

## 📱 Mobile Optimizations

- Touch-friendly button sizes
- Optimized animations for better performance
- Horizontal scrollable card layout
- Snap scrolling for smooth navigation
- Reduced animation complexity on mobile devices
- Disabled hover effects on touch devices

## 🔧 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations and gradients
- **JavaScript (ES6+)**: Async/await, Fetch API
- **iTunes Search API**: Free music data source

## 📖 Usage

1. **Search Music**: 
   - Enter a song name, artist, or album in the search box
   - Click the search button or press Enter
   - Results will appear as scrollable cards

2. **Browse Music**:
   - The app automatically loads random music on page load
   - Scroll horizontally to browse through music cards

3. **Play Preview**:
   - Click the play button on the audio player in each card
   - Listen to 30-second previews

4. **View on iTunes**:
   - Click the "View on iTunes" button
   - Opens the track page in the iTunes Store

## 🎯 API Information

This project uses the **iTunes Search API**, which is:
- Completely free
- No authentication required
- No rate limits (within reasonable use)
- Returns up to 200 results per query

### API Endpoint
```
https://itunes.apple.com/search?term={query}&media=music&limit=100
```

## 🌟 Key Features Explained

### Auto-load Random Music
On page load, the app automatically searches for music using various keywords and displays up to 100 random tracks.

### Error Handling
- Validates empty search queries
- Handles network errors gracefully
- Shows user-friendly error messages in Persian
- Auto-hides error messages after 5 seconds

### Loading States
- Smooth spinner animation during API calls
- Prevents multiple simultaneous requests
- Clears previous results before showing new ones

## 🎨 Customization

### Changing Colors
Edit the color values in `music-style.css`:
- Primary purple: `#8a2be2`
- Dark purple: `#4b0082`
- Light purple: `#dda0dd`

### Adjusting Animations
Modify animation durations and easing functions in the CSS file:
- `transition: all 0.3s ease`
- `animation: fadeIn 0.8s ease-out`

### Changing API Limit
In `music-api.js`, modify the limit parameter:
```javascript
`${API_BASE_URL}?term=${encodeURIComponent(query)}&media=music&limit=100`
```

## 🖼️ Screenshots

Below are sample views of the app. Images are scaled by width to keep the original aspect ratio:

<img src="https://github.com/user-attachments/assets/b1970b5b-dcaf-4a37-8fb9-ff9eb035c1db" alt="Home view" width="400">

<img src="https://github.com/user-attachments/assets/1c7097b7-20cb-4ef3-aa9a-d60879c97fd5" alt="Results view" width="200">

<img src="https://github.com/user-attachments/assets/420f64ac-556c-43b6-bd20-1be7cf03628d" alt="Mobile layout" width="400">

## 📝 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Known Issues

- Some tracks may not have preview URLs
- Artwork may be missing for older tracks
- API responses depend on iTunes database availability

## 🔮 Future Enhancements

Potential improvements:
- [ ] Add favorites/bookmark functionality
- [ ] Implement playlist creation
- [ ] Add music genre filtering
- [ ] Dark/light theme toggle
- [ ] Search history
- [ ] Share functionality
- [ ] Advanced search filters

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as part of a web development course project.

## 🙏 Acknowledgments

- iTunes Search API for providing free music data
- All the artists and musicians whose work is searchable through this app

---

**Note**: This application is for educational purposes. All music data and previews are provided by iTunes API. Please respect copyright and use responsibly.

