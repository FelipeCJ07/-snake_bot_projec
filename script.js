// ===== Snake Game =====
const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');

const GRID = 20; // 20x20 células
const CELL = canvas.width / GRID;

const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('highScore');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayText = document.getElementById('overlayText');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const speedRange = document.getElementById('speedRange');

const HS_KEY = 'snake:highscore';

let snake, dir, nextDir, food, score, highScore, running, paused, loopId;

highScore = Number(localStorage.getItem(HS_KEY)) || 0;
highScoreEl.textContent = highScore;

function reset() {
  snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  dir = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  score = 0;
  scoreEl.textContent = '0';
  placeFood();
}

function placeFood() {
  while (true) {
    const f = {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID),
    };
    if (!snake.some((s) => s.x === f.x && s.y === f.y)) {
      food = f;
      return;
    }
  }
}

function speedDelay() {
  // range 1..10 -> 200ms (lento) .. 60ms (rápido)
  const v = Number(speedRange.value);
  return 200 - (v - 1) * 15;
}

function tick() {
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  // colisão com parede ou corpo
  const hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
  const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y);
  if (hitWall || hitSelf) {
    gameOver();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreEl.textContent = score;
    if (score > highScore) {
      highScore = score;
      highScoreEl.textContent = highScore;
      localStorage.setItem(HS_KEY, String(highScore));
    }
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // comida
  ctx.fillStyle = '#ef4444';
  roundedCell(food.x, food.y);

  // cobra
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? '#22c55e' : '#16a34a';
    roundedCell(s.x, s.y);
  });
}

function roundedCell(gx, gy) {
  const x = gx * CELL;
  const y = gy * CELL;
  const r = 5;
  ctx.beginPath();
  ctx.roundRect(x + 1, y + 1, CELL - 2, CELL - 2, r);
  ctx.fill();
}

function loop() {
  if (!running || paused) return;
  tick();
  loopId = setTimeout(loop, speedDelay());
}

function start() {
  reset();
  running = true;
  paused = false;
  overlay.classList.add('hidden');
  pauseBtn.disabled = false;
  pauseBtn.textContent = 'Pausar';
  draw();
  clearTimeout(loopId);
  loop();
}

function togglePause() {
  if (!running) return;
  paused = !paused;
  pauseBtn.textContent = paused ? 'Continuar' : 'Pausar';
  if (!paused) loop();
}

function gameOver() {
  running = false;
  clearTimeout(loopId);
  pauseBtn.disabled = true;
  overlayTitle.textContent = 'Fim de jogo! 💀';
  overlayText.textContent = `Você fez ${score} pontos. Jogar de novo?`;
  startBtn.textContent = 'Jogar de novo';
  overlay.classList.remove('hidden');
}

// ===== Controles =====
const KEY_DIRS = {
  ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 }, s: { x: 0, y: 1 }, a: { x: -1, y: 0 }, d: { x: 1, y: 0 },
};

document.addEventListener('keydown', (e) => {
  if (e.key === ' ') {
    e.preventDefault();
    togglePause();
    return;
  }
  const nd = KEY_DIRS[e.key] || KEY_DIRS[e.key.toLowerCase?.()];
  if (!nd) return;
  e.preventDefault();
  // impede inverter 180°
  if (nd.x === -dir.x && nd.y === -dir.y) return;
  nextDir = nd;
});

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', togglePause);

// desenho inicial
reset();
draw();
