let allVideos = [];
let filteredVideos = [];
let showTodayOnly = false;

// Format date for display
function formatDate(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  
  // Reset time to midnight for accurate day comparison
  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const nowOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  const diffTime = nowOnly - dateOnly;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Yesterday';
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months} month${months > 1 ? 's' : ''} ago`;
  } else {
    const years = Math.floor(diffDays / 365);
    return `${years} year${years > 1 ? 's' : ''} ago`;
  }
}

// Format full date
function formatFullDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Load videos from storage
async function loadVideos() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: 'getVideos' }, (response) => {
      const videos = response.videos || {};
      allVideos = Object.values(videos);
      resolve();
    });
  });
}

// Sort videos
function sortVideos(videos, sortBy) {
  const sorted = [...videos];
  
  switch(sortBy) {
    case 'recent':
      sorted.sort((a, b) => new Date(b.lastWatched) - new Date(a.lastWatched));
      break;
    case 'oldest':
      sorted.sort((a, b) => new Date(a.firstWatched) - new Date(b.firstWatched));
      break;
    case 'most-watched':
      sorted.sort((a, b) => b.watchCount - a.watchCount);
      break;
    case 'least-watched':
      sorted.sort((a, b) => a.watchCount - b.watchCount);
      break;
    case 'title':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }
  
  return sorted;
}

// Filter videos by search term
function filterVideos(videos, searchTerm) {
  if (!searchTerm) return videos;
  
  const term = searchTerm.toLowerCase();
  return videos.filter(video => 
    video.title.toLowerCase().includes(term)
  );
}

// Filter videos watched today
function filterTodayVideos(videos) {
  const now = new Date();
  const todayOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  return videos.filter(video => {
    const videoDate = new Date(video.lastWatched);
    const videoDateOnly = new Date(videoDate.getFullYear(), videoDate.getMonth(), videoDate.getDate());
    return videoDateOnly.getTime() === todayOnly.getTime();
  });
}

// Render videos
function renderVideos() {
  const videoList = document.getElementById('videoList');
  const emptyState = document.getElementById('emptyState');
  const totalVideos = document.getElementById('totalVideos');
  
  if (filteredVideos.length === 0) {
    videoList.style.display = 'none';
    emptyState.style.display = 'block';
    
    if (showTodayOnly) {
      emptyState.innerHTML = '<p>No videos watched today.</p><p>Start watching YouTube videos to see them here!</p>';
      totalVideos.textContent = `0 videos today`;
    } else {
      emptyState.innerHTML = '<p>No videos tracked yet.</p><p>Start watching YouTube videos to see them here!</p>';
      totalVideos.textContent = '0 videos tracked';
    }
    return;
  }
  
  videoList.style.display = 'block';
  emptyState.style.display = 'none';
  
  if (showTodayOnly) {
    totalVideos.textContent = `${filteredVideos.length} video${filteredVideos.length !== 1 ? 's' : ''} today`;
  } else {
    totalVideos.textContent = `${allVideos.length} video${allVideos.length !== 1 ? 's' : ''} tracked`;
  }
  
  videoList.innerHTML = filteredVideos.map(video => `
    <div class="video-item" data-url="${video.url}">
      <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail" 
           onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%2268%22%3E%3Crect fill=%22%23e0e0e0%22 width=%22120%22 height=%2268%22/%3E%3C/svg%3E'">
      <div class="video-info">
        <div class="video-title">${escapeHtml(video.title)}</div>
        <div class="video-stats">
          <div class="stat-row">
            <span>First watched:</span>
            <strong>${formatDate(video.firstWatched)}</strong>
            <span style="color: #aaa; font-size: 11px;">(${formatFullDate(video.firstWatched)})</span>
          </div>
          <div class="stat-row">
            <span>Watch count:</span>
            <span class="watch-count">${video.watchCount}×</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  // Add click listeners to open videos
  document.querySelectorAll('.video-item').forEach(item => {
    item.addEventListener('click', () => {
      const url = item.getAttribute('data-url');
      chrome.tabs.create({ url });
    });
  });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Update display
function updateDisplay() {
  const searchTerm = document.getElementById('searchInput').value;
  const sortBy = document.getElementById('sortSelect').value;
  
  // Start with all videos or today's videos
  let videosToShow = showTodayOnly ? filterTodayVideos(allVideos) : allVideos;
  
  // Apply search filter
  filteredVideos = filterVideos(videosToShow, searchTerm);
  
  // Apply sorting
  filteredVideos = sortVideos(filteredVideos, sortBy);
  
  renderVideos();
}

// Initialize
async function init() {
  await loadVideos();
  updateDisplay();
  
  // Add event listeners
  document.getElementById('searchInput').addEventListener('input', updateDisplay);
  document.getElementById('sortSelect').addEventListener('change', updateDisplay);
  
  document.getElementById('refreshBtn').addEventListener('click', async () => {
    const btn = document.getElementById('refreshBtn');
    const originalText = btn.textContent;
    btn.textContent = '↻ Refreshing...';
    btn.disabled = true;
    
    await loadVideos();
    updateDisplay();
    
    btn.textContent = originalText;
    btn.disabled = false;
  });
  
  document.getElementById('todayBtn').addEventListener('click', () => {
    const btn = document.getElementById('todayBtn');
    showTodayOnly = !showTodayOnly;
    
    if (showTodayOnly) {
      btn.classList.add('active');
      btn.textContent = '📅 Show All';
    } else {
      btn.classList.remove('active');
      btn.textContent = '📅 Today';
    }
    
    updateDisplay();
  });
  
  document.getElementById('clearBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all watch history? This cannot be undone.')) {
      chrome.runtime.sendMessage({ action: 'clearHistory' }, () => {
        allVideos = [];
        showTodayOnly = false;
        document.getElementById('todayBtn').classList.remove('active');
        document.getElementById('todayBtn').textContent = '📅 Today';
        updateDisplay();
      });
    }
  });
}

// Start the app
init();