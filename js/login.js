// Login Module
document.addEventListener('DOMContentLoaded', function() {
    const loginSection = document.getElementById('login-section');
    const loginForm = document.getElementById('login-form');
    const studentIdInput = document.getElementById('student-id');
    const loginError = document.getElementById('login-error');

    // Check if already logged in
    checkExistingLogin();

    // Handle form submission
    loginForm.addEventListener('submit', handleLogin);

    function checkExistingLogin() {
        const lastStudentId = loadFromLocalStorage('tuvalu_last_student_id');
        if (lastStudentId && validateStudentId(lastStudentId)) {
            // Auto-login (optional - comment out if not desired)
            // login(lastStudentId);
        }
    }

    function handleLogin(event) {
        event.preventDefault();

        const studentId = studentIdInput.value.trim();

        // Validate student ID
        if (!validateStudentId(studentId)) {
            showLoginError('Please enter a valid student ID (1-8 digits)');
            shakeInput();
            return;
        }

        // Login successful
        login(studentId);
    }

    function login(studentId) {
        // Save student ID
        saveToLocalStorage('tuvalu_last_student_id', studentId);

        // Create student data entry
        const studentData = {
            studentId: studentId,
            loginTime: getCurrentTimestamp(),
            date: getCurrentDate(),
            deviceInfo: getDeviceInfo()
        };
        saveToLocalStorage(`tuvalu_${studentId}_login_${getCurrentTimestamp()}`, studentData);

        // Show success message
        showToast(`Welcome, Student ${studentId}!`, 3000, 'success');

        // Hide login section and show main app
        loginSection.classList.add('hidden');
        const mainApp = document.getElementById('main-app');
        mainApp.classList.remove('hidden');
        mainApp.classList.add('fade-in');

        // Set student ID in header
        document.getElementById('display-student-id').textContent = studentId;

        // Initialize other modules
        initializeApp(studentId);
    }

    function showLoginError(message) {
        loginError.textContent = message;
        loginError.style.display = 'block';
        loginError.classList.add('shake');
        setTimeout(() => {
            loginError.classList.remove('shake');
        }, 500);
    }

    function shakeInput() {
        studentIdInput.classList.add('shake');
        setTimeout(() => {
            studentIdInput.classList.remove('shake');
        }, 500);
    }
        }, 500);
    }

    function initializeApp(studentId) {
        // Update global student ID
        window.currentStudentId = studentId;

        // Load saved progress
        loadStudentProgress(studentId);

        // Initialize language
        const savedLang = loadFromLocalStorage('tuvalu_language', 'en');
        window.currentLanguage = savedLang;
        updateLanguage(savedLang);

        // Update progress
        updateOverallProgress();

        // Track module completion
        trackModuleCompletion();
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

    function updateModuleStatusIndicators() {
        const modules = ['audioBriefing', 'listening', 'reading', 'mindmap', 'quiz', 'discussion'];
        modules.forEach(module => {
            const statusEl = document.getElementById(`status-${module.toLowerCase().replace(/[A-Z]/g, m => '-' + m.toLowerCase())}`);
            if (statusEl && window.studentProgress[module].completed) {
                statusEl.classList.add('completed');
            }
        });
    }

    function updateOverallProgress() {
        if (!window.studentProgress) return;

        const modules = Object.keys(window.studentProgress);
        const completed = modules.filter(m => window.studentProgress[m].completed).length;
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

    function trackModuleCompletion() {
        // Track when modules are completed
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const target = mutation.target;
                    if (target.classList.contains('completed')) {
                        updateOverallProgress();
                    }
                }
            });
        });

        // Observe all module sections
        document.querySelectorAll('.module').forEach(module => {
            observer.observe(module, { attributes: true, attributeFilter: ['class'] });
        });
    }
});