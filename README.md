# YouTube Watch History Tracker

A Brave/Chrome extension that tracks your YouTube watch history from the moment of installation with accurate tracking, real-time updates, and a beautiful YouTube-styled interface.

## ✨ Features

- **🎯 Automatic Tracking**: Detects when you watch YouTube videos and records them automatically
- **📊 Watch Count**: Tracks how many times you've watched each video across different days
- **📅 First Watch Date**: Records when you first watched each video after installing the extension
- **🔍 Search & Filter**: Search through your history by video title
- **🔄 Multiple Sort Options**: Sort by most recent, oldest, most watched, least watched, or alphabetically
- **🖼️ Visual Interface**: YouTube-styled popup with thumbnails and detailed video information
- **↻ Refresh Button**: Manually refresh your watch history data
- **🗑️ Clear History**: Remove all tracked videos with confirmation
- **🔒 Privacy Focused**: All data stored locally in your browser, no external servers or tracking
- **⚡ Fast Tracking**: Videos appear in your history within 1-2 seconds of playback

## 📋 Requirements

- Brave browser (or any Chromium-based browser: Chrome, Edge, Opera)
- Basic file management skills
- 5 minutes for installation

## 🚀 Installation

### Step 1: Download the Extension Files

Create a new folder on your computer (e.g., `youtube-watch-tracker`) and save these 6 files:

1. **manifest.json** - Extension configuration
2. **background.js** - Background service worker
3. **content.js** - YouTube page detector
4. **popup.html** - User interface
5. **popup.css** - Styling
6. **popup.js** - Interface logic

### Step 2: Create Icons

1. Create an `icons` folder inside your extension folder
2. Download the icon files using the included **Icon Generator**:
   - Save the icon generator HTML file
   - Open it in your browser
   - Click "Download All Icons"
   - Move the 3 PNG files to the `icons` folder

**Or** create simple placeholder icons:
- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

### Step 3: Load the Extension

1. Open Brave and go to: **`brave://extensions/`**
2. Enable **"Developer mode"** (toggle in top-right corner)
3. Click **"Load unpacked"**
4. Select your extension folder
5. The extension icon should appear in your toolbar!

### Final File Structure

```
youtube-watch-tracker/
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── manifest.json
├── background.js
├── content.js
├── popup.html
├── popup.css
├── popup.js
└── README.md
```

## 📖 How to Use

### Basic Usage

1. **Install the extension** following the steps above
2. **Go to YouTube** and watch any video
3. **Wait 1-2 seconds** for the video to start playing
4. **Click the extension icon** in your toolbar to view your watch history

### Understanding the Interface

- **Search Bar**: Type to filter videos by title
- **Sort Dropdown**: Choose how to organize your videos
- **Video Count**: Shows total number of tracked videos
- **Refresh Button**: Reload data from storage
- **Clear History**: Delete all tracked videos

### Video Information Displayed

Each video shows:
- **Thumbnail**: Video preview image
- **Title**: Full video title
- **First Watched**: Relative date (e.g., "Today", "2 days ago") and exact timestamp
- **Watch Count**: Red badge showing number of times watched

### Sorting Options

- **Most Recent**: Last watched videos appear first
- **Oldest First**: First watched videos appear first
- **Most Watched**: Videos with highest watch count first
- **Least Watched**: Videos with lowest watch count first
- **Title (A-Z)**: Alphabetical order by video title

## 🎯 How Tracking Works

### When Videos Are Tracked

A video is tracked when:
1. You navigate to a YouTube video page (`/watch?v=...`)
2. The video begins playing (not paused)
3. At least 1 second of video has played

### Watch Count Logic

- **First visit**: Video is added with watch count of 1
- **Subsequent visits**: Watch count increments by 1
- **Same session**: Watching the same video without leaving doesn't increment
- **Different days**: Each unique visit counts, regardless of how much you watch

### Example Scenario

```
Day 1: Watch "Song A" → Count: 1, First watched: Jan 1
Day 2: Watch "Song A" → Count: 2, First watched: Jan 1
Day 3: Watch "Song A" → Count: 3, First watched: Jan 1
```

The "First watched" date never changes, but the count increases each time.

## ⚙️ Technical Details

### Permissions Required

- **storage**: Save watch history locally
- **tabs**: Open videos when clicked in popup
- **host_permissions** for `youtube.com`: Detect videos on YouTube
- **host_permissions** for `i.ytimg.com`: Load video thumbnails

### Data Storage

- Uses Chrome's `chrome.storage.local` API
- All data stored on your device
- No external servers or cloud sync
- Data persists until manually cleared or extension uninstalled

### Browser Compatibility

- ✅ Brave (tested and recommended)
- ✅ Google Chrome
- ✅ Microsoft Edge
- ✅ Opera
- ✅ Any Chromium-based browser

Built with **Manifest V3** (the latest extension standard)

## 🔧 Troubleshooting

### Videos Not Being Tracked

**Problem**: Watched a video but it's not showing in the list

**Solutions**:
- Make sure the video is actually playing (not paused)
- Wait 1-2 seconds after playback starts
- Check that the extension is enabled at `brave://extensions/`
- Click the "Refresh" button in the popup
- Try reloading the YouTube page

### Wrong Video Titles

**Problem**: Video shows incorrect title (e.g., previous video's name)

**Solutions**:
- Click the "Refresh" button
- The title detection now waits 200ms to let YouTube update
- If it persists, reload the extension at `brave://extensions/`

### Extension Icon Not Showing

**Problem**: Can't find the extension icon in toolbar

**Solutions**:
- Click the puzzle piece icon in your toolbar
- Pin the YouTube Watch History Tracker extension
- Check if extension is enabled at `brave://extensions/`

### Popup Shows Error

**Problem**: "Your file couldn't be accessed" error

**Solutions**:
- Verify all 6 files are saved in the extension folder
- Check file names match exactly (case-sensitive)
- Ensure `popup.js` and `popup.css` exist
- Reload the extension

### Thumbnails Not Loading

**Problem**: Gray placeholder instead of video thumbnail

**Solutions**:
- This is normal for some videos with restricted thumbnails
- Check your internet connection
- The functionality still works, just no image

## 🔒 Privacy & Security

### What Data Is Collected?

- Video IDs
- Video titles
- Video thumbnail URLs
- Watch timestamps
- Watch counts

### Where Is Data Stored?

- **Locally** on your device only
- In your browser's storage (Chrome's `storage.local`)
- **Never** sent to external servers
- **Never** shared with third parties

### What Data Is NOT Collected?

- ❌ No personal information
- ❌ No browsing history outside YouTube
- ❌ No analytics or usage tracking
- ❌ No video playback data (duration watched, etc.)

### Can Others See My Data?

**No.** The data is stored locally on your device. Only you can access it through the extension popup.

## 🛠️ Development & Customization

### Modifying the Extension

1. Edit any of the source files
2. Go to `brave://extensions/`
3. Click the refresh icon (🔄) on the extension card
4. Test your changes

### Key Files to Customize

- **popup.css**: Change colors, layout, styling
- **popup.js**: Modify UI behavior, add features
- **content.js**: Adjust tracking logic, timing
- **background.js**: Change data storage, add analytics

### Code Structure

```javascript
// content.js - Runs on YouTube pages
// Detects videos and sends data to background

// background.js - Service worker
// Manages storage and data processing

// popup.js - Popup interface
// Displays data and handles user interactions
```

## 🚀 Future Enhancement Ideas

Potential features you could add:

- 📊 Statistics dashboard (total watch time, most watched categories)
- 📤 Export history to CSV/JSON
- 🏷️ Custom tags or categories for videos
- 📈 Charts and graphs of watching habits
- 🌙 Dark mode toggle
- 🔔 Notifications for milestones
- 📱 Sync across devices (would require server)
- 🎨 Customizable themes
- 📺 Track YouTube Shorts separately
- ⏱️ Track actual watch duration (not just visits)

## 📝 Version History

### Version 1.0.0 (Current)
- ✅ Initial release
- ✅ Automatic video tracking
- ✅ Watch count functionality
- ✅ Search and sort features
- ✅ Refresh button
- ✅ Accurate date calculations
- ✅ Fast tracking (1-2 seconds)

## 🤝 Contributing

Want to improve this extension? Here's how:

1. Fork the project
2. Make your changes
3. Test thoroughly
4. Share your improvements

## ⚠️ Important Notes

- **Tracking starts AFTER installation**: Cannot access previous YouTube history
- **Local only**: No cloud backup or sync
- **Watch count**: Increments per unique visit, not per view completion
- **YouTube only**: Does not track videos on other platforms
- **Title accuracy**: 200ms delay ensures correct titles in most cases

## 📞 Support

### Having Issues?

1. Check the Troubleshooting section above
2. Verify all files are correctly saved
3. Try reloading the extension
4. Check browser console for errors (Right-click popup → Inspect)

### Found a Bug?

If you encounter issues:
- Note the exact steps to reproduce
- Check browser console for error messages
- Try with a fresh installation

## 📄 License

This extension is provided as-is for personal use. Feel free to modify, distribute, and improve it!

## 🎓 Learning Resources

If you want to learn more about building browser extensions:

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Chrome Storage API](https://developer.chrome.com/docs/extensions/reference/storage/)

## 🙏 Acknowledgments

Built with:
- Vanilla JavaScript (no frameworks)
- Chrome Extension APIs
- YouTube's video player detection
- Love for tracking personal data locally!

---

**Made with ❤️ for privacy-conscious YouTube watchers**

Enjoy tracking your YouTube journey! 🎬📊