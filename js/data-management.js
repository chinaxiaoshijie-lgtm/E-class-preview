// Data Management Module

// Track data export
function trackDataExport(studentId) {
    const exportData = {
        studentId: studentId,
        timestamp: getCurrentTimestamp(),
        date: getCurrentDate(),
        userAgent: navigator.userAgent
    };

    saveToLocalStorage(`tuvalu_${studentId}_export_${getCurrentTimestamp()}`, exportData);
}

// Export all student data (must be global scope)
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
    trackDataExport(studentId);
}

// Get student statistics
function getStudentStatistics(studentId) {
    const progress = loadFromLocalStorage(`tuvalu_${studentId}_progress`, {});
    const quizResults = loadFromLocalStorage(`tuvalu_${studentId}_quiz_results`, {});
    const quizHistory = loadFromLocalStorage(`tuvalu_${studentId}_quiz_history`, []);
    const readingData = loadFromLocalStorage(`tuvalu_${studentId}_reading_level`, {});
    const wordClicks = loadFromLocalStorage(`tuvalu_${studentId}_word_clicks`, {});
    const listeningProgress = loadFromLocalStorage(`tuvalu_${studentId}_listening_progress`, {});
    const discussions = loadFromLocalStorage(`tuvalu_${studentId}_discussions`, []);

    // Calculate module completion
    const modules = Object.keys(progress);
    const completedModules = modules.filter(m => progress[m] && progress[m].completed).length;
    const completionRate = calculatePercentage(completedModules, modules.length);

    // Calculate quiz statistics
    const quizScores = quizHistory.map(h => h.percentage);
    const averageQuizScore = quizScores.length > 0
        ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
        : 0;
    const highestQuizScore = quizScores.length > 0 ? Math.max(...quizScores) : 0;
    const lowestQuizScore = quizScores.length > 0 ? Math.min(...quizScores) : 0;
    const quizAttempts = quizHistory.length;

    // Calculate reading statistics
    const totalWordClicks = Object.values(wordClicks).reduce((sum, w) => sum + (w.count || 0), 0);
    const uniqueWordsClicked = Object.keys(wordClicks).length;
    const currentReadingLevel = readingData.level || 'basic';

    // Calculate listening statistics
    const listeningCompletions = Object.values(listeningProgress).filter(p => p).length;
    const totalListeningAttempts = Object.values(listeningProgress).reduce((sum, p) => sum + (p.playCount || 0), 0);

    // Calculate discussion statistics
    const discussionCount = discussions.length;
    const totalWords = discussions.reduce((sum, d) => sum + (d.wordCount || 0), 0);
    const averageDiscussionWords = discussionCount > 0 ? Math.round(totalWords / discussionCount) : 0;

    // Calculate time spent
    const timeData = modules.reduce((sum, m) => {
        if (progress[m] && progress[m].startedAt && progress[m].completedAt) {
            const start = new Date(progress[m].startedAt);
            const end = new Date(progress[m].completedAt);
            return sum + (end - start);
        }
        return sum;
    }, 0);
    const timeSpentMinutes = Math.round(timeData / 60000);

    return {
        studentId: studentId,
        completionRate: completionRate,
        completedModules: completedModules,
        totalModules: modules.length,
        quiz: {
            averageScore: averageQuizScore,
            highestScore: highestQuizScore,
            lowestScore: lowestQuizScore,
            attempts: quizAttempts,
            currentScore: quizResults.percentage || 0
        },
        reading: {
            currentLevel: currentReadingLevel,
            totalWordClicks: totalWordClicks,
            uniqueWordsClicked: uniqueWordsClicked
        },
        listening: {
            completions: listeningCompletions,
            totalAttempts: totalListeningAttempts
        },
        discussion: {
            count: discussionCount,
            totalWords: totalWords,
            averageWords: averageDiscussionWords
        },
        timeSpent: {
            minutes: timeSpentMinutes,
            hours: Math.round(timeSpentMinutes / 60)
        }
    };
}

// Display student statistics
function displayStatistics(studentId) {
    const stats = getStudentStatistics(studentId);

    const statsHtml = `
        <div class="statistics-container">
            <h3>Learning Statistics</h3>

            <div class="stats-section">
                <h4>Overall Progress</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-value">${stats.completionRate}%</div>
                        <div class="stat-label">Completion Rate</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${stats.completedModules}/${stats.totalModules}</div>
                        <div class="stat-label">Modules Completed</div>
                    </div>
                </div>
            </div>

            <div class="stats-section">
                <h4>Quiz Performance</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-value">${stats.quiz.currentScore}%</div>
                        <div class="stat-label">Current Score</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${stats.quiz.averageScore}%</div>
                        <div class="stat-label">Average Score</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${stats.quiz.highestScore}%</div>
                        <div class="stat-label">Highest Score</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${stats.quiz.attempts}</div>
                        <div class="stat-label">Total Attempts</div>
                    </div>
                </div>
            </div>

            <div class="stats-section">
                <h4>Reading Activity</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-value">${stats.reading.currentLevel}</div>
                        <div class="stat-label">Current Level</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${stats.reading.totalWordClicks}</div>
                        <div class="stat-label">Word Clicks</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${stats.reading.uniqueWordsClicked}</div>
                        <div class="stat-label">Unique Words</div>
                    </div>
                </div>
            </div>

            <div class="stats-section">
                <h4>Time Spent</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-value">${stats.timeSpent.minutes}</div>
                        <div class="stat-label">Minutes</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${stats.timeSpent.hours}</div>
                        <div class="stat-label">Hours</div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // You can create a modal or section to display this
    console.log(statsHtml);
    return statsHtml;
}

// Export statistics for teacher (CSV format)
function exportStudentStatistics(studentIds) {
    const allStats = studentIds.map(id => ({
        StudentID: id,
        CompletionRate: getStudentStatistics(id).completionRate,
        QuizScore: getStudentStatistics(id).quiz.currentScore,
        ReadingLevel: getStudentStatistics(id).reading.currentLevel,
        WordClicks: getStudentStatistics(id).reading.totalWordClicks,
        TimeSpent: getStudentStatistics(id).timeSpent.minutes,
        DiscussionPosts: getStudentStatistics(id).discussion.count
    }));

    exportAsCsv(allStats, 'student_statistics');
}

// Clear all student data
function clearAllStudentData(studentId) {
    const keysCleared = clearStudentData(studentId);

    if (keysCleared > 0) {
        showToast(`Cleared ${keysCleared} data entries`, 3000, 'success');
    } else {
        showToast('No data to clear', 3000, 'info');
    }
}

// Clear student data helper
function clearStudentData(studentId) {
    let keysCleared = 0;
    const pattern = `tuvalu_${studentId}_`;
    
    for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && key.startsWith(pattern)) {
            localStorage.removeItem(key);
            keysCleared++;
        }
    }
    
    return keysCleared;
}

// Get all student data helper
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

// Export as CSV helper
function exportAsCsv(data, filename) {
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => Object.values(row).join(','));
    const csv = [headers, ...rows].join('\n');
    downloadFile(csv, `${filename}.csv`, 'text/csv');
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    const dataExportBtn = document.getElementById('data-export');

    // Data export button
    if (dataExportBtn) {
        dataExportBtn.addEventListener('click', exportAllData);
    }
});
