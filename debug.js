// Debug script to check module switching
console.log('=== Module Switching Debug ===');
console.log('Current modules:', document.querySelectorAll('.module'));
console.log('Navigation items:', document.querySelectorAll('.nav-item'));
console.log('Listening module exists:', !!document.getElementById('listening'));
console.log('Reading module exists:', !!document.getElementById('reading'));
console.log('Mindmap module exists:', !!document.getElementById('mindmap'));
console.log('Quiz module exists:', !!document.getElementById('quiz'));
console.log('Discussion module exists:', !!document.getElementById('discussion'));

// Test switchModule function
if (typeof switchModule === 'function') {
    console.log('switchModule function exists');
    // Try to switch to listening module
    const listeningNav = document.querySelector('[data-module="listening"]');
    if (listeningNav) {
        console.log('Listening nav item found, clicking...');
        listeningNav.click();
    }
} else {
    console.log('switchModule function NOT found');
}

// Check if initMiniAudioPlayers is available
if (typeof initMiniAudioPlayers === 'function') {
    console.log('initMiniAudioPlayers function exists');
    initMiniAudioPlayers();
} else {
    console.log('initMiniAudioPlayers function NOT found');
}

// Check if loadReadingContent is available  
if (typeof loadReadingContent === 'function') {
    console.log('loadReadingContent function exists');
} else {
    console.log('loadReadingContent function NOT found');
}

// Check if loadQuizQuestions is available
if (typeof loadQuizQuestions === 'function') {
    console.log('loadQuizQuestions function exists');
} else {
    console.log('loadQuizQuestions function NOT found');
}

// Check if renderMindMap is available
if (typeof renderMindMap === 'function') {
    console.log('renderMindMap function exists');
} else {
    console.log('renderMindMap function NOT found');
}