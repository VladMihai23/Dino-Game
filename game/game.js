let frame = 0;
let gameOver = false;
let score = 0;
let highscore = 0;

const difficulties = {
    easy:   { speed: 3, spawnRate: 120, speedUp: 0.0003 },
    normal: { speed: 5, spawnRate: 100, speedUp: 0.001 },
    hard:   { speed: 7, spawnRate: 70,  speedUp: 0.002 }
};
let currentDifficulty = 'normal';
let speed = difficulties[currentDifficulty].speed;
let currentTheme = 'day';

function getColors() {
    if (currentTheme === 'night') {
        return { bg: '#1a1a2e', fg: '#e0e0e0' };
    }
    if (currentTheme === 'sunset') {
        return { bg: '#2d1b3d', fg: '#f0a050' };
    }
    return { bg: '#f7f7f7', fg: '#535353' };
}

function draw() {
    const colors = getColors();
    canvas.style.background = colors.bg;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = colors.fg;
    ctx.font = '14px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('HI ' + String(highscore).padStart(5, '0') + '  ' + String(score).padStart(5, '0'), canvas.width - 20, 30);

    ctx.strokeStyle = colors.fg;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(canvas.width, GROUND_Y);
    ctx.stroke();

    characters[currentCharacter](player.x, player.y, player.width, player.height);

    drawObstacles(colors);

    if (gameOver) {
        ctx.fillStyle = colors.fg;
        ctx.font = '20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('GAME OVER', canvas.width / 2, 100);
        ctx.font = '14px monospace';
        ctx.fillText('Apasa SPACE pentru restart', canvas.width / 2, 130);
    }
}

function gameLoop() {
    player.vy += 0.6;
    player.y += player.vy;

    if (player.y >= GROUND_Y - player.height) {
        player.y = GROUND_Y - player.height;
        player.vy = 0;
        player.jumping = false;
    }

    frame++;
    score = Math.floor(frame / 6);
    speed += difficulties[currentDifficulty].speedUp;

    if (frame % difficulties[currentDifficulty].spawnRate === 0) {
        spawnObstacle();
    }

    updateObstacles();

    if (checkAllCollisions()) {
        gameOver = true;
        if (score > highscore) {
            highscore = score;
        }
        playSound('gameover');
    }

    if (gameOver) {
        draw();
        return;
    }

    draw();
    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', function(e) {
    if (e.code === 'Space') {
        e.preventDefault();

        if (gameOver) {
            gameOver = false;
            player.y = GROUND_Y - player.height;
            player.vy = 0;
            player.jumping = false;
            obstacles = [];
            frame = 0;
            score = 0;
            speed = difficulties[currentDifficulty].speed;
            gameLoop();
            return;
        }

        if (!player.jumping) {
            player.vy = -12;
            player.jumping = true;
            playSound('jump');
        }
    }
});

gameLoop();