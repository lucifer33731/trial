let spaceship = document.getElementById('spaceship');
let gameArea = document.getElementById('gameArea');
let scoreElement = document.getElementById('score');
let score = 0;
let gameOverScreen = document.getElementById('gameOver');
let finalScore = document.getElementById('finalScore');

let spaceshipPosition = { x: 375, y: 550 };
let bullets = [];
let targets = [];
let bulletSpeed = 5;
let targetSpeed = 1;

let gameOverFlag = false;

function updateSpaceshipPosition() {
    spaceship.style.left = `${spaceshipPosition.x}px`;
}

function createBullet() {
    if (gameOverFlag) return; // Stop shooting after game over
    
    let bullet = document.createElement('div');
    bullet.classList.add('bullet');
    bullet.style.left = `${spaceshipPosition.x + 22}px`; // center bullet on spaceship
    bullet.style.bottom = `${spaceshipPosition.y + 50}px`; // position bullet right above spaceship
    gameArea.appendChild(bullet);
    bullets.push(bullet);

    // Play shoot sound
    let shootSound = new Audio('shoot.mp3');
    shootSound.play();
}

function moveBullets() {
    bullets.forEach((bullet, index) => {
        let bulletBottom = parseInt(bullet.style.bottom);
        if (bulletBottom > gameArea.offsetHeight) {
            gameArea.removeChild(bullet);
            bullets.splice(index, 1);
        } else {
            bullet.style.bottom = `${bulletBottom + bulletSpeed}px`;
        }
    });
}

function createTarget() {
    let target = document.createElement('div');
    target.classList.add('target');
    let targetX = Math.random() * (gameArea.offsetWidth - 40);
    target.style.left = `${targetX}px`;
    target.style.top = `0px`;
    gameArea.appendChild(target);
    targets.push(target);
}

function moveTargets() {
    targets.forEach((target, index) => {
        let targetTop = parseInt(target.style.top);
        if (targetTop > gameArea.offsetHeight) {
            gameOver();
        } else {
            target.style.top = `${targetTop + targetSpeed}px`;
        }
    });
}

function detectCollisions() {
    bullets.forEach((bullet, bulletIndex) => {
        targets.forEach((target, targetIndex) => {
            let bulletRect = bullet.getBoundingClientRect();
            let targetRect = target.getBoundingClientRect();
            if (
                bulletRect.left < targetRect.right &&
                bulletRect.right > targetRect.left &&
                bulletRect.top < targetRect.bottom &&
                bulletRect.bottom > targetRect.top
            ) {
                // Collision detected
                gameArea.removeChild(bullet);
                gameArea.removeChild(target);
                bullets.splice(bulletIndex, 1);
                targets.splice(targetIndex, 1);
                score++;
                scoreElement.textContent = `Score: ${score}`;

                // Play hit sound
                let hitSound = new Audio('hit.mp3');
                hitSound.play();
            }
        });
    });
}

function gameLoop() {
    if (gameOverFlag) return;

    moveBullets();
    moveTargets();
    detectCollisions();
    if (Math.random() < 0.02) {
        createTarget();
    }
    requestAnimationFrame(gameLoop);
}

function gameOver() {
    gameOverFlag = true;
    finalScore.textContent = score;
    gameOverScreen.style.display = 'block';
}

function restartGame() {
    score = 0;
    scoreElement.textContent = `Score: ${score}`;
    gameOverFlag = false;
    gameOverScreen.style.display = 'none';

    // Clean up targets and bullets
    bullets.forEach(bullet => gameArea.removeChild(bullet));
    targets.forEach(target => gameArea.removeChild(target));

    bullets = [];
    targets = [];

    // Reset spaceship position
    spaceshipPosition.x = 375;
    spaceshipPosition.y = 550;
    updateSpaceshipPosition();

    gameLoop();
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && spaceshipPosition.x > 0) {
        spaceshipPosition.x -= 10;
        updateSpaceshipPosition();
    } else if (e.key === 'ArrowRight' && spaceshipPosition.x < gameArea.offsetWidth - 50) {
        spaceshipPosition.x += 10;
        updateSpaceshipPosition();
    } else if (e.key === ' ' || e.key === 'ArrowUp') {
        createBullet();
    }
});

// Start the game loop
gameLoop();
