import { siteConfig } from "./config.js";
import { renderArchive } from "./archive.js";
import { initHologramLayer, shouldUseReducedEffects } from "./three-layer.js";

const particleCanvas = document.querySelector("#particle-layer");
const particleContext = particleCanvas.getContext("2d");
const themeToggle = document.querySelector("#theme-toggle");
const particles = [];
let particleFrame = 0;

const themeIcons = {
  // Moon means the current page can enter night mode.
  night: `
    <svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.7 6.7 0 0 0 9.8 9.8Z" />
    </svg>
  `,
  // Sun means the current page can return to day mode.
  day: `
    <svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  `
};

initializeTheme();
applyThemeConfig();
startIntro();
initCanvas();
initHologramLayer(document.querySelector("#hologram-layer"));

renderArchive({
  grid: document.querySelector("#archive-grid"),
  onBurst: emitParticles
});

window.addEventListener("resize", initCanvas);
themeToggle?.addEventListener("click", toggleTheme);

function initializeTheme() {
  const stored = localStorage.getItem(siteConfig.theme.storageKey);
  const theme =
    stored ||
    (siteConfig.theme.defaultMode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "night"
      : "day");

  document.body.dataset.theme = theme;
  syncThemeControl(theme);
}

function applyThemeConfig() {
  const root = document.documentElement;
  root.style.setProperty("--paper-bg", siteConfig.colors.paperBg);
  root.style.setProperty("--charcoal", siteConfig.colors.charcoal);
  root.style.setProperty("--neon", siteConfig.colors.neon);
  root.style.setProperty("--accent", siteConfig.colors.accent);

  if (shouldUseReducedEffects()) {
    document.body.classList.add("low-performance");
  }
}

function startIntro() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.classList.add("intro-complete");
    return;
  }

  document.body.classList.add("intro-active");
  window.setTimeout(() => {
    document.body.classList.remove("intro-active");
    document.body.classList.add("intro-complete");
  }, siteConfig.intro.durationMs);
}

function initCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  particleCanvas.width = Math.floor(window.innerWidth * ratio);
  particleCanvas.height = Math.floor(window.innerHeight * ratio);
  particleCanvas.style.width = `${window.innerWidth}px`;
  particleCanvas.style.height = `${window.innerHeight}px`;
  particleContext.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function toggleTheme() {
  const next = document.body.dataset.theme === "night" ? "day" : "night";
  document.body.dataset.theme = next;
  localStorage.setItem(siteConfig.theme.storageKey, next);
  syncThemeControl(next);
}

function syncThemeControl(theme) {
  if (!themeToggle) return;
  const isNight = theme === "night";
  themeToggle.innerHTML = isNight ? themeIcons.day : themeIcons.night;
  themeToggle.setAttribute("aria-label", isNight ? "切换到白天模式" : "切换到黑夜模式");
  themeToggle.setAttribute("aria-pressed", String(isNight));
}

function emitParticles({ x, y, strength = 1 }) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targetCount = Math.min(
    Math.round(34 * strength),
    siteConfig.particles.maxCount - particles.length
  );

  for (let i = 0; i < targetCount; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.2 + Math.random() * 5.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 620 + Math.random() * 260,
      age: 0,
      size: 1.4 + Math.random() * 2.8,
      color: Math.random() > 0.22 ? siteConfig.colors.neon : siteConfig.colors.accent
    });
  }

  if (!particleFrame) {
    particleFrame = requestAnimationFrame(drawParticles);
  }
}

function drawParticles(timestamp) {
  const previousTimestamp = drawParticles.previousTimestamp || timestamp;
  const delta = Math.min(timestamp - previousTimestamp, 32);
  drawParticles.previousTimestamp = timestamp;

  particleContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particleContext.globalCompositeOperation = "lighter";

  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const particle = particles[i];
    particle.age += delta;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vx *= 0.965;
    particle.vy = particle.vy * 0.965 + 0.035;

    const progress = particle.age / particle.life;
    if (progress >= 1) {
      particles.splice(i, 1);
      continue;
    }

    particleContext.globalAlpha = 1 - progress;
    particleContext.fillStyle = particle.color;
    particleContext.shadowBlur = 16;
    particleContext.shadowColor = particle.color;
    particleContext.beginPath();
    particleContext.arc(
      particle.x,
      particle.y,
      particle.size * (1 - progress * 0.5),
      0,
      Math.PI * 2
    );
    particleContext.fill();
  }

  particleContext.globalAlpha = 1;
  particleContext.shadowBlur = 0;
  particleContext.globalCompositeOperation = "source-over";

  if (particles.length > 0) {
    particleFrame = requestAnimationFrame(drawParticles);
  } else {
    particleFrame = 0;
    drawParticles.previousTimestamp = 0;
    particleContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}
