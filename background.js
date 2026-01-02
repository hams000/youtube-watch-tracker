// Initialize storage on installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    videos: {},
    installDate: new Date().toISOString()
  });
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'trackVideo') {
    trackVideo(request.data);
  }
});

// Track a video watch
async function trackVideo(videoData) {
  const { videoId, title, thumbnail, url } = videoData;
  
  try {
    const result = await chrome.storage.local.get(['videos']);
    const videos = result.videos || {};
    
    if (videos[videoId]) {
      // Video already exists, increment watch count
      videos[videoId].watchCount += 1;
      videos[videoId].lastWatched = new Date().toISOString();
      
      // Update title if it has changed or was unknown
      if (title && title !== 'Unknown Title') {
        videos[videoId].title = title;
      }
    } else {
      // New video
      videos[videoId] = {
        videoId: videoId,
        title: title,
        thumbnail: thumbnail,
        url: url,
        firstWatched: new Date().toISOString(),
        lastWatched: new Date().toISOString(),
        watchCount: 1
      };
    }
    
    await chrome.storage.local.set({ videos });
  } catch (error) {
    console.error('Error tracking video:', error);
  }
}

// Export data (can be called from popup)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getVideos') {
    chrome.storage.local.get(['videos']).then(result => {
      sendResponse({ videos: result.videos || {} });
    });
    return true; // Keep message channel open for async response
  }
  
  if (request.action === 'clearHistory') {
    chrome.storage.local.set({ videos: {} }).then(() => {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'updateVideoTitle') {
    updateVideoTitle(request.videoId, request.title).then(() => {
      sendResponse({ success: true });
    });
    return true;
  }
});

// Update a video's title
async function updateVideoTitle(videoId, newTitle) {
  try {
    const result = await chrome.storage.local.get(['videos']);
    const videos = result.videos || {};
    
    if (videos[videoId]) {
      videos[videoId].title = newTitle;
      await chrome.storage.local.set({ videos });
    }
  } catch (error) {
    console.error('Error updating video title:', error);
  }
}