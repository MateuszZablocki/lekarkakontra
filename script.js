const canvas = document.querySelector("#confetti");
const ctx = canvas.getContext("2d");
const toast = document.querySelector("#toast");
const triggers = [
  document.querySelector("#celebrateButton"),
  document.querySelector("#againButton"),
];

let particles = [];
let animationFrame;

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function celebrate(origin) {
  const colors = ["#e82f70", "#ffb4ca", "#741c43", "#1656d8", "#ffd95a", "#ffffff"];
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight * 0.45;

  particles.push(
    ...Array.from({ length: 190 }, (_, index) => {
      const angle = Math.random() * Math.PI * 2;
      const force = 5 + Math.random() * 13;
      return {
        x,
        y,
        vx: Math.cos(angle) * force,
        vy: Math.sin(angle) * force - 5,
        gravity: 0.2 + Math.random() * 0.12,
        drag: 0.985,
        color: colors[index % colors.length],
        size: 5 + Math.random() * 8,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.28,
        life: 90 + Math.random() * 55,
        shape: index % 5 === 0 ? "circle" : "rect",
      };
    }),
  );

  toast.classList.add("show");
  window.clearTimeout(toast.hideTimer);
  toast.hideTimer = window.setTimeout(() => toast.classList.remove("show"), 3000);

  if (!animationFrame) draw();
}

function draw() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {
    particle.vx *= particle.drag;
    particle.vy = particle.vy * particle.drag + particle.gravity;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.rotation += particle.rotationSpeed;
    particle.life -= 1;

    ctx.save();
    ctx.globalAlpha = Math.min(1, particle.life / 25);
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation);
    ctx.fillStyle = particle.color;

    if (particle.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-particle.size / 2, -particle.size / 4, particle.size, particle.size / 2);
    }
    ctx.restore();
  });

  particles = particles.filter(
    (particle) =>
      particle.life > 0 &&
      particle.y < window.innerHeight + 30 &&
      particle.x > -30 &&
      particle.x < window.innerWidth + 30,
  );

  if (particles.length) {
    animationFrame = requestAnimationFrame(draw);
  } else {
    animationFrame = null;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

triggers.forEach((button) => {
  button.addEventListener("click", () => {
    const rect = button.getBoundingClientRect();
    celebrate({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  });
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

window.setTimeout(() => celebrate(), 650);
