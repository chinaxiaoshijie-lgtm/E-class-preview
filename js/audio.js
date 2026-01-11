// Audio Module
document.addEventListener('DOMContentLoaded', function() {
    // Audio Briefing Player
    const audioBriefingPlayer = document.getElementById('audio-briefing-player');
    const audioPlayPause = document.getElementById('audio-play-pause');
    const audioProgressBar = document.getElementById('audio-progress-bar');
    const audioCurrentTime = document.getElementById('audio-current-time');
    const audioDuration = document.getElementById('audio-duration');
    const speedButtons = document.querySelectorAll('.speed-btn');
    const toggleTranslationBtn = document.getElementById('toggle-translation');

    let showTranslation = false;
    let audioSpeed = 1;
    let isPlaying = false;

    // Initialize audio player
    if (audioBriefingPlayer) {
        initAudioPlayer();
    }

    // Initialize mini audio players for listening section
    initMiniAudioPlayers();

    function initAudioPlayer() {
        // Load metadata
        audioBriefingPlayer.addEventListener('loadedmetadata', () => {
            audioDuration.textContent = formatTime(audioBriefingPlayer.duration);
            audioProgressBar.max = audioBriefingPlayer.duration;
        });

        // Update progress
        audioBriefingPlayer.addEventListener('timeupdate', () => {
            audioProgressBar.value = audioBriefingPlayer.currentTime;
            audioCurrentTime.textContent = formatTime(audioBriefingPlayer.currentTime);

            // Update progress bar fill
            const percentage = (audioBriefingPlayer.currentTime / audioBriefingPlayer.duration) * 100;
            audioProgressBar.style.background = `linear-gradient(to right, var(--primary-color) ${percentage}%, var(--border-color) ${percentage}%)`;
        });

        // Handle play/pause
        audioBriefingPlayer.addEventListener('play', () => {
            isPlaying = true;
            audioPlayPause.textContent = '⏸️';
            trackModuleStart('audioBriefing');
        });

        audioBriefingPlayer.addEventListener('pause', () => {
            isPlaying = false;
            audioPlayPause.textContent = '▶️';
        });

        // Handle audio end
        audioBriefingPlayer.addEventListener('ended', () => {
            isPlaying = false;
            audioPlayPause.textContent = '▶️';
            trackModuleCompletion('audioBriefing');
            showToast('Audio briefing completed!', 3000, 'success');
        });

        // Handle audio error
        audioBriefingPlayer.addEventListener('error', (e) => {
            console.error('Audio error:', e);
            showToast('Error loading audio. Please try again.', 3000, 'error');
        });

        // Play/Pause button
        audioPlayPause.addEventListener('click', () => {
            if (isPlaying) {
                audioBriefingPlayer.pause();
            } else {
                audioBriefingPlayer.play();
            }
        });

        // Progress bar seek
        audioProgressBar.addEventListener('input', (e) => {
            audioBriefingPlayer.currentTime = e.target.value;
        });

        // Speed controls
        speedButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const speed = parseFloat(btn.getAttribute('data-speed'));
                audioBriefingPlayer.playbackRate = speed;
                audioSpeed = speed;

                speedButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Toggle translation
        if (toggleTranslationBtn) {
            toggleTranslationBtn.addEventListener('click', () => {
                showTranslation = !showTranslation;
                toggleTranslationBtn.textContent = showTranslation ? 'Hide Translation' : 'Show Translation';
                updateSubtitleDisplay();
            });
        }

        // Simulated subtitles (you can replace with real subtitle data)
        const subtitles = [
            { time: 0, text: { en: "Welcome to today's briefing about Tuvalu.", zh: "欢迎收听今天关于图瓦卢的简报。" } },
            { time: 5, text: { en: "Tuvalu is a small island nation in the Pacific Ocean.", zh: "图瓦卢是太平洋上的一个小岛国。" } },
            { time: 10, text: { en: "It's facing a serious threat from climate change.", zh: "它面临着气候变化的严重威胁。" } },
            { time: 15, text: { en: "Rising sea levels are causing the country to disappear.", zh: "海平面上升导致这个国家正在消失。" } },
            { time: 20, text: { en: "Let's learn more about this important issue.", zh: "让我们了解更多关于这个重要问题的信息。" } }
        ];

        // Update subtitles based on current time
        audioBriefingPlayer.addEventListener('timeupdate', () => {
            const currentTime = audioBriefingPlayer.currentTime;
            const currentSubtitle = subtitles.find(sub => currentTime >= sub.time && currentTime < sub.time + 5);

            if (currentSubtitle) {
                updateSubtitle(currentSubtitle);
            } else {
                clearSubtitle();
            }

            // Update speaker indicators
            updateSpeakerIndicators(currentTime);
        });
    }

    function updateSubtitle(subtitle) {
        const subtitleDisplay = document.getElementById('subtitle-display');
        if (!subtitleDisplay) return;

        let html = `<p class="subtitle-en">${subtitle.text.en}</p>`;
        if (showTranslation) {
            html += `<p class="translation">${subtitle.text.zh}</p>`;
        }
        subtitleDisplay.innerHTML = html;
    }

    function clearSubtitle() {
        const subtitleDisplay = document.getElementById('subtitle-display');
        if (subtitleDisplay) {
            subtitleDisplay.innerHTML = '';
        }
    }

    function updateSubtitleDisplay() {
        // Re-render current subtitle with/without translation
        const currentTime = audioBriefingPlayer.currentTime;
        const subtitles = [
            { time: 0, text: { en: "Welcome to today's briefing about Tuvalu.", zh: "欢迎收听今天关于图瓦卢的简报。" } },
            { time: 5, text: { en: "Tuvalu is a small island nation in the Pacific Ocean.", zh: "图瓦卢是太平洋上的一个小岛国。" } },
            { time: 10, text: { en: "It's facing a serious threat from climate change.", zh: "它面临着气候变化的严重威胁。" } },
            { time: 15, text: { en: "Rising sea levels are causing the country to disappear.", zh: "海平面上升导致这个国家正在消失。" } },
            { time: 20, text: { en: "Let's learn more about this important issue.", zh: "让我们了解更多关于这个重要问题的信息。" } }
        ];
        const currentSubtitle = subtitles.find(sub => currentTime >= sub.time && currentTime < sub.time + 5);

        if (currentSubtitle) {
            updateSubtitle(currentSubtitle);
        }
    }

    function updateSpeakerIndicators(currentTime) {
        const alexSpeaker = document.querySelector('.speaker.alex');
        const sarahSpeaker = document.querySelector('.speaker.sarah');

        if (!alexSpeaker || !sarahSpeaker) return;

        // Simple alternation based on time
        if (Math.floor(currentTime / 5) % 2 === 0) {
            alexSpeaker.classList.add('active');
            sarahSpeaker.classList.remove('active');
        } else {
            alexSpeaker.classList.remove('active');
            sarahSpeaker.classList.add('active');
        }
    }
}

// Mini Audio Players for Listening Section
function initMiniAudioPlayers() {
    const miniPlayers = document.querySelectorAll('.audio-player-mini');

    miniPlayers.forEach(player => {
        const playBtn = player.querySelector('.audio-btn-small');
        const audioId = playBtn.getAttribute('data-audio');
        const audio = document.getElementById(audioId);

        if (playBtn && audio) {
            playBtn.addEventListener('click', () => {
                if (audio.paused) {
                    // Pause all other audio
                    document.querySelectorAll('audio').forEach(a => {
                        if (a !== audio) {
                            a.pause();
                        }
                    });
                    // Reset all buttons
                    document.querySelectorAll('.audio-btn-small').forEach(btn => {
                        btn.textContent = '▶️';
                    });

                    audio.play();
                    playBtn.textContent = '⏸️';

                    // Track module start
                    const paragraphId = player.closest('.paragraph-section').id;
                    trackModuleStart('listening');

                } else {
                    audio.pause();
                    playBtn.textContent = '▶️';
                }
            });

            audio.addEventListener('ended', () => {
                playBtn.textContent = '▶️';
                showToast('Audio playback completed!', 2000, 'info');

                // Track listening completion
                const paragraphId = player.closest('.paragraph-section').id;
                trackListeningProgress(paragraphId);
            });

            audio.addEventListener('error', (e) => {
                console.error('Audio error:', e);
                showToast('Error loading audio', 2000, 'error');
            });
        }
    });
}

// Track listening progress
function trackListeningProgress(paragraphId) {
    if (!window.currentStudentId) return;

    const progressData = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_listening_progress`, {});

    if (!progressData[paragraphId]) {
        progressData[paragraphId] = {
            completedAt: getCurrentTimestamp(),
            playCount: 1
        };
    } else {
        progressData[paragraphId].playCount = (progressData[paragraphId].playCount || 0) + 1;
    }

    saveToLocalStorage(`tuvalu_${window.currentStudentId}_listening_progress`, progressData);

    // Check if all paragraphs are completed
    checkListeningCompletion();
}

function checkListeningCompletion() {
    const progressData = loadFromLocalStorage(`tuvalu_${window.currentStudentId}_listening_progress`, {});
    const allParagraphs = ['paragraph-1', 'paragraph-2-3', 'paragraph-4-6', 'paragraph-7-8'];
    const completed = allParagraphs.every(p => progressData[p]);

    if (completed) {
        trackModuleCompletion('listening');
    }
}

// Track module start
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

// Track module completion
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