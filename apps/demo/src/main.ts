import LearningPowerUp from "./vendor/learning-powerup-sdk.js";

const canvas = document.querySelector<HTMLCanvasElement>("#game")!;
const ctx = canvas.getContext("2d")!;
const scoreEl = document.querySelector("#score")!;
const kitEl = document.querySelector("#kit")!;
const powerEl = document.querySelector("#power")!;
const statusEl = document.querySelector("#status")!;

const POWER_LABELS: Record<string, string> = {
  spark: "Star spark",
  shield: "Comet shield",
  rocket: "Warp rocket",
  "star-burst": "Galaxy burst",
  "mega-boost": "Supernova",
};

const keys = new Set<string>();
const player = { x: 80, y: 270, r: 18, speed: 4.2 };
let stars: { x: number; y: number; r: number }[] = [];
let sparks: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
let score = 0;
let collected = 0;
let asking = false;
let shieldUntil = 0;
let boostUntil = 0;
let magnetUntil = 0;
let running = false;

function spawnStar(): void {
  stars.push({
    x: 80 + Math.random() * 800,
    y: 50 + Math.random() * 440,
    r: 12,
  });
}

function resetStars(): void {
  stars = [];
  for (let i = 0; i < 5; i += 1) spawnStar();
}

async function maybeAsk(): Promise<void> {
  if (asking || collected === 0 || collected % 4 !== 0) return;
  asking = true;
  statusEl.textContent = "Power-up time! Solve the question.";
  const result = await LearningPowerUp.ask();
  if (result.correct) {
    score += result.bonus;
    scoreEl.textContent = String(score);
    if (result.powerUp === "shield") shieldUntil = performance.now() + 5000;
    if (result.powerUp === "rocket" || result.powerUp === "mega-boost") boostUntil = performance.now() + 5000;
    if (result.powerUp === "star-burst" || result.powerUp === "mega-boost") magnetUntil = performance.now() + 5000;
    powerEl.textContent = result.powerUp ? POWER_LABELS[result.powerUp] ?? result.powerUp : "Star spark";
    statusEl.textContent = "Nice! Power-up granted.";
  } else {
    statusEl.textContent = "No bonus this time — keep collecting!";
    powerEl.textContent = "none";
  }
  kitEl.textContent = String(LearningPowerUp.getScore().points);
  asking = false;
}

function drawShip(): void {
  const boosting = performance.now() < boostUntil;
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.fillStyle = performance.now() < shieldUntil ? "#7af0ff" : "#ffe14a";
  ctx.beginPath();
  ctx.moveTo(22, 0);
  ctx.lineTo(-16, 14);
  ctx.lineTo(-10, 0);
  ctx.lineTo(-16, -14);
  ctx.closePath();
  ctx.fill();
  if (boosting) {
    ctx.fillStyle = "#ff4f9a";
    ctx.fillRect(-28, -5, 12, 10);
  }
  ctx.restore();
}

function loop(): void {
  const now = performance.now();
  const speed = player.speed * (now < boostUntil ? 1.8 : 1);
  if (keys.has("ArrowRight") || keys.has("d")) player.x += speed;
  if (keys.has("ArrowLeft") || keys.has("a")) player.x -= speed;
  if (keys.has("ArrowUp") || keys.has("w")) player.y -= speed;
  if (keys.has("ArrowDown") || keys.has("s")) player.y += speed;
  player.x = Math.max(24, Math.min(canvas.width - 24, player.x));
  player.y = Math.max(24, Math.min(canvas.height - 24, player.y));

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#0b1738";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 40; i += 1) {
    ctx.fillStyle = i % 3 === 0 ? "#ffe14a" : "#9ad7ff";
    ctx.fillRect((i * 97) % canvas.width, (i * 53) % canvas.height, 2, 2);
  }

  for (const star of stars) {
    if (now < magnetUntil) {
      star.x += (player.x - star.x) * 0.04;
      star.y += (player.y - star.y) * 0.04;
    }
    ctx.fillStyle = "#ffef8a";
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
    const dx = star.x - player.x;
    const dy = star.y - player.y;
    if (!asking && Math.hypot(dx, dy) < star.r + player.r) {
      star.x = -999;
      score += 10;
      collected += 1;
      scoreEl.textContent = String(score);
      spawnStar();
      void maybeAsk();
    }
  }
  stars = stars.filter((star) => star.x > -100);

  for (const spark of sparks) {
    spark.x += spark.vx;
    spark.y += spark.vy;
    spark.life -= 1;
    ctx.fillStyle = "#ff4f9a";
    ctx.fillRect(spark.x, spark.y, 4, 4);
  }
  sparks = sparks.filter((spark) => spark.life > 0);

  drawShip();
  if (running) requestAnimationFrame(loop);
}

function bindInput(): void {
  window.addEventListener("keydown", (event) => keys.add(event.key));
  window.addEventListener("keyup", (event) => keys.delete(event.key));
  const point = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    player.x = ((event.clientX - rect.left) / rect.width) * canvas.width;
    player.y = ((event.clientY - rect.top) / rect.height) * canvas.height;
  };
  canvas.addEventListener("pointerdown", point);
  canvas.addEventListener("pointermove", (event) => {
    if (event.buttons) point(event);
  });
}

async function start(): Promise<void> {
  bindInput();
  resetStars();
  await LearningPowerUp.init({
    theme: "space",
    playerName: "Star Pilot",
    showPickerOnInit: true,
    tokens: {
      accent: "#7af0ff",
      goText: "#1b1140",
      badgeBackground: "#ffe14a",
      badgeText: "#1b1140",
      radius: "22px",
      overlay: "rgba(6, 12, 36, 0.72)",
    },
    strings: {
      badge: "Star Dash Maths",
      pickerTitle: "Choose your flight level",
      questionTitle: "Star question!",
      play: "Launch!",
    },
    powerUps: {
      spark: { name: "Star spark", icon: "⭐" },
      shield: { name: "Comet shield", icon: "☄️" },
      rocket: { name: "Warp rocket", icon: "🚀" },
      "star-burst": { name: "Galaxy burst", icon: "🌌" },
      "mega-boost": { name: "Supernova", icon: "💥" },
    },
  });
  LearningPowerUp.onCorrect(() => {
    for (let i = 0; i < 18; i += 1) {
      sparks.push({
        x: player.x,
        y: player.y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        life: 24,
      });
    }
  });
  statusEl.textContent = "Collect stars! Every 4 stars asks a question.";
  running = true;
  loop();
}

void start();
