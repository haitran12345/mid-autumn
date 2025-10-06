// Utilities
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// Typewriter text (Vietnamese diacritics supported)
const LINES = [
  "Chị gái thân yêu ơi,",
  "Chúc chị Trung Thu thật ấm áp và rực rỡ!",
  "Mong chị luôn mạnh khỏe, bình an,",
  "nụ cười rạng rỡ như trăng rằm,",
  "mọi ước muốn đều thành hiện thực.",
  "",
  "Cảm ơn chị vì luôn yêu thương và che chở em.",
  "Trăng sáng lòng càng sáng,",
  "đèn lồng bay là lời chúc gửi đến chị!"
];

function typeWriter(lines, target, speed = 36, linePause = 500) {
  let lineIdx = 0;
  let charIdx = 0;
  target.textContent = '';

  function tick() {
    if (lineIdx >= lines.length) return;
    const line = lines[lineIdx];
    if (charIdx <= line.length) {
      target.textContent = lines.slice(0, lineIdx).join('\n') + (lineIdx ? '\n' : '') + line.slice(0, charIdx);
      charIdx++;
      setTimeout(tick, speed);
    } else {
      lineIdx++;
      charIdx = 0;
      setTimeout(tick, linePause);
    }
  }
  tick();
}

// Stars generation
function spawnStars() {
  const container = $('#stars');
  const count = 140;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.left = Math.random() * 100 + 'vw';
    s.style.top = Math.random() * 100 + 'vh';
    s.style.animationDelay = (Math.random() * 2.0) + 's';
    s.style.opacity = String(0.5 + Math.random() * 0.5);
    frag.appendChild(s);
  }
  container.appendChild(frag);
}

// Lanterns
function spawnLantern(xPercent) {
  const track = $('#lantern-track');
  const lantern = document.createElement('div');
  lantern.className = 'lantern';
  lantern.style.left = (xPercent ?? Math.random() * 92 + 4) + 'vw';
  lantern.style.animationDuration = (14 + Math.random() * 10) + 's';
  lantern.style.animationDelay = (Math.random() * 1.6) + 's';
  lantern.style.filter = `hue-rotate(${Math.floor(Math.random() * 30) - 15}deg)`;
  const glow = document.createElement('div');
  glow.className = 'glow';
  lantern.appendChild(glow);
  track.appendChild(lantern);
  setTimeout(() => lantern.remove(), 20000);
}

function burstLanterns(n = 8) {
  for (let i = 0; i < n; i++) {
    setTimeout(() => spawnLantern(), i * 220);
  }
}

// Confetti (simple)
const confettiCanvas = $('#confetti');
const ctx = confettiCanvas.getContext('2d');
let confettiPieces = [];

function resizeCanvas() {
  confettiCanvas.width = innerWidth;
  confettiCanvas.height = innerHeight;
}
addEventListener('resize', resizeCanvas);
resizeCanvas();

function makeConfettiBurst(x, y) {
  for (let i = 0; i < 140; i++) {
    confettiPieces.push({
      x, y,
      r: Math.random() * 2 + 1,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 3 + 1.5,
      life: 120 + Math.random() * 40,
      color: `hsl(${Math.random() * 360}, 90%, 60%)`
    });
  }
}

function tickConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  for (let i = confettiPieces.length - 1; i >= 0; i--) {
    const p = confettiPieces[i];
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed + 0.06; // gravity
    p.life -= 1;
    if (p.life <= 0) confettiPieces.splice(i, 1);
  }
  confettiPieces.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(tickConfetti);
}
tickConfetti();

// Interactions
window.addEventListener('load', () => {
  spawnStars();
  typeWriter(LINES, $('#typewriter'));
  burstLanterns(6);
});

$('#btnLantern').addEventListener('click', (e) => {
  burstLanterns(10);
});

$('#btnWish').addEventListener('click', (e) => {
  const rect = $('#card').getBoundingClientRect();
  makeConfettiBurst(rect.left + rect.width / 2, rect.top + 30);
});

$('#btnFeast').addEventListener('click', () => {
  // playful effect: many lanterns + confetti
  burstLanterns(14);
  makeConfettiBurst(innerWidth * 0.7, innerHeight * 0.2);
  makeConfettiBurst(innerWidth * 0.3, innerHeight * 0.25);
});

// Click on sky to release a lantern at cursor x
document.addEventListener('click', (ev) => {
  const isButton = ev.target.closest('.btn');
  if (isButton) return;
  const xPercent = (ev.clientX / innerWidth) * 100;
  spawnLantern(xPercent);
});


