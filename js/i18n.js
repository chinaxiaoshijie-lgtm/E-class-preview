// Internationalization (i18n) Module
window.currentLanguage = 'en'; // Default language

// Update language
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

// Get translation by key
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

// Update dynamic content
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

// Toggle language
function toggleLanguage() {
    const newLang = window.currentLanguage === 'en' ? 'zh' : 'en';
    updateLanguage(newLang);
    showToast(`Language changed to ${newLang === 'en' ? 'English' : '中文'}`, 2000, 'info');
}

// Update language toggle button text
function updateLanguageToggle() {
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        const nextLang = window.currentLanguage === 'en' ? '中文' : 'EN';
        langToggle.textContent = `${window.currentLanguage === 'en' ? 'EN' : '中文'} / ${nextLang}`;
    }
}

// Format bilingual text
function formatBilingualText(en, zh) {
    if (window.currentLanguage === 'zh') {
        return zh || en;
    }
    return en;
}

// Get course title in current language
function getCourseTitle() {
    if (typeof courseContent === 'undefined') {
        console.error('courseContent is not defined');
        return 'Course Title';
    }

    if (!window.currentLanguage) {
        window.currentLanguage = 'en';
    }
    return courseContent.title[window.currentLanguage] || courseContent.title.en;
}

// Get paragraph content in current language
function getParagraphContent(level, paragraphKey) {
    if (typeof courseContent === 'undefined') {
        console.error('courseContent is not defined');
        return '';
    }

    const paragraph = courseContent.paragraphs[level][paragraphKey];
    if (!paragraph) return '';

    return paragraph[window.currentLanguage] || paragraph.en;
}

// Get vocabulary list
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

// Get mind map data in current language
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

// Get quiz data in current language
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

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load saved language preference
    const savedLang = loadFromLocalStorage('tuvalu_language', 'en');
    if (savedLang) {
        window.currentLanguage = savedLang;
        updateLanguage(savedLang);
    }

    // Add language toggle event listener
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
        updateLanguageToggle();
    }
});