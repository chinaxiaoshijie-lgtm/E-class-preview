// Quiz Module
let quizSubmitted = false;
let quizAnswers = {};

function submitQuiz() {
    const quizItems = document.querySelectorAll('.quiz-item');
    const quizResults = document.getElementById('quiz-results');
    const quizScore = document.getElementById('quiz-score');
    const quizTotal = document.getElementById('quiz-total');
    const quizPercentage = document.getElementById('quiz-percentage');
    const quizContent = document.getElementById('quiz-content');

    let score = 0;
    let total = quizItems.length;
    quizAnswers = {};

    quizItems.forEach(item => {
        const questionId = item.getAttribute('data-id');
        const correctAnswer = item.getAttribute('data-correct') || item.getAttribute('data-answer');
        let userAnswer = null;
        let isCorrect = false;

        // Get user answer for multiple choice
        const radioInput = item.querySelector(`input[type="radio"][name="quiz-${questionId}"]:checked`);
        if (radioInput) {
            userAnswer = radioInput.value;
            isCorrect = userAnswer === correctAnswer;
        }

        // Get user answer for fill-in-the-blank
        const textInput = item.querySelector(`input[type="text"][name="quiz-${questionId}"]`);
        if (textInput) {
            userAnswer = textInput.value.trim().toLowerCase();
            isCorrect = userAnswer === correctAnswer.toLowerCase();
        }

        quizAnswers[questionId] = userAnswer;

        // Update UI
        if (isCorrect) {
            item.classList.add('correct');
            score++;
        } else {
            item.classList.add('incorrect');
        }

        // Disable inputs
        const inputs = item.querySelectorAll('input');
        inputs.forEach(input => input.disabled = true);
    });

    // Update results
    quizScore.textContent = score;
    quizTotal.textContent = total;
    const percentage = calculatePercentage(score, total);
    quizPercentage.textContent = percentage;

    // Show results
    quizResults.classList.remove('hidden');
    quizResults.classList.add('fade-in');

    // Save results
    saveQuizResults(score, total, percentage);

    // Update submit button to retry button
    const submitBtn = quizContent.querySelector('.btn-primary');
    if (submitBtn) {
        submitBtn.textContent = getTranslation('quiz.retry') || 'Retry';
        submitBtn.removeEventListener('click', submitQuiz);
        submitBtn.addEventListener('click', retryQuiz);
    }

    quizSubmitted = true;
    trackModuleCompletion('quiz');

    // Show feedback
    if (percentage >= 80) {
        showToast(`Excellent! Score: ${percentage}%`, 4000, 'success');
    } else if (percentage >= 60) {
        showToast(`Good job! Score: ${percentage}%`, 4000, 'info');
    } else {
        showToast(`Keep practicing! Score: ${percentage}%`, 4000, 'warning');
    }
}

function retryQuiz() {
    quizSubmitted = false;
    quizAnswers = {};

    // Reset all quiz items
    const quizItems = document.querySelectorAll('.quiz-item');
    quizItems.forEach(item => {
        item.classList.remove('correct', 'incorrect');

        // Enable inputs
        const inputs = item.querySelectorAll('input');
        inputs.forEach(input => {
            input.disabled = false;
            input.checked = false;
            input.value = '';
        });
    });

    // Hide results
    const quizResults = document.getElementById('quiz-results');
    quizResults.classList.add('hidden');

    // Reload questions
    loadQuizQuestions();

    trackModuleStart('quiz');
}

function saveQuizResults(score, total, percentage) {
    if (!window.currentStudentId) return;

    const quizData = {
        studentId: window.currentStudentId,
        score: score,
        total: total,
        percentage: percentage,
        answers: quizAnswers,
        timestamp: getCurrentTimestamp(),
        date: getCurrentDate()
    };

    // Save results
    saveToLocalStorage(`tuvalu_${window.currentStudentId}_quiz_results`, quizData);

    // Save answers
    saveToLocalStorage(`tuvalu_${window.currentStudentId}_quiz_answers`, quizAnswers);

    // Track history
    const quizHistory = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_quiz_history`, []);
    quizHistory.push({
        score: score,
        total: total,
        percentage: percentage,
        timestamp: getCurrentTimestamp()
    });
    saveToLocalStorage(`tuvalu_${window.currentStudentId}_quiz_history`, quizHistory);
}

// Discussion Module
document.addEventListener('DOMContentLoaded', function() {
    const submitDiscussionBtn = document.getElementById('submit-discussion');
    const discussionText = document.getElementById('discussion-text');
    const charCount = document.getElementById('char-count');
    const discussionHistoryList = document.getElementById('discussion-history-list');
    const discussionOptions = document.querySelectorAll('.discussion-option input[type="radio"]');

    // Character count
    if (discussionText && charCount) {
        discussionText.addEventListener('input', () => {
            const length = discussionText.value.length;
            charCount.textContent = length;
            charCount.style.color = length > 450 ? 'var(--accent-color)' : 'inherit';
        });
    }

    // Submit discussion
    if (submitDiscussionBtn) {
        submitDiscussionBtn.addEventListener('click', submitDiscussion);
    }

    // Load discussion history
    loadDiscussionHistory();

    function submitDiscussion() {
        const text = discussionText.value.trim();
        const selectedOption = document.querySelector('.discussion-option input[type="radio"]:checked');

        if (!text && !selectedOption) {
            showToast('Please select an option or write your answer', 3000, 'warning');
            return;
        }

        const optionValue = selectedOption ? selectedOption.value : null;
        const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;

        const discussionData = {
            studentId: window.currentStudentId,
            selectedOption: optionValue,
            text: text,
            wordCount: wordCount,
            characterCount: text.length,
            timestamp: getCurrentTimestamp(),
            date: getCurrentDate()
        };

        // Save discussion
        saveDiscussion(discussionData);

        // Clear input
        discussionText.value = '';
        charCount.textContent = '0';
        if (selectedOption) {
            selectedOption.checked = false;
        }

        // Reload history
        loadDiscussionHistory();

        // Show success message
        showToast('Discussion submitted successfully!', 3000, 'success');

        // Track module completion
        trackModuleCompletion('discussion');
    }

    function saveDiscussion(data) {
        if (!window.currentStudentId) return;

        // Save individual discussion
        const discussionId = generateId();
        saveToLocalStorage(`tuvalu_${window.currentStudentId}_discussion_${discussionId}`, data);

        // Update discussion list
        const discussions = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_discussions`, []);
        discussions.push(data);
        saveToLocalStorage(`tuvalu_${window.currentStudentId}_discussions`, discussions);

        // Track module start
        trackModuleStart('discussion');
    }

    function loadDiscussionHistory() {
        if (!discussionHistoryList) return;

        const discussions = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_discussions`, []);

        if (discussions.length === 0) {
            discussionHistoryList.innerHTML = '<p class="no-history">No discussion history yet.</p>';
            return;
        }

        const historyHtml = discussions
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .map(d => `
                <div class="history-item">
                    <div class="date">${new Date(d.timestamp).toLocaleString()}</div>
                    ${d.selectedOption ? `<div class="selected-option">Option: ${d.selectedOption.toUpperCase()}</div>` : ''}
                    <div class="content">${escapeHtml(d.text)}</div>
                    <div class="word-count">${d.wordCount} words</div>
                </div>
            `).join('');

        discussionHistoryList.innerHTML = historyHtml;
    }
});

// Quiz functions (using global functions from core.js)
// All quiz functions are now in core.js, no need to redefine them here

// Discussion Module
document.addEventListener('DOMContentLoaded', function() {
    const submitDiscussionBtn = document.getElementById('submit-discussion');
    const discussionText = document.getElementById('discussion-text');
    const charCount = document.getElementById('char-count');
    const discussionHistoryList = document.getElementById('discussion-history-list');
    const discussionOptions = document.querySelectorAll('.discussion-option input[type="radio"]');

    // Character count
    if (discussionText && charCount) {
        discussionText.addEventListener('input', () => {
            const length = discussionText.value.length;
            charCount.textContent = length;
            charCount.style.color = length > 450 ? 'var(--accent-color)' : 'inherit';
        });
    }

    // Submit discussion
    if (submitDiscussionBtn) {
        submitDiscussionBtn.addEventListener('click', submitDiscussion);
    }

    // Load discussion history
    loadDiscussionHistory();

    function submitDiscussion() {
        const text = discussionText.value.trim();
        const selectedOption = document.querySelector('.discussion-option input[type="radio"]:checked');

        if (!text && !selectedOption) {
            showToast('Please select an option or write your answer', 3000, 'warning');
            return;
        }

        const optionValue = selectedOption ? selectedOption.value : null;
        const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;

        const discussionData = {
            studentId: window.currentStudentId,
            selectedOption: optionValue,
            text: text,
            wordCount: wordCount,
            characterCount: text.length,
            timestamp: getCurrentTimestamp(),
            date: getCurrentDate()
        };

        // Save discussion
        saveDiscussion(discussionData);

        // Clear input
        discussionText.value = '';
        charCount.textContent = '0';
        if (selectedOption) {
            selectedOption.checked = false;
        }

        // Reload history
        loadDiscussionHistory();

        // Show success message
        showToast('Discussion submitted successfully!', 3000, 'success');

        // Track module completion
        trackModuleCompletion('discussion');
    }

    function saveDiscussion(data) {
        if (!window.currentStudentId) return;

        // Save individual discussion
        const discussionId = generateId();
        saveToLocalStorage(`tuvalu_${window.currentStudentId}_discussion_${discussionId}`, data);

        // Update discussion list
        const discussions = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_discussions`, []);
        discussions.push(data);
        saveToLocalStorage(`tuvalu_${window.currentStudentId}_discussions`, discussions);

        // Track module start
        trackModuleStart('discussion');
    }

    function loadDiscussionHistory() {
        if (!discussionHistoryList) return;

        const discussions = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_discussions`, []);

        if (discussions.length === 0) {
            discussionHistoryList.innerHTML = '<p class="no-history">No discussion history yet.</p>';
            return;
        }

        const historyHtml = discussions
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .map(d => `
                <div class="history-item">
                    <div class="date">${new Date(d.timestamp).toLocaleString()}</div>
                    ${d.selectedOption ? `<div class="selected-option">Option: ${d.selectedOption.toUpperCase()}</div>` : ''}
                    <div class="content">${escapeHtml(d.text)}</div>
                    <div class="word-count">${d.wordCount} words</div>
                </div>
            `).join('');

        discussionHistoryList.innerHTML = historyHtml;
    }
});

function restoreQuizAnswers() {
    const savedAnswers = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_quiz_answers`, {});

    Object.entries(savedAnswers).forEach(([questionId, answer]) => {
        const input = document.querySelector(`input[name="quiz-${questionId}"][type="radio"][value="${answer}"]`);
        if (input) {
            input.checked = true;
        }

        const textInput = document.querySelector(`input[name="quiz-${questionId}"][type="text"]`);
        if (textInput) {
            textInput.value = answer;
        }
    });
}

function submitQuiz() {
    const quizItems = document.querySelectorAll('.quiz-item');
    const quizResults = document.getElementById('quiz-results');
    const quizScore = document.getElementById('quiz-score');
    const quizTotal = document.getElementById('quiz-total');
    const quizPercentage = document.getElementById('quiz-percentage');
    const quizContent = document.getElementById('quiz-content');

    let score = 0;
    let total = quizItems.length;
    quizAnswers = {};

    quizItems.forEach(item => {
        const questionId = item.getAttribute('data-id');
        const correctAnswer = item.getAttribute('data-correct') || item.getAttribute('data-answer');
        let userAnswer = null;
        let isCorrect = false;

        // Get user answer for multiple choice
        const radioInput = item.querySelector(`input[type="radio"][name="quiz-${questionId}"]:checked`);
        if (radioInput) {
            userAnswer = radioInput.value;
            isCorrect = userAnswer === correctAnswer;
        }

        // Get user answer for fill-in-the-blank
        const textInput = item.querySelector(`input[type="text"][name="quiz-${questionId}"]`);
        if (textInput) {
            userAnswer = textInput.value.trim().toLowerCase();
            isCorrect = userAnswer === correctAnswer.toLowerCase();
        }

        quizAnswers[questionId] = userAnswer;

        // Update UI
        if (isCorrect) {
            item.classList.add('correct');
            score++;
        } else {
            item.classList.add('incorrect');
        }

        // Disable inputs
        const inputs = item.querySelectorAll('input');
        inputs.forEach(input => input.disabled = true);
    });

    // Update results
    quizScore.textContent = score;
    quizTotal.textContent = total;
    const percentage = calculatePercentage(score, total);
    quizPercentage.textContent = percentage;

    // Show results
    quizResults.classList.remove('hidden');
    quizResults.classList.add('fade-in');

    // Save results
    saveQuizResults(score, total, percentage);

    // Update submit button to retry button
    const submitBtn = quizContent.querySelector('.btn-primary');
    if (submitBtn) {
        submitBtn.textContent = getTranslation('quiz.retry') || 'Retry';
        submitBtn.removeEventListener('click', submitQuiz);
        submitBtn.addEventListener('click', retryQuiz);
    }

    quizSubmitted = true;
    trackModuleCompletion('quiz');

    // Show feedback
    if (percentage >= 80) {
        showToast(`Excellent! Score: ${percentage}%`, 4000, 'success');
    } else if (percentage >= 60) {
        showToast(`Good job! Score: ${percentage}%`, 4000, 'info');
    } else {
        showToast(`Keep practicing! Score: ${percentage}%`, 4000, 'warning');
    }
}

function retryQuiz() {
    quizSubmitted = false;
    quizAnswers = {};

    // Reset all quiz items
    const quizItems = document.querySelectorAll('.quiz-item');
    quizItems.forEach(item => {
        item.classList.remove('correct', 'incorrect');

        // Enable inputs
        const inputs = item.querySelectorAll('input');
        inputs.forEach(input => {
            input.disabled = false;
            input.checked = false;
            input.value = '';
        });
    });

    // Hide results
    const quizResults = document.getElementById('quiz-results');
    quizResults.classList.add('hidden');

    // Reload questions
    loadQuizQuestions();

    trackModuleStart('quiz');
}

function saveQuizResults(score, total, percentage) {
    if (!window.currentStudentId) return;

    const quizData = {
        studentId: window.currentStudentId,
        score: score,
        total: total,
        percentage: percentage,
        answers: quizAnswers,
        timestamp: getCurrentTimestamp(),
        date: getCurrentDate()
    };

    // Save results
    saveToLocalStorage(`tuvalu_${window.currentStudentId}_quiz_results`, quizData);

    // Save answers
    saveToLocalStorage(`tuvalu_${window.currentStudentId}_quiz_answers`, quizAnswers);

    // Track history
    const quizHistory = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_quiz_history`, []);
    quizHistory.push({
        score: score,
        total: total,
        percentage: percentage,
        timestamp: getCurrentTimestamp()
    });
    saveToLocalStorage(`tuvalu_${window.currentStudentId}_quiz_history`, quizHistory);
}
