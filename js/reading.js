// Reading Module
window.currentReadingLevel = 'basic';

document.addEventListener('DOMContentLoaded', function() {
    const difficultyButtons = document.querySelectorAll('.difficulty-btn');
    const readingContent = document.getElementById('reading-text');
    const vocabularyList = document.getElementById('vocabulary-list');

    // Initialize reading module
    loadReadingContent('basic');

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

    function loadReadingContent(level) {
        if (!readingContent) return;

        // Get paragraphs in current language
        const p1 = getParagraphContent(level, 'p1');
        const p23 = getParagraphContent(level, 'p23');
        const p46 = getParagraphContent(level, 'p46');
        const p78 = getParagraphContent(level, 'p78');

        // Get vocabulary list
        const vocabList = getVocabularyList();

        // Build reading content with highlighted vocabulary
        const content = `
            <h2 class="reading-title">${getCourseTitle()}</h2>
            <div class="reading-section">
                <h4>Paragraph 1</h4>
                ${highlightVocabulary(p1, vocabList)}
            </div>
            <div class="reading-section">
                <h4>Paragraph 2-3</h4>
                ${highlightVocabulary(p23, vocabList)}
            </div>
            <div class="reading-section">
                <h4>Paragraph 4-6</h4>
                ${highlightVocabulary(p46, vocabList)}
            </div>
            <div class="reading-section">
                <h4>Paragraph 7-8</h4>
                ${highlightVocabulary(p78, vocabList)}
            </div>
        `;

        readingContent.innerHTML = content;

        // Add click listeners to vocabulary words
        addVocabularyClickListeners();

        // Update vocabulary panel
        updateVocabularyPanel(vocabList);

        // Track reading level
        trackReadingLevel(level);
    }

    function highlightVocabulary(text, vocabList) {
        let highlightedText = text;
        const vocabWords = vocabList.map(v => v.word.toLowerCase());

        vocabWords.forEach(word => {
            const regex = new RegExp(`\\b${word}\\b`, 'gi');
            highlightedText = highlightedText.replace(regex, (match) => {
                return `<span class="word-highlight" data-word="${match.toLowerCase()}">${match}</span>`;
            });
        });

        return highlightedText;
    }

    function addVocabularyClickListeners() {
        const highlightedWords = document.querySelectorAll('.word-highlight');
        highlightedWords.forEach(word => {
            word.addEventListener('click', () => {
                const wordKey = word.getAttribute('data-word');
                showWordDefinition(wordKey);
                word.classList.add('clicked');
            });
        });
    }

    function showWordDefinition(word) {
        const vocabData = courseContent.vocabulary[word];
        if (!vocabData) return;

        const definition = vocabData.definition[window.currentLanguage] || vocabData.definition.en;
        const example = vocabData.example[window.currentLanguage] || vocabData.example.en;

        const message = `
            <strong>${word}</strong><br><br>
            ${definition}<br><br>
            Example: ${example}
        `;

        showToast(message, 5000, 'info');

        // Track word click
        trackWordClick(word);
    }

    function updateVocabularyPanel(vocabList) {
        if (!vocabularyList) return;

        const vocabHtml = vocabList.map(v => `
            <div class="vocabulary-item" data-word="${v.word}">
                <div class="word">${v.word}</div>
                <div class="definition">${v.definition}</div>
            </div>
        `).join('');

        vocabularyList.innerHTML = vocabHtml;

        // Add click listeners to vocabulary items
        document.querySelectorAll('.vocabulary-item').forEach(item => {
            item.addEventListener('click', () => {
                const word = item.getAttribute('data-word');
                const vocabData = courseContent.vocabulary[word];
                if (vocabData) {
                    const example = vocabData.example[window.currentLanguage] || vocabData.example.en;
                    showToast(`Example: ${example}`, 4000, 'info');
                }
            });
        });
    }

    function trackReadingLevel(level) {
        if (!window.currentStudentId) return;

        const readingData = {
            studentId: window.currentStudentId,
            level: level,
            timestamp: getCurrentTimestamp(),
            date: getCurrentDate()
        };

        saveToLocalStorage(`tuvalu_${window.currentStudentId}_reading_level`, readingData);

        // Track reading progress
        trackModuleStart('reading');
    }

    function trackWordClick(word) {
        if (!window.currentStudentId) return;

        const wordClickData = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_word_clicks`, {});

        if (!wordClickData[word]) {
            wordClickData[word] = {
                count: 0,
                firstClicked: getCurrentTimestamp()
            };
        }

        wordClickData[word].count++;
        wordClickData[word].lastClicked = getCurrentTimestamp();

        saveToLocalStorage(`tuvalu_${window.currentStudentId}_word_clicks`, wordClickData);
    }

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

// Mind Map Module
function renderMindMap() {
    const mindmapContainer = document.getElementById('mindmap-content');
    if (!mindmapContainer) return;

    const data = getMindMapData();

    const mindmapHtml = `
        <h3 class="mindmap-title">${data.title}</h3>
        <div class="mindmap-nodes">
            ${data.nodes.map(node => `
                <div class="mindmap-node" data-id="${node.id}">
                    <div class="node-title">${node.title}</div>
                    <div class="children">
                        ${node.children.map(child => `
                            <div class="mindmap-child">${child.title}</div>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    mindmapContainer.innerHTML = mindmapHtml;

    // Add click listeners to nodes
    document.querySelectorAll('.mindmap-node').forEach(node => {
        node.addEventListener('click', () => {
            // Toggle active state
            const isActive = node.classList.contains('active');
            document.querySelectorAll('.mindmap-node').forEach(n => n.classList.remove('active'));

            if (!isActive) {
                node.classList.add('active');
                trackModuleStart('mindmap');
            }
        });
    });

    // Track mindmap interaction
    trackModuleStart('mindmap');

    // Auto-expand first node
    const firstNode = document.querySelector('.mindmap-node');
    if (firstNode) {
        setTimeout(() => {
            firstNode.classList.add('active');
        }, 500);
    }

    // Track completion after interaction
    let interactionCount = 0;
    document.querySelectorAll('.mindmap-node').forEach(node => {
        node.addEventListener('click', () => {
            interactionCount++;
            if (interactionCount >= 3) {
                trackModuleCompletion('mindmap');
            }
        });
    });
}

// Initialize mind map when module is shown
document.addEventListener('DOMContentLoaded', function() {
    const mindmapNav = document.querySelector('[data-module="mindmap"]');
    if (mindmapNav) {
        mindmapNav.addEventListener('click', () => {
            setTimeout(() => {
                renderMindMap();
            }, 100);
        });
    }
});