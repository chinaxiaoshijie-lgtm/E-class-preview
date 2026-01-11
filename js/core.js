// Core Application Functions (Global Scope)

// Module Tracking Functions
function trackModuleStart(moduleName) {
    if (!window.currentStudentId) return;

    if (!window.studentProgress) {
        window.studentProgress = {};
    }

    if (!window.studentProgress[moduleName]) {
        window.studentProgress[moduleName] = { started: false, completed: false };
    }

    if (!window.studentProgress[moduleName].started) {
        window.studentProgress[moduleName].started = true;
        window.studentProgress[moduleName].startedAt = getCurrentTimestamp();

        saveToLocalStorage(`tuvalu_${window.currentStudentId}_progress`, window.studentProgress);
    }
}

function trackModuleCompletion(moduleName) {
    if (!window.currentStudentId) return;

    if (!window.studentProgress) {
        window.studentProgress = {};
    }

    if (!window.studentProgress[moduleName]) {
        window.studentProgress[moduleName] = { started: false, completed: false };
    }

    if (!window.studentProgress[moduleName].completed) {
        window.studentProgress[moduleName].completed = true;
        window.studentProgress[moduleName].completedAt = getCurrentTimestamp();

        saveToLocalStorage(`tuvalu_${window.currentStudentId}_progress`, window.studentProgress);

        // Update UI
        updateOverallProgress();
        updateModuleStatusIndicators();

        // Show completion notification
        showToast(`${moduleName} completed!`, 3000, 'success');
    }
}

// Progress Management
function updateOverallProgress() {
    if (!window.studentProgress) return;

    const modules = ['audioBriefing', 'listening', 'reading', 'mindmap', 'quiz', 'discussion'];
    const completed = modules.filter(m => window.studentProgress[m] && window.studentProgress[m].completed).length;
    const percentage = calculatePercentage(completed, modules.length);

    const progressBar = document.getElementById('overall-progress');
    const progressText = document.getElementById('progress-percentage');

    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
    if (progressText) {
        progressText.textContent = percentage;
    }
}

function updateModuleStatusIndicators() {
    const modules = ['audioBriefing', 'listening', 'reading', 'mindmap', 'quiz', 'discussion'];
    const moduleIds = ['audio-briefing', 'listening', 'reading', 'mindmap', 'quiz', 'discussion'];

    modules.forEach((module, index) => {
        const statusEl = document.getElementById(`status-${moduleIds[index]}`);
        if (statusEl && window.studentProgress[module] && window.studentProgress[module].completed) {
            statusEl.classList.add('completed');
        }
    });
}

function loadStudentProgress(studentId) {
    // Load progress data
    const progressData = loadFromLocalStorage(`tuvalu_${studentId}_progress`, {
        audioBriefing: { completed: false, started: false },
        listening: { completed: false, started: false },
        reading: { completed: false, started: false },
        mindmap: { completed: false, started: false },
        quiz: { completed: false, started: false },
        discussion: { completed: false, started: false }
    });

    window.studentProgress = progressData;

    // Update module status indicators
    updateModuleStatusIndicators();
}

// Language Management
function updateLanguage(lang) {
    if (!translations[lang]) {
        console.error(`Language ${lang} not found`);
        return;
    }

    window.currentLanguage = lang;
    saveToLocalStorage('tuvalu_language', lang);

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getTranslation(key, lang);
        if (translation) {
            element.textContent = translation;
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const translation = getTranslation(key, lang);
        if (translation) {
            element.placeholder = translation;
        }
    });

    // Update dynamic content
    updateDynamicContent(lang);
}

function getTranslation(key, lang = window.currentLanguage) {
    const keys = key.split('.');
    let value = translations[lang];

    for (const k of keys) {
        if (value && value[k]) {
            value = value[k];
        } else {
            console.warn(`Translation key not found: ${key}`);
            return null;
        }
    }

    return value;
}

function toggleLanguage() {
    const newLang = window.currentLanguage === 'en' ? 'zh' : 'en';
    updateLanguage(newLang);
    showToast(`Language changed to ${newLang === 'en' ? 'English' : '中文'}`, 2000, 'info');
}

function updateLanguageToggle() {
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        const nextLang = window.currentLanguage === 'en' ? '中文' : 'EN';
        langToggle.textContent = `${window.currentLanguage === 'en' ? 'EN' : '中文'} / ${nextLang}`;
    }
}

function updateDynamicContent(lang) {
    // Update reading content
    if (window.currentReadingLevel) {
        loadReadingContent(window.currentReadingLevel);
    }

    // Update mind map
    if (document.getElementById('mindmap-content')) {
        renderMindMap();
    }

    // Update quiz
    if (document.getElementById('quiz-content')) {
        loadQuizQuestions();
    }

    // Update language toggle button
    updateLanguageToggle();
}

// Reading Functions
function getParagraphContent(level, paragraphKey) {
    if (typeof courseContent === 'undefined') {
        console.error('courseContent is not defined');
        return '';
    }

    const paragraph = courseContent.paragraphs[level][paragraphKey];
    if (!paragraph) return '';

    return paragraph[window.currentLanguage] || paragraph.en;
}

function getVocabularyList() {
    if (typeof courseContent === 'undefined') {
        console.error('courseContent is not defined');
        return [];
    }

    return Object.entries(courseContent.vocabulary).map(([word, data]) => ({
        word,
        definition: data.definition[window.currentLanguage] || data.definition.en,
        example: data.example[window.currentLanguage] || data.example.en
    }));
}

function loadReadingContent(level) {
    const readingContent = document.getElementById('reading-text');
    if (!readingContent) {
        console.warn('Reading content container not found');
        return;
    }

    if (!window.currentLanguage) {
        console.warn('Current language not set, using default "en"');
        window.currentLanguage = 'en';
    }

    // Get paragraphs in current language
    const p1 = getParagraphContent(level, 'p1');
    const p23 = getParagraphContent(level, 'p23');
    const p46 = getParagraphContent(level, 'p46');
    const p78 = getParagraphContent(level, 'p78');

    // Get vocabulary list
    const vocabList = getVocabularyList();

    // Build reading content with highlighted vocabulary
    const content = `
        <h2 class="reading-title">${courseContent.title[window.currentLanguage] || courseContent.title.en}</h2>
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
    const vocabularyList = document.getElementById('vocabulary-list');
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

// Mind Map Functions
function getMindMapData() {
    if (typeof mindMapData === 'undefined') {
        console.error('mindMapData is not defined');
        return { title: 'Mind Map', nodes: [] };
    }

    return {
        title: mindMapData.title[window.currentLanguage] || mindMapData.title.en,
        nodes: mindMapData.nodes.map(node => ({
            ...node,
            title: node.title[window.currentLanguage] || node.title.en,
            children: node.children.map(child => ({
                ...child,
                title: child.title[window.currentLanguage] || child.title.en
            }))
        }))
    };
}

function renderMindMap() {
    const mindmapContainer = document.getElementById('mindmap-content');
    if (!mindmapContainer) {
        console.warn('Mind map container not found');
        return;
    }

    if (!window.currentLanguage) {
        console.warn('Current language not set, using default "en"');
        window.currentLanguage = 'en';
    }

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

// Quiz Functions
function getQuizData() {
    if (typeof quizData === 'undefined') {
        console.error('quizData is not defined');
        return [];
    }

    return quizData.questions.map(question => ({
        ...question,
        question: question.question[window.currentLanguage] || question.question.en,
        options: question.options ? question.options.map(opt => ({
            en: opt.en,
            zh: opt.zh
        })) : null,
        answer: question.answer ? {
            en: question.answer.en,
            zh: question.answer.zh
        } : null,
        explanation: question.explanation ? {
            en: question.explanation.en,
            zh: question.explanation.zh
        } : null
    }));
}

function loadQuizQuestions() {
    const quizContent = document.getElementById('quiz-content');
    if (!quizContent) {
        console.warn('Quiz content container not found');
        return;
    }

    if (!window.currentLanguage) {
        console.warn('Current language not set, using default "en"');
        window.currentLanguage = 'en';
    }

    const questions = getQuizData();

    const quizHtml = questions.map((q, index) => {
        if (q.type === 'multiple-choice') {
            return `
                <div class="quiz-item" data-id="${q.id}" data-correct="${q.correct}">
                    <div class="question">${index + 1}. ${q.question}</div>
                    <div class="quiz-options">
                        ${q.options.map((opt, optIndex) => `
                            <label class="quiz-option">
                                <input type="radio" name="quiz-${q.id}" value="${optIndex}">
                                <span>${opt[window.currentLanguage] || opt.en}</span>
                            </label>
                        `).join('')}
                    </div>
                    <div class="explanation">${q.explanation[window.currentLanguage] || q.explanation.en}</div>
                </div>
            `;
        } else if (q.type === 'fill-blank') {
            return `
                <div class="quiz-item" data-id="${q.id}" data-answer="${q.answer.en}">
                    <div class="question">${index + 1}. ${q.question}</div>
                    <div class="fill-answer">
                        <input type="text" name="quiz-${q.id}" placeholder="Your answer">
                    </div>
                    <div class="explanation">${q.explanation[window.currentLanguage] || q.explanation.en}</div>
                </div>
            `;
        }
    }).join('');

    quizContent.innerHTML = quizHtml;
}

// Data Export Functions
function exportAllData() {
    if (!window.currentStudentId) {
        showToast('Please log in first', 3000, 'warning');
        return;
    }

    const studentId = window.currentStudentId;
    const exportData = {
        studentId: studentId,
        exportDate: getCurrentTimestamp(),
        deviceInfo: getDeviceInfo(),
        progress: loadFromLocalStorage(`tuvalu_${studentId}_progress`, {}),
        quiz: {
            results: loadFromLocalStorage(`tuvalu_${studentId}_quiz_results`, {}),
            history: loadFromLocalStorage(`tuvalu_${studentId}_quiz_history`, []),
            answers: loadFromLocalStorage(`tuvalu_${studentId}_quiz_answers`, {})
        },
        reading: {
            level: loadFromLocalStorage(`tuvalu_${studentId}_reading_level`, {}),
            wordClicks: loadFromLocalStorage(`tuvalu_${studentId}_word_clicks`, {})
        },
        listening: {
            progress: loadFromLocalStorage(`tuvalu_${studentId}_listening_progress`, {})
        },
        discussion: {
            discussions: loadFromLocalStorage(`tuvalu_${studentId}_discussions`, [])
        },
        login: {
            lastLogin: loadFromLocalStorage('tuvalu_last_student_id', ''),
            history: getAllStudentData(studentId)
        }
    };

    // Export as JSON
    const filename = `tuvalu_${studentId}_${getCurrentDate()}`;
    exportAsJson(exportData, filename);

    showToast('Data exported successfully!', 3000, 'success');

    // Track export
    saveToLocalStorage(`tuvalu_${studentId}_export_${getCurrentTimestamp()}`, {
        studentId: studentId,
        timestamp: getCurrentTimestamp(),
        date: getCurrentDate(),
        userAgent: navigator.userAgent
    });
}

function getAllStudentData(studentId) {
    const pattern = `tuvalu_${studentId}_`;
    const data = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(pattern)) {
            try {
                const item = JSON.parse(localStorage.getItem(key));
                data.push(item);
            } catch (error) {
                console.error('Error parsing data:', error);
            }
        }
    }
    return data.sort((a, b) => new Date(a.date) - new Date(b.date));
}