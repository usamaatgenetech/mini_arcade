let score = 0;
let level = 1;
let fallSpeed = 5; 
let isPlaying = false;
let gameInterval;

const basket = document.getElementById('basket');
const container = document.getElementById('game-container');
const bgMusic = document.getElementById('bg-music');
const pointSound = document.getElementById('point-sound');
const overSound = document.getElementById('over-sound');

const foodEmojis = ['🍎', '🍕', '🍔', '🍦', '🍓', '🍩', '🍉'];
const bombEmoji = '💣';

function initiateGame() {
    const name = document.getElementById('player-name').value.trim() || "Guest";
    localStorage.setItem('emojiPlayer', name);
    document.getElementById('player-display').innerText = "Player: " + name;
    document.getElementById('start-screen').style.display = 'none';
    
    // Play Background Music
    bgMusic.play();
    bgMusic.volume = 0.3;
    
    startGame();
}

function startGame() {
    score = 0;
    level = 1;
    fallSpeed = 5; 
    isPlaying = true;

    // Load High Score on UI 
    let savedHighScore = localStorage.getItem('emojiHighScore') || 0;
    if(document.getElementById('high-score')) {
        document.getElementById('high-score').innerText = savedHighScore;
    }

    document.getElementById('score').innerText = score;
    gameInterval = setInterval(createItem, 1000);
}

function createItem() {
    if (!isPlaying) return;

    const item = document.createElement('div');
    item.className = 'emoji';
    
    const isBomb = Math.random() < 0.2; 
    item.innerText = isBomb ? bombEmoji : foodEmojis[Math.floor(Math.random() * foodEmojis.length)];
    
    item.style.left = Math.random() * (container.offsetWidth - 40) + 'px';
    item.style.top = '-50px';
    container.appendChild(item);

    let fallInterval = setInterval(() => {
        if (!isPlaying) {
            clearInterval(fallInterval);
            item.remove();
            return;
        }

        let top = parseInt(item.style.top);
        item.style.top = (top + fallSpeed) + 'px';

        const itemRect = item.getBoundingClientRect();
        const basketRect = basket.getBoundingClientRect();

        // Collision Detection
        if (
            itemRect.bottom >= basketRect.top &&
            itemRect.right >= basketRect.left &&
            itemRect.left <= basketRect.right
        ) {
            if (isBomb) {
                clearInterval(fallInterval);
                item.remove();
                endGame("You caught a bomb! 💣");
            } else {
                score += 10;
                document.getElementById('score').innerText = score;
                
                pointSound.currentTime = 0;
                pointSound.play();

                if (score % 100 === 0) levelUp();
                clearInterval(fallInterval);
                item.remove();
            }
        }

        // Out of Bounds Logic
        if (top > container.offsetHeight) {
            clearInterval(fallInterval);
            item.remove();

            if (!isBomb) {
                endGame("You missed the food! 🍎");
            }
        }
    }, 20);
}

function levelUp() {
    level++;
    fallSpeed += 1;
}

function endGame(reason) {
    isPlaying = false;
    clearInterval(gameInterval);
    
    bgMusic.pause();
    bgMusic.currentTime = 0;
    overSound.play();

    const playerName = localStorage.getItem('emojiPlayer') || "Guest";
    
    // 1. Leaderboard Update Logic
    let leaderboard = JSON.parse(localStorage.getItem('emojiLeaderboard')) || [];

    leaderboard.push({ name: playerName, score: score });
    
    leaderboard.sort((a, b) => b.score - a.score);
    
    leaderboard = leaderboard.slice(0, 5);
    
    // Save back to localStorage
    localStorage.setItem('emojiLeaderboard', JSON.stringify(leaderboard));

    // 2. High Score Logic 
    let highScore = localStorage.getItem('emojiHighScore') || 0;
    if (score > highScore) {
        localStorage.setItem('emojiHighScore', score);
        highScore = score;
    }

    // 3. UI Update
    document.getElementById('game-over').style.display = 'flex';
    document.getElementById('final-stats').innerHTML = 
        `<strong style="color:#ff7979">${reason}</strong><br>` +
        `Score: ${score} | Best: ${highScore}`;

    const tbody = document.getElementById('leaderboard-body');
    tbody.innerHTML = ""; 
    
    leaderboard.forEach((entry, index) => {
        const row = `<tr>
            <td>#${index + 1}</td>
            <td>${entry.name}</td>
            <td>${entry.score}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}
function resetGame() {
    location.reload();
}

// Controls - Corrected moveBasket function
const moveBasket = (e) => {
    if (!isPlaying) return;
    let clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let containerRect = container.getBoundingClientRect();
    let relativeX = clientX - containerRect.left;
    
    // Keep basket inside container
    if (relativeX > 30 && relativeX < container.offsetWidth - 30) {
        basket.style.left = relativeX + 'px';
    }
};

container.addEventListener('mousemove', moveBasket);
container.addEventListener('touchmove', moveBasket, { passive: false });