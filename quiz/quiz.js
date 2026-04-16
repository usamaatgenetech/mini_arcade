// IT Quiz Game Application
$(document).ready(function() {
    // ==================== STATE ====================
    const state = {
        playerName: '',
        difficulty: 'medium',
        currentQuestionIndex: 0,
        score: 0,
        questions: [],
        soundEnabled: true,
        isDarkMode: localStorage.getItem('theme') === 'dark',
        timerInterval: null,
        timeLeft: 15,
        answered: false
    };

    // ==================== INITIALIZATION ====================
    function init() {
        setupTheme();
        attachEventListeners();
        loadLeaderboard();
    }

    function setupTheme() {
        if (state.isDarkMode) {
            $('body').addClass('dark-mode');
            $('#themeToggle .theme-icon').text('☀️');
        } else {
            $('body').removeClass('dark-mode');
            $('#themeToggle .theme-icon').text('🌙');
        }
    }

    function attachEventListeners() {
        // Start Screen
        $('#startBtn').on('click', startQuiz);
        $('#viewLeaderboardBtn').on('click', showLeaderboard);
        
        // Difficulty Selection
        $('.difficulty-btn').on('click', function() {
            $('.difficulty-btn').removeClass('active');
            $(this).addClass('active');
            state.difficulty = $(this).data('difficulty');
        });

        // Player Name Input
        $('#playerName').on('keypress', function(e) {
            if (e.which === 13) {
                startQuiz();
            }
        });

        // Quiz Screen
        $(document).on('click', '.option-btn', selectAnswer);

        // Results Screen
        $('#tryAgainBtn').on('click', function() {
            showScreen('startScreen');
            $('#playerName').val('').focus();
        });
        $('#viewLeaderboardFromResultsBtn').on('click', showLeaderboard);

        // Leaderboard Screen
        $('#backFromLeaderboardBtn').on('click', function() {
            showScreen('startScreen');
        });
        $('.filter-btn').on('click', function() {
            $('.filter-btn').removeClass('active');
            $(this).addClass('active');
            displayLeaderboard($(this).data('filter'));
        });
        $('#clearLeaderboardBtn').on('click', clearLeaderboard);

        // Theme and Sound
        $('#themeToggle').on('click', toggleTheme);
        $('#soundToggle').on('click', toggleSound);
    }

    // ==================== SCREEN MANAGEMENT ====================
    function showScreen(screenId) {
        $('.screen').removeClass('active');
        $('#' + screenId).addClass('active');
    }

    // ==================== QUIZ LOGIC ====================
    function startQuiz() {
        const name = $('#playerName').val().trim();
        
        if (!name) {
            $('#nameError').text('Please enter your name');
            return;
        }
        if (name.length < 2) {
            $('#nameError').text('Name must be at least 2 characters');
            return;
        }

        $('#nameError').text('');
        state.playerName = name;
        
        // Filter and shuffle questions
        state.questions = QUESTIONS.filter(q => q.difficulty === state.difficulty)
            .sort(() => Math.random() - 0.5)
            .slice(0, 50);

        if (state.questions.length === 0) {
            alert('No questions available for this difficulty level');
            return;
        }

        state.currentQuestionIndex = 0;
        state.score = 0;
        state.answered = false;

        playSound('click');
        showScreen('quizScreen');
        displayQuestion();
    }

    function displayQuestion() {
        if (state.currentQuestionIndex >= state.questions.length) {
            endQuiz();
            return;
        }

        const question = state.questions[state.currentQuestionIndex];
        state.answered = false;
        state.timeLeft = 15;

        // Update header
        $('#questionCounter').text(`Question ${state.currentQuestionIndex + 1} of ${state.questions.length}`);
        $('#totalQuestions').text(state.questions.length);
        
        // Update progress bar
        const progress = ((state.currentQuestionIndex) / state.questions.length) * 100;
        $('#progressFill').css('width', progress + '%');

        // Display question
        $('#questionText').text(question.question);

        // Display options
        const optionsHtml = question.options.map((option, index) => `
            <button class="option-btn" data-index="${index}">${option}</button>
        `).join('');
        $('#optionsContainer').html(optionsHtml);

        // Update score display
        $('#scoreDisplay').text(state.score);

        // Start timer
        startTimer();
    }

    function startTimer() {
        clearInterval(state.timerInterval);
        
        state.timerInterval = setInterval(function() {
            state.timeLeft--;
            $('#timer').text(state.timeLeft + 's');

            if (state.timeLeft <= 5) {
                $('#timer').addClass('warning');
            } else {
                $('#timer').removeClass('warning');
            }

            if (state.timeLeft <= 0) {
                clearInterval(state.timerInterval);
                if (!state.answered) {
                    state.answered = true;
                    playSound('wrong');
                    disableOptions();
                    setTimeout(nextQuestion, 1500);
                }
            }
        }, 1000);
    }

    function selectAnswer(e) {
        if (state.answered) return;

        state.answered = true;
        clearInterval(state.timerInterval);
        disableOptions();

        const selectedIndex = $(e.target).data('index');
        const question = state.questions[state.currentQuestionIndex];
        const isCorrect = selectedIndex === question.correct;

        // Highlight answer
        $(e.target).addClass(isCorrect ? 'correct' : 'wrong');
        
        // Show correct answer if wrong
        if (!isCorrect) {
            $(`.option-btn[data-index="${question.correct}"]`).addClass('correct');
            playSound('wrong');
        } else {
            state.score++;
            $('#scoreDisplay').text(state.score);
            playSound('correct');
        }

        setTimeout(nextQuestion, 1500);
    }

    function disableOptions() {
        $('.option-btn').prop('disabled', true);
    }

    function nextQuestion() {
        state.currentQuestionIndex++;
        displayQuestion();
    }

    function endQuiz() {
        clearInterval(state.timerInterval);
        playSound('complete');
        showResults();
    }

    function showResults() {
        const percentage = Math.round((state.score / state.questions.length) * 100);
        let emoji = '🎉';
        let message = '';

        if (percentage === 100) {
            emoji = '🏆';
            message = "Perfect Score! You're an IT Master! 🏆";
        } else if (percentage >= 80) {
            emoji = '⭐';
            message = "Excellent! Outstanding performance! 🌟";
        } else if (percentage >= 60) {
            emoji = '👍';
            message = "Good job! Keep practicing! 👍";
        } else if (percentage >= 40) {
            emoji = '💪';
            message = "Not bad! Try again to improve! 💪";
        } else {
            emoji = '📚';
            message = "Keep learning! You'll do better next time! 📚";
        }

        $('#resultsEmoji').text(emoji);
        $('#playerNameDisplay').text(state.playerName);
        $('#difficultyBadge').html(`<span class="badge badge-${state.difficulty}">${state.difficulty.charAt(0).toUpperCase() + state.difficulty.slice(1)} Level</span>`);
        $('#finalScore').text(`${state.score}/${state.questions.length}`);
        $('#percentage').text(`${percentage}%`);
        $('#performanceMessage').text(message);

        // Save to leaderboard
        saveScore(state.playerName, state.score, state.questions.length, state.difficulty);

        showScreen('resultsScreen');
    }

    // ==================== LEADERBOARD ====================
    function saveScore(name, score, total, difficulty) {
        let leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
        leaderboard.push({
            name: name,
            score: score,
            total: total,
            difficulty: difficulty,
            date: new Date().toLocaleDateString()
        });
        leaderboard.sort((a, b) => b.score - a.score);
        localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
    }

    function loadLeaderboard() {
        const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
        return leaderboard;
    }

    function showLeaderboard() {
        playSound('click');
        displayLeaderboard('all');
        showScreen('leaderboardScreen');
    }

    function displayLeaderboard(filter) {
        let leaderboard = loadLeaderboard();
        
        if (filter !== 'all') {
            leaderboard = leaderboard.filter(entry => entry.difficulty === filter);
        }

        if (leaderboard.length === 0) {
            $('#leaderboardContent').html(`
                <div class="empty-state">
                    <p>🏆</p>
                    <p>No scores yet. Play a quiz to get started!</p>
                </div>
            `);
            return;
        }

        const tableHtml = `
            <table class="leaderboard-table">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Player</th>
                        <th>Score</th>
                        <th>Level</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${leaderboard.slice(0, 20).map((entry, index) => {
                        const percentage = Math.round((entry.score / entry.total) * 100);
                        const medals = ['🥇', '🥈', '🥉'];
                        const rank = index < 3 ? medals[index] : `#${index + 1}`;
                        return `
                            <tr>
                                <td>${rank}</td>
                                <td>${entry.name}</td>
                                <td class="score-cell">${entry.score}/${entry.total} (${percentage}%)</td>
                                <td class="difficulty-cell difficulty-${entry.difficulty}">${entry.difficulty}</td>
                                <td>${entry.date}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;

        $('#leaderboardContent').html(tableHtml);
    }

    function clearLeaderboard() {
        if (confirm('Are you sure you want to clear the leaderboard? This cannot be undone.')) {
            localStorage.removeItem('leaderboard');
            displayLeaderboard('all');
        }
    }

    function toggleTheme() {
        state.isDarkMode = !state.isDarkMode;
        localStorage.setItem('theme', state.isDarkMode ? 'dark' : 'light');
        setupTheme();
        playSound('click');
    }

    function toggleSound() {
        state.soundEnabled = !state.soundEnabled;
        const icon = state.soundEnabled ? '🔊' : '🔇';
        $('#soundToggle .sound-icon').text(icon);
        playSound('click');
    }

    // ==================== SOUND EFFECTS ====================
    function playSound(type) {
        if (!state.soundEnabled) return;

        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        switch (type) {
            case 'click':
                oscillator.frequency.value = 800;
                gain.gain.setValueAtTime(0.1, audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
            case 'correct':
                oscillator.frequency.value = 1200;
                gain.gain.setValueAtTime(0.15, audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
            case 'wrong':
                oscillator.frequency.value = 400;
                gain.gain.setValueAtTime(0.15, audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
            case 'complete':
                oscillator.frequency.value = 1000;
                gain.gain.setValueAtTime(0.1, audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
        }
    }
    init();
});
