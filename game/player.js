const player = {
    x: 60,
    y: GROUND_Y - 44,
    width: 34,
    height: 44,
    vy: 0,
    jumping: false
};

const characters = {
    dino: function(x, y, w, h) {
        ctx.fillStyle = '#535353';
        ctx.fillRect(x + 4, y, w - 4, h);
        ctx.fillRect(x + 10, y - 18, 24, 20);
        ctx.fillStyle = '#f7f7f7';
        ctx.fillRect(x + 26, y - 14, 4, 4);
        ctx.fillStyle = '#535353';
        ctx.fillRect(x, y + 14, 6, 10);
        ctx.fillRect(x + 6, y + h, 8, 10);
        ctx.fillRect(x + 20, y + h, 8, 10);
    },
    robot: function(x, y, w, h) {
        ctx.fillStyle = '#3498db';
        ctx.fillRect(x + 2, y, w - 2, h);
        ctx.fillRect(x + 6, y - 20, 22, 22);
        ctx.fillRect(x + 16, y - 28, 2, 10);
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(x + 10, y - 14, 5, 4);
        ctx.fillRect(x + 20, y - 14, 5, 4);
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(x + 6, y + h, 8, 10);
        ctx.fillRect(x + 20, y + h, 8, 10);
    },
    cat: function(x, y, w, h) {
        ctx.fillStyle = '#e67e22';
        ctx.fillRect(x + 2, y + 2, w - 2, h - 2);
        ctx.fillRect(x + 6, y - 18, 22, 22);
        ctx.beginPath();
        ctx.moveTo(x + 6, y - 18);
        ctx.lineTo(x + 10, y - 30);
        ctx.lineTo(x + 16, y - 18);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 18, y - 18);
        ctx.lineTo(x + 24, y - 30);
        ctx.lineTo(x + 28, y - 18);
        ctx.fill();
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(x + 10, y - 12, 4, 5);
        ctx.fillRect(x + 20, y - 12, 4, 5);
        ctx.fillStyle = '#e67e22';
        ctx.fillRect(x + 4, y + h, 7, 8);
        ctx.fillRect(x + 20, y + h, 7, 8);
    }
};

let currentCharacter = 'dino';