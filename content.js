// Extract video ID from URL
function getVideoId(url) {
  const urlParams = new URLSearchParams(new URL(url).search);
  return urlParams.get('v');
}

// Extract video title from page with better reliability
function getVideoTitle() {
  // Wait a bit for YouTube to update the title
  const selectors = [
    'h1.ytd-watch-metadata yt-formatted-string',
    'h1.ytd-video-primary-info-renderer yt-formatted-string',
    'h1.title yt-formatted-string',
    'ytd-watch-metadata h1',
    '#title h1 yt-formatted-string'
  ];
  
  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element && element.textContent.trim()) {
      return element.textContent.trim();
    }
  }
  
  // Fallback to document title
  const docTitle = document.title.replace(' - YouTube', '').trim();
  return docTitle || 'Unknown Title';
}

// Extract thumbnail URL
function getThumbnailUrl(videoId) {
  return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
}

let currentVideoId = null;
let videoStarted = false;

// Check if we're on a video page and video has started playing
function checkAndTrackVideo() {
  const videoId = getVideoId(window.location.href);
  
  if (!videoId || videoId === currentVideoId) {
    return;
  }
  
  // Check if video player exists and is playing
  const videoElement = document.querySelector('video');
  
  if (videoElement && !videoElement.paused && videoElement.currentTime > 0) {
    if (!videoStarted) {
      videoStarted = true;
      currentVideoId = videoId;
      
      // Small delay to let YouTube update the title
      setTimeout(() => {
        const videoData = {
          videoId: videoId,
          title: getVideoTitle(),
          thumbnail: getThumbnailUrl(videoId),
          url: window.location.href
        };
        
        // Send to background script
        chrome.runtime.sendMessage({
          action: 'trackVideo',
          data: videoData
        });
      }, 200);
    }
  }
}

// Listen for video play events
function setupVideoListener() {
  const videoElement = document.querySelector('video');
  
  if (videoElement) {
    videoElement.addEventListener('play', () => {
      setTimeout(checkAndTrackVideo, 500);
    });
    
    videoElement.addEventListener('playing', () => {
      checkAndTrackVideo();
    });
  }
}

// Reset tracking when navigating to a new video
function resetTracking() {
  currentVideoId = null;
  videoStarted = false;
}

// Observe URL changes (YouTube is a SPA)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    resetTracking();
    
    if (url.includes('/watch?v=')) {
      setTimeout(() => {
        setupVideoListener();
        checkAndTrackVideo();
      }, 1000);
    }
  }
}).observe(document, { subtree: true, childList: true });

// Initial setup
if (window.location.href.includes('/watch?v=')) {
  setTimeout(() => {
    setupVideoListener();
    checkAndTrackVideo();
  }, 1000);
}