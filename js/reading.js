// Reading Module
window.currentReadingLevel = 'basic';

document.addEventListener('DOMContentLoaded', function() {
    const difficultyButtons = document.querySelectorAll('.difficulty-btn');
    const readingContent = document.getElementById('reading-text');
    const vocabularyList = document.getElementById('vocabulary-list');

    // Difficulty toggle buttons
    difficultyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const level = btn.getAttribute('data-level');
            window.currentReadingLevel = level;

            // Update active button
            difficultyButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Load content
            loadReadingContent(level);

            // Track module start
            trackModuleStart('reading');
        });
    });

    // Track reading completion (scroll to bottom)
    let readingCompleted = false;
    readingContent.addEventListener('scroll', throttle(() => {
        if (readingCompleted) return;

        const scrollTop = readingContent.scrollTop;
        const scrollHeight = readingContent.scrollHeight;
        const clientHeight = readingContent.clientHeight;

        if (scrollTop + clientHeight >= scrollHeight - 100) {
            readingCompleted = true;
            trackModuleCompletion('reading');
            showToast('Reading completed!', 3000, 'success');
        }
    }, 500));
});

// Reading functions (using global functions from core.js)
// All reading functions are now in core.js, no need to redefine them here

// Initialize mind map when module is shown
// Note: renderMindMap is called when module is shown via switchModule in main.js

// Initialize mind map when module is shown
// Note: renderMindMap is called when module is shown via switchModule in main.js