// Data Module - Consolidates all data files
// This file imports all data from data directory

// Course Content Data (loaded from data/course-content.js)
// courseContent object is defined in course-content.js

// Mind Map Data (loaded from data/mindmap.js)
// mindMapData object is defined in mindmap.js

// Quiz Data (loaded from data/quiz.js)
// quizData object is defined in quiz.js

// Translations Data (loaded from data/i18n.js)
// translations object is defined in i18n.js

// Audio Metadata
const audioMetadata = {
    media5: {
        file: 'audio/media5.mp3',
        type: 'audio/mpeg',
        size: '5.7 MB',
        description: {
            en: 'AI Audio Briefing - 5-minute podcast introducing Tuvalu',
            zh: 'AI音频播报 - 介绍图瓦卢的5分钟播客'
        },
        duration: 300 // estimated 5 minutes
    },
    media1: {
        file: 'audio/media1.m4a',
        type: 'audio/mp4',
        size: '398 KB',
        description: {
            en: 'Paragraph 1 listening exercise',
            zh: '第1段听力练习'
        },
        duration: 60
    },
    media2: {
        file: 'audio/media2.m4a',
        type: 'audio/mp4',
        size: '362 KB',
        description: {
            en: 'Paragraph 2-3 listening exercise',
            zh: '第2-3段听力练习'
        },
        duration: 60
    },
    media3: {
        file: 'audio/media3.m4a',
        type: 'audio/mp4',
        size: '804 KB',
        description: {
            en: 'Paragraph 4-6 listening exercise',
            zh: '第4-6段听力练习'
        },
        duration: 90
    },
    media4: {
        file: 'audio/media4.m4a',
        type: 'audio/mp4',
        size: '420 KB',
        description: {
            en: 'Paragraph 7-8 listening exercise',
            zh: '第7-8段听力练习'
        },
        duration: 90
    }
};

// Learning Objectives
const learningObjectives = {
    en: [
        "Understand the impact of climate change on Tuvalu",
        "Learn key vocabulary related to climate change",
        "Practice listening comprehension",
        "Develop reading skills with adaptive difficulty",
        "Discuss global environmental issues"
    ],
    zh: [
        "了解气候变化对图瓦卢的影响",
        "学习与气候变化相关的重点词汇",
        "练习听力理解",
        "通过自适应难度发展阅读技能",
        "讨论全球环境问题"
    ]
};

// Module Information
const moduleInfo = {
    audioBriefing: {
        id: 'audio-briefing',
        order: 1,
        title: {
            en: 'AI Audio Briefing',
            zh: 'AI音频播报'
        },
        description: {
            en: '5-minute AI-generated podcast introducing lesson',
            zh: '5分钟AI生成的播客，介绍课程内容'
        },
        estimatedTime: 5, // minutes
        required: true
    },
    listening: {
        id: 'listening',
        order: 2,
        title: {
            en: 'Listening Practice',
            zh: '听力练习'
        },
        description: {
            en: 'Practice listening comprehension with audio exercises',
            zh: '通过音频练习听力理解'
        },
        estimatedTime: 10, // minutes
        required: true
    },
    reading: {
        id: 'reading',
        order: 3,
        title: {
            en: 'Adaptive Reading',
            zh: '自适应阅读'
        },
        description: {
            en: 'Read the article with vocabulary support',
            zh: '阅读文章，提供词汇支持'
        },
        estimatedTime: 15, // minutes
        required: true
    },
    mindmap: {
        id: 'mindmap',
        order: 4,
        title: {
            en: 'Mind Map',
            zh: '思维导图'
        },
        description: {
            en: 'Visualize the lesson structure',
            zh: '可视化课程结构'
        },
        estimatedTime: 5, // minutes
        required: false
    },
    quiz: {
        id: 'quiz',
        order: 5,
        title: {
            en: 'Quiz',
            zh: '测验'
        },
        description: {
            en: 'Test your understanding',
            zh: '测试你的理解'
        },
        estimatedTime: 10, // minutes
        required: true
    },
    discussion: {
        id: 'discussion',
        order: 6,
        title: {
            en: 'Discussion',
            zh: '讨论'
        },
        description: {
            en: 'Share your thoughts on the topic',
            zh: '分享你对这个话题的想法'
        },
        estimatedTime: 10, // minutes
        required: false
    }
};

// Configuration
const appConfig = {
    version: '1.0.0',
    title: 'Tuvalu Interactive Preview',
    defaultLanguage: 'en',
    supportedLanguages: ['en', 'zh'],
    studentIdPattern: /^\d{1,8}$/,
    maxDiscussionLength: 500,
    quizPassScore: 60,
    autoSaveInterval: 30000, // 30 seconds
    audioPreload: true
};

// Error Messages
const errorMessages = {
    en: {
        invalidStudentId: 'Please enter a valid student ID (1-8 digits)',
        audioLoadFailed: 'Failed to load audio. Please try again.',
        networkError: 'Network error. Please check your connection.',
        saveFailed: 'Failed to save data. Please try again.',
        permissionDenied: 'Permission denied. Please allow access.'
    },
    zh: {
        invalidStudentId: '请输入有效的学号（1-8位数字）',
        audioLoadFailed: '加载音频失败，请重试。',
        networkError: '网络错误，请检查连接。',
        saveFailed: '保存数据失败，请重试。',
        permissionDenied: '权限被拒绝，请允许访问。'
    }
};

// Success Messages
const successMessages = {
    en: {
        login: 'Welcome! You are now logged in.',
        moduleCompleted: 'Module completed successfully!',
        quizSubmitted: 'Quiz submitted successfully!',
        discussionSubmitted: 'Discussion submitted successfully!',
        dataExported: 'Data exported successfully!',
        settingsSaved: 'Settings saved successfully!'
    },
    zh: {
        login: '欢迎！您已成功登录。',
        moduleCompleted: '模块完成成功！',
        quizSubmitted: '测验提交成功！',
        discussionSubmitted: '讨论提交成功！',
        dataExported: '数据导出成功！',
        settingsSaved: '设置保存成功！'
    }
};

// Get localized error message
function getErrorMessage(key) {
    return errorMessages[window.currentLanguage]?.[key] || errorMessages.en[key] || key;
}

// Get localized success message
function getSuccessMessage(key) {
    return successMessages[window.currentLanguage]?.[key] || successMessages.en[key] || key;
}

// Calculate total estimated time
function getTotalEstimatedTime() {
    const modules = Object.values(moduleInfo);
    return modules.reduce((total, module) => total + module.estimatedTime, 0);
}

// Get required modules
function getRequiredModules() {
    return Object.values(moduleInfo).filter(module => module.required);
}

// Get optional modules
function getOptionalModules() {
    return Object.values(moduleInfo).filter(module => !module.required);
}

// Check if all required modules are completed
function areRequiredModulesCompleted(progress) {
    const requiredModules = getRequiredModules();
    return requiredModules.every(module => progress[module.id]?.completed);
}

// Calculate completion percentage
function calculateCompletionPercentage(progress) {
    const modules = Object.values(moduleInfo);
    const completed = modules.filter(module => progress[module.id]?.completed).length;
    return calculatePercentage(completed, modules.length);
}

// Get module by ID
function getModuleById(moduleId) {
    return Object.values(moduleInfo).find(module => module.id === moduleId);
}

// Get modules in order
function getModulesInOrder() {
    return Object.values(moduleInfo).sort((a, b) => a.order - b.order);
}