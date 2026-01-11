// Main Application Module

// Global switchModule function (must be outside DOMContentLoaded)
function switchModule(moduleName) {
    const navItems = document.querySelectorAll('.nav-item');
    const modules = document.querySelectorAll('.module');

    // Update navigation
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-module') === moduleName) {
            item.classList.add('active');
        }
    });

    // Update modules
    modules.forEach(module => {
        module.classList.remove('active');
        if (module.id === moduleName) {
            module.classList.add('active');
        }
    });

    // Track module start
    trackModuleStart(moduleName);

    // Load dynamic content for specific modules
    if (moduleName === 'reading') {
        loadReadingContent(window.currentReadingLevel || 'basic');
    } else if (moduleName === 'mindmap') {
        setTimeout(() => renderMindMap(), 100);
    } else if (moduleName === 'quiz') {
        setTimeout(() => loadQuizQuestions(), 100);
    } else if (moduleName === 'listening') {
        // Listening content is already in HTML, just ensure it's visible
        setTimeout(() => {
            const listeningContent = document.getElementById('listening');
            if (listeningContent) {
                // Initialize mini audio players
                if (window.initMiniAudioPlayers) {
                    window.initMiniAudioPlayers();
                }
            }
        }, 100);
    }

    // Update URL hash
    window.location.hash = moduleName;

    // Smooth scroll to top of module
    const moduleElement = document.getElementById(moduleName);
    if (moduleElement) {
        smoothScrollTo(moduleElement, 100);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    const modules = document.querySelectorAll('.module');

    // Initialize navigation
    initNavigation();

    // Check if user is already logged in
    checkAutoLogin();

    function initNavigation() {
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const targetModule = item.getAttribute('data-module');
                switchModule(targetModule);
            });
        });
    }

    function checkAutoLogin() {
        const lastStudentId = loadFromLocalStorage('tuvalu_last_student_id');
        if (lastStudentId && validateStudentId(lastStudentId)) {
            // Check if there's URL hash to navigate to specific module
            const hash = window.location.hash.replace('#', '');
            if (hash) {
                // Auto-login and navigate to module
                const loginForm = document.getElementById('login-form');
                const studentIdInput = document.getElementById('student-id');
                studentIdInput.value = lastStudentId;
                loginForm.dispatchEvent(new Event('submit'));

                // Navigate to module after a short delay
                setTimeout(() => {
                    const targetModule = document.querySelector(`[data-module="${hash}"]`);
                    if (targetModule) {
                        targetModule.click();
                    }
                }, 500);
            }
        }
    }

    // Handle URL hash changes
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '');
        if (hash) {
            const targetModule = document.querySelector(`[data-module="${hash}"]`);
            if (targetModule) {
                targetModule.click();
            }
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);

    function handleKeyboardShortcuts(e) {
        // Only handle shortcuts when not in input fields
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }

        // Number keys 1-6 to switch modules
        if (e.key >= '1' && e.key <= '6') {
            const moduleIndex = parseInt(e.key) - 1;
            if (navItems[moduleIndex]) {
                navItems[moduleIndex].click();
            }
        }

        // Escape to go back (optional)
        if (e.key === 'Escape') {
            // Implement back navigation if needed
        }
    }

    // Network status monitoring
    if (window.addEventListener) {
        window.addEventListener('online', () => {
            showToast('You are back online!', 2000, 'success');
        });

        window.addEventListener('offline', () => {
            showToast('You are offline. Some features may be limited.', 3000, 'warning');
        });
    }

    // Before unload - save state
    window.addEventListener('beforeunload', () => {
        if (window.currentStudentId) {
            // Save current state
            const currentState = {
                studentId: window.currentStudentId,
                language: window.currentLanguage,
                currentModule: document.querySelector('.nav-item.active')?.getAttribute('data-module') || null,
                timestamp: getCurrentTimestamp()
            };
            saveToLocalStorage('tuvalu_last_state', currentState);
        }
    });

    // Page visibility change
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Page is hidden - save progress
            saveCurrentProgress();
        } else {
            // Page is visible - check for updates
            if (window.currentStudentId) {
                // Reload progress
                loadStudentProgress(window.currentStudentId);
                updateOverallProgress();
            }
        }
    });

    function saveCurrentProgress() {
        if (!window.currentStudentId) return;

        // Save current progress
        if (window.studentProgress) {
            saveToLocalStorage(`tuvalu_${window.currentStudentId}_progress`, window.studentProgress);
        }
    }

    // Smooth scroll to module (for deep linking)
    function scrollToModule(moduleName) {
        const module = document.getElementById(moduleName);
        if (module) {
            const navItem = document.querySelector(`[data-module="${moduleName}"]`);
            if (navItem) {
                navItem.click();
            } else {
                // Show all modules first
                document.getElementById('login-section').classList.add('hidden');
                document.getElementById('main-app').classList.remove('hidden');
                // Then switch to module
                setTimeout(() => {
                    const targetModule = document.querySelector(`[data-module="${moduleName}"]`);
                    if (targetModule) {
                        targetModule.click();
                    }
                }, 100);
            }
        }
    }

    // Handle direct module links
    const hash = window.location.hash.replace('#', '');
    if (hash) {
        setTimeout(() => {
            scrollToModule(hash);
        }, 100);
    }

    // Expose functions to window for debugging
    window.debug = {
        getStudentId: () => window.currentStudentId,
        getProgress: () => window.studentProgress,
        getLanguage: () => window.currentLanguage,
        getStats: () => window.currentStudentId ? getStudentStatistics(window.currentStudentId) : null,
        clearData: () => window.currentStudentId ? clearAllStudentData(window.currentStudentId) : null,
        exportData: () => window.currentStudentId ? exportAllData() : null,
        setLanguage: (lang) => updateLanguage(lang),
        switchModule: (module) => switchModule(module)
    };

    console.log('Tuvalu Learning Platform initialized');
    console.log('Debug functions available: window.debug');
});

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);

    // Log error for debugging
    if (window.currentStudentId) {
        const errorData = {
            studentId: window.currentStudentId,
            error: {
                message: e.error?.message || e.message,
                stack: e.error?.stack,
                filename: e.filename,
                lineno: e.lineno,
                colno: e.colno
            },
            timestamp: getCurrentTimestamp(),
            userAgent: navigator.userAgent
        };
        saveToLocalStorage(`tuvolu_${window.currentStudentId}_error_${getCurrentTimestamp()}`, errorData);
    }
});

// Make debug object accessible
window.app = {
    trackModuleStart,
    trackModuleCompletion,
    getStudentStatistics,
    displayStatistics,
    exportAllData,
    updateLanguage,
    toggleLanguage,
    switchModule
};