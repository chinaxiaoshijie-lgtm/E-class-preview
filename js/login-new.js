// Login Module - DOM event handlers only
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const studentIdInput = document.getElementById('student-id');
    const loginError = document.getElementById('login-error');

    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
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
        });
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
        const loginSection = document.getElementById('login-section');
        const mainApp = document.getElementById('main-app');

        if (loginSection) loginSection.classList.add('hidden');
        if (mainApp) {
            mainApp.classList.remove('hidden');
            mainApp.classList.add('fade-in');
        }

        // Set student ID in header
        const displayStudentId = document.getElementById('display-student-id');
        if (displayStudentId) {
            displayStudentId.textContent = studentId;
        }

        // Set global student ID
        window.currentStudentId = studentId;

        // Initialize language
        const savedLang = loadFromLocalStorage('tuvalu_language', 'en');
        window.currentLanguage = savedLang;
        updateLanguage(savedLang);

        // Load saved progress
        loadStudentProgress(studentId);

        // Update progress
        updateOverallProgress();
    }

    function showLoginError(message) {
        if (loginError) {
            loginError.textContent = message;
            loginError.style.display = 'block';
            loginError.classList.add('shake');
            setTimeout(function() {
                loginError.classList.remove('shake');
            }, 500);
        }
    }

    function shakeInput() {
        if (studentIdInput) {
            studentIdInput.classList.add('shake');
            setTimeout(function() {
                studentIdInput.classList.remove('shake');
            }, 500);
        }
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
        const moduleIds = ['audio-briefing', 'listening', 'reading', 'mindmap', 'quiz', 'discussion'];

        modules.forEach(function(module, index) {
            const statusEl = document.getElementById(`status-${moduleIds[index]}`);
            if (statusEl && window.studentProgress[module] && window.studentProgress[module].completed) {
                statusEl.classList.add('completed');
            }
        });
    }
});