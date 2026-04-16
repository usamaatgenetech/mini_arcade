

(function($) {
    'use strict';

  
    const GAME_CONFIG = {
        wordList: [
            { word: 'JAVASCRIPT', hint: 'Programming language for web development', difficulty: 1 },
            { word: 'DEVELOPER', hint: 'Person who writes code', difficulty: 1 },
            { word: 'COMPUTER', hint: 'Electronic computing device', difficulty: 1 },
            { word: 'KEYBOARD', hint: 'Input device with keys', difficulty: 1 },
            { word: 'MONITOR', hint: 'Display screen for computer', difficulty: 1 },
            { word: 'ALGORITHM', hint: 'Step-by-step procedure for solving a problem', difficulty: 2 },
            { word: 'DATABASE', hint: 'Organized collection of data', difficulty: 2 },
            { word: 'FUNCTION', hint: 'Reusable block of code', difficulty: 2 },
            { word: 'VARIABLE', hint: 'Container for storing data values', difficulty: 2 },
            { word: 'INTERFACE', hint: 'Point of interaction between user and system', difficulty: 2 },
            { word: 'FRAMEWORK', hint: 'Reusable set of libraries and tools', difficulty: 3 },
            { word: 'ENCRYPTION', hint: 'Process of encoding information', difficulty: 3 },
            { word: 'AUTHENTICATION', hint: 'Verification of user identity', difficulty: 3 },
            { word: 'RESPONSIVE', hint: 'Design that adapts to screen size', difficulty: 3 },
            { word: 'OPTIMIZATION', hint: 'Process of making something more efficient', difficulty: 3 },
            { word: 'PYTHON', hint: 'Popular snake-themed programming language', difficulty: 1 },
            { word: 'JQUERY', hint: 'JavaScript library for DOM manipulation', difficulty: 2 },
            { word: 'BOOTSTRAP', hint: 'CSS framework for responsive design', difficulty: 2 },
            { word: 'ANGULAR', hint: 'JavaScript framework by Google', difficulty: 2 },
            { word: 'NODEJS', hint: 'JavaScript runtime environment', difficulty: 2 }
        ],
        baseScore: 100,
        difficultyMultiplier: {
            1: 1,
            2: 1.5,
            3: 2
        }
    };

    const gameState = {
        currentWord: null,
        score: 0,
        level: 1,
        streak: 0,
        totalAttempts: 0,
        correctGuesses: 0,
        isPaused: false,
        usedWords: [],
        hints: {
            used: 0,
            max: 3
        }
    };

    const $elements = {
        container: $('.game-container'),
        scoreDisplay: $('#score'),
        levelDisplay: $('#level'),
        streakDisplay: $('#streak'),
        hintText: $('#hint'),
        scrambledWord: $('#scrambledWord'),
        answerInput: $('#answerInput'),
        submitBtn: $('#submitBtn'),
        hintBtn: $('#hintBtn'),
        skipBtn: $('#skipBtn'),
        pauseBtn: $('#pauseBtn'),
        quitBtn: $('#quitBtn'),
        feedback: $('#feedback'),
        gameOverDialog: $('#gameOverDialog'),
        restartBtn: $('#restartBtn'),
        closeGameBtn: $('#closeGameBtn'),
        finalScore: $('#finalScore'),
        wordsGuessed: $('#wordsGuessed'),
        accuracy: $('#accuracy')
    };

   
    function initGame() {
        gameState.currentWord = getRandomWord();
        gameState.hints.used = 0;
        displayScrambledWord();
        displayHint();
        $elements.answerInput.val('').focus();
        clearFeedback();
        updateUI();
    }

  
    function getRandomWord() {
        let availableWords = GAME_CONFIG.wordList.filter(
            w => !gameState.usedWords.includes(w.word)
        );

        if (availableWords.length === 0) {
            gameState.usedWords = [];
            availableWords = GAME_CONFIG.wordList;
        }

        const randomWord = availableWords[Math.floor(Math.random() * availableWords.length)];
        gameState.usedWords.push(randomWord.word);
        return randomWord;
    }

    
    function scrambleWord(word) {
        const letters = word.split('');
        for (let i = letters.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [letters[i], letters[j]] = [letters[j], letters[i]];
        }
        return letters.join('');
    }

   
    function displayScrambledWord() {
        const scrambled = scrambleWord(gameState.currentWord.word);
        $elements.scrambledWord.empty();

        scrambled.split('').forEach((letter, index) => {
            const $tile = $('<div>')
                .addClass('letter-tile')
                .text(letter)
                .data('letter', letter)
                .data('index', index)
                .on('click', function() {
                    if (!gameState.isPaused) {
                        $elements.answerInput.val($elements.answerInput.val() + letter);
                        $elements.answerInput.focus();
                        $(this).fadeOut(200, function() {
                            $(this).remove();
                        });
                    }
                });

            $elements.scrambledWord.append($tile);
        });
    }


    function displayHint() {
        $elements.hintText.text(gameState.currentWord.hint);
    }

    
    function submitAnswer() {
        const userAnswer = $elements.answerInput.val().trim().toUpperCase();

        if (!userAnswer) {
            showFeedback('Please enter an answer', 'error');
            return;
        }

        gameState.totalAttempts++;

        if (userAnswer === gameState.currentWord.word) {
            handleCorrectAnswer();
        } else {
            handleIncorrectAnswer();
        }
    }

    
    function handleCorrectAnswer() {
        gameState.correctGuesses++;
        gameState.streak++;

   
        const difficultyMultiplier = GAME_CONFIG.difficultyMultiplier[gameState.currentWord.difficulty];
        const streakBonus = gameState.streak * 10;
        const basePoints = Math.round(GAME_CONFIG.baseScore * difficultyMultiplier) + streakBonus;

        gameState.score += basePoints;


        showFeedback(`✓ Correct! +${basePoints} points`, 'success');

        $elements.container.addClass('bounce');
        setTimeout(() => {
            $elements.container.removeClass('bounce');
        }, 600);

      
        if (gameState.correctGuesses % 5 === 0) {
            gameState.level++;
        }

        updateUI();

        setTimeout(() => {
            initGame();
        }, 1500);
    }

   
    function handleIncorrectAnswer() {
        gameState.streak = 0;
        showFeedback('✗ Incorrect! Try again', 'error');

        $elements.container.addClass('shake');
        setTimeout(() => {
            $elements.container.removeClass('shake');
        }, 400);

        $elements.answerInput.val('').focus();
        updateUI();
    }

    function skipWord() {
        if (gameState.streak > 0) {
            gameState.streak = 0;
        }
        showFeedback(`The word was: ${gameState.currentWord.word}`, 'info');
        updateUI();

        setTimeout(() => {
            initGame();
        }, 1500);
    }

 
    function showHint() {
        if (gameState.hints.used >= gameState.hints.max) {
            showFeedback('No more hints available for this word!', 'error');
            return;
        }

        const word = gameState.currentWord.word;
        const hintLength = Math.ceil(word.length / 2);
        const revealedLetters = word.substring(0, hintLength);
        const hiddenLetters = '_'.repeat(word.length - hintLength);
        const hintDisplay = revealedLetters + hiddenLetters;

        gameState.hints.used++;
        showFeedback(`Hint: ${hintDisplay} (${gameState.hints.max - gameState.hints.used} hints left)`, 'info');
    }

    
    function togglePause() {
        gameState.isPaused = !gameState.isPaused;

        if (gameState.isPaused) {
            $elements.pauseBtn.text('Resume').addClass('btn-primary').removeClass('btn-secondary');
            $elements.answerInput.prop('disabled', true);
            $elements.submitBtn.prop('disabled', true);
            showFeedback('Game Paused', 'info');
        } else {
            $elements.pauseBtn.text('Pause').addClass('btn-secondary').removeClass('btn-primary');
            $elements.answerInput.prop('disabled', false);
            $elements.submitBtn.prop('disabled', false);
            clearFeedback();
            $elements.answerInput.focus();
        }
    }

   
    function quitGame() {
        showGameOverDialog();
    }


    function showGameOverDialog() {
        const accuracy = gameState.totalAttempts > 0
            ? Math.round((gameState.correctGuesses / gameState.totalAttempts) * 100)
            : 0;

        $elements.finalScore.text(gameState.score);
        $elements.wordsGuessed.text(gameState.correctGuesses);
        $elements.accuracy.text(accuracy + '%');

        $elements.gameOverDialog.fadeIn(300);
    }

    function hideGameOverDialog() {
        $elements.gameOverDialog.fadeOut(300);
    }

    
    function restartGame() {
        gameState.score = 0;
        gameState.level = 1;
        gameState.streak = 0;
        gameState.totalAttempts = 0;
        gameState.correctGuesses = 0;
        gameState.usedWords = [];
        gameState.isPaused = false;

        hideGameOverDialog();
        $elements.pauseBtn.text('Pause').addClass('btn-secondary').removeClass('btn-primary');
        $elements.answerInput.prop('disabled', false);
        $elements.submitBtn.prop('disabled', false);

        initGame();
    }

  
    function updateUI() {
        $elements.scoreDisplay.text(gameState.score);
        $elements.levelDisplay.text(gameState.level);
        $elements.streakDisplay.text(gameState.streak);
    }

  
    function showFeedback(message, type) {
        $elements.feedback
            .removeClass('success error info')
            .addClass(type)
            .text(message)
            .fadeIn(200);
    }

  
    function clearFeedback() {
        $elements.feedback.fadeOut(200, function() {
            $(this).text('').removeClass('success error info');
        });
    }

   
    function setupEventListeners() {
    
        $elements.submitBtn.on('click', submitAnswer);

        
        $elements.answerInput.on('keypress', function(e) {
            if (e.which === 13) { 
                submitAnswer();
            }
        });

      
        $elements.hintBtn.on('click', showHint);

   
        $elements.skipBtn.on('click', skipWord);

      
        $elements.pauseBtn.on('click', togglePause);

      
        $elements.quitBtn.on('click', quitGame);

        $elements.restartBtn.on('click', restartGame);
        $elements.closeGameBtn.on('click', hideGameOverDialog);


        $elements.gameOverDialog.on('click', function(e) {
            if ($(e.target).is($elements.gameOverDialog)) {
                hideGameOverDialog();
            }
        });

      
        $(document).on('submit', 'form', function(e) {
            e.preventDefault();
        });
    }

     
    function setupJQueryUI() {
        
        $elements.gameOverDialog.find('.dialog-content').draggable({
            containment: 'window',
            cursor: 'move'
        });
    }

   
    $(document).ready(function() {
        setupEventListeners();
        setupJQueryUI();
        initGame();
    });

})(jQuery);
