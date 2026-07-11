const siteConfig = {
  colors: {
    paperBg: "#efe1c2",
    charcoal: "#191714",
    neon: "#49f6d3",
    accent: "#b84d35"
  },
  theme: {
    defaultMode: "system",
    storageKey: "selfweb-theme"
  },
  intro: {
    durationMs: 2200
  },
  particles: {
    intensity: 1,
    maxCount: 150
  },
  effects: {
    forceCssFallback: false
  }
};

const archiveEntries = [
  {
    id: "strata-00",
    title: "Hypothesis: Self-learning can be compressed into a public demo.",
    timestamp: "2026-06-XX 36H / Jilin University",
    code: `const hackathon = {
  role: "solo developer",
  chain: ["low-code", "webhook", "state-sync"],
  output: "interactive prototype",
  award: "$188 Token"
};

ship(hackathon).under("36h");`
  },
  {
    id: "strata-01",
    title: "Hypothesis: Emotion can be treated as an interface variable.",
    timestamp: "2026-06-XX / Vibe Coding",
    code: `:root {
  --mood-hue: calc(var(--signal) * 1deg);
  --motion-tempo: var(--feedback-loop);
}

audio.react(signal);
view.render("emotion-visualization");`
  },
  {
    id: "strata-02",
    title: "Hypothesis: A local brand can become a spatial system.",
    timestamp: "2025 SUMMER / Liaoning",
    code: `brand.system({
  scope: 27,
  surfaces: ["logo", "menu", "poster", "signage"],
  channels: ["storefront", "packaging", "social"],
  launchOrders: "120+"
});`
  },
  {
    id: "strata-03",
    title: "Hypothesis: Educator is a learning machine, not a slide deck.",
    timestamp: "2026 PORTFOLIO / Product Prototype",
    code: `prototype("智习Educator")
  .map("learning-flow")
  .test("interaction")
  .archive("design rationale");`
  },
  {
    id: "strata-04",
    title: "Hypothesis: Responsive layout is an argument about attention.",
    timestamp: "2025-2026 / Frontend Practice",
    code: `layout.practice({
  tools: ["Flexbox", "Grid", "localStorage"],
  animation: "GSAP basics",
  target: "multi-device clarity"
});`
  },
  {
    id: "strata-05",
    title: "Hypothesis: INTJ is a method for controlled fracture.",
    timestamp: "2026-07-11 / Identity Dossier",
    code: `const jason = {
  name: "宋熙闻",
  alias: "dumpSS",
  status: "high-school student",
  method: "project-driven self-learning"
};`
  }
];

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
initParticleCanvas();
initHologramLayer(document.querySelector("#hologram-layer"));
renderArchive({
  grid: document.querySelector("#archive-grid"),
  onBurst: emitParticles
});

window.addEventListener("resize", initParticleCanvas);
themeToggle?.addEventListener("click", toggleTheme);

function initializeTheme() {
  const stored = localStorage.getItem(siteConfig.theme.storageKey);
  const theme =
    stored ||
    (siteConfig.theme.defaultMode === "system" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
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

function shouldUseReducedEffects() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 4;
  return reduceMotion || mobile || lowMemory || siteConfig.effects.forceCssFallback;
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

function initParticleCanvas() {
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

function initHologramLayer(canvas) {
  if (shouldUseReducedEffects()) {
    document.body.classList.add("low-performance");
    return;
  }

  const context = canvas.getContext("2d");
  const stars = Array.from({ length: 44 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.8 + Math.random() * 2.4,
    drift: 0.15 + Math.random() * 0.45
  }));

  let frameId = 0;
  let width = 0;
  let height = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function animate(timestamp) {
    frameId = requestAnimationFrame(animate);
    context.clearRect(0, 0, width, height);
    drawPerspectiveGrid(context, width, height, timestamp);
    drawStarField(context, width, height, stars, timestamp);
  }

  resize();
  animate(0);
  window.addEventListener("resize", resize);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("resize", resize);
  };
}

function drawPerspectiveGrid(context, width, height, timestamp) {
  const horizon = height * 0.34;
  const vanishingX = width * 0.52;
  const pulse = 0.82 + Math.sin(timestamp * 0.0012) * 0.08;

  context.save();
  context.globalAlpha = 0.28 * pulse;
  context.strokeStyle = siteConfig.colors.neon;
  context.lineWidth = 1;

  for (let x = -width * 0.1; x <= width * 1.1; x += width / 14) {
    context.beginPath();
    context.moveTo(x, height);
    context.lineTo(vanishingX, horizon);
    context.stroke();
  }

  for (let i = 0; i < 11; i += 1) {
    const t = i / 10;
    const y = horizon + Math.pow(t, 1.8) * (height - horizon);
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  context.restore();
}

function drawStarField(context, width, height, stars, timestamp) {
  context.save();
  context.globalCompositeOperation = "screen";

  for (const star of stars) {
    const x = star.x * width;
    const y = ((star.y + timestamp * 0.00002 * star.drift) % 1) * height * 0.72;
    const alpha = 0.28 + Math.sin(timestamp * 0.001 * (1 + star.drift) + star.x * 7) * 0.14;

    context.fillStyle = `rgba(73, 246, 211, ${Math.max(alpha, 0.12)})`;
    context.shadowBlur = 14;
    context.shadowColor = siteConfig.colors.neon;
    context.beginPath();
    context.arc(x, y, star.size, 0, Math.PI * 2);
    context.fill();
  }

  context.restore();
}

function renderArchive({ grid, onBurst }) {
  const fragment = document.createDocumentFragment();

  archiveEntries.forEach((entry, index) => {
    const card = document.createElement("article");
    card.className = "archive-card ui-control";
    card.tabIndex = 0;
    card.dataset.archiveId = entry.id;
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");
    card.setAttribute("aria-label", `${entry.title}，按 Enter 或 Space 打开切口`);

    card.innerHTML = `
      <div class="card-digital" aria-hidden="true">
        <pre class="digital-code"><code>${escapeHtml(entry.code)}</code></pre>
      </div>
      <div class="card-paper">
        <div class="draft-thumb" aria-hidden="true">${makeSketch(index)}</div>
        <div>
          <h3 class="card-title">${escapeHtml(entry.title)}</h3>
        </div>
        <time class="timestamp">${entry.timestamp}</time>
      </div>
      <span class="cut-glow" aria-hidden="true"></span>
    `;

    const trigger = (event) => openCut(card, event, onBurst);
    card.addEventListener("mouseenter", trigger);
    card.addEventListener("pointerdown", trigger);
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openCut(card, event, onBurst);
    });

    card.addEventListener("mouseleave", () => {
      if (window.matchMedia("(hover: hover)").matches) closeCut(card);
    });

    fragment.append(card);
  });

  grid.append(fragment);
}

function openCut(card, event, onBurst) {
  const rect = card.getBoundingClientRect();
  const hasPointer = "clientX" in event && event.clientX > 0;
  const x = hasPointer ? event.clientX - rect.left : rect.width * 0.54;
  const y = hasPointer ? event.clientY - rect.top : rect.height * 0.42;

  card.style.setProperty("--cut-x", `${x}px`);
  card.style.setProperty("--cut-y", `${y}px`);
  card.classList.add("is-open");
  card.setAttribute("aria-expanded", "true");

  const canUseCanvasParticles = !document.body.classList.contains("low-performance");
  if (canUseCanvasParticles) {
    onBurst({
      x: rect.left + x,
      y: rect.top + y,
      strength: siteConfig.particles.intensity
    });
  } else {
    card.classList.remove("css-particles");
    requestAnimationFrame(() => card.classList.add("css-particles"));
  }
}

function closeCut(card) {
  card.classList.remove("is-open");
  card.setAttribute("aria-expanded", "false");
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

function makeSketch(index) {
  const seed = index + 1;
  const slope = 24 + seed * 7;
  return `
    <svg viewBox="0 0 260 160" role="img" aria-label="抽象草稿缩略图">
      <path d="M18 ${108 - seed * 3} C58 ${40 + seed * 6}, 96 ${126 - seed}, 142 ${58 + seed * 5} S215 ${70 + seed}, 238 ${34 + seed * 4}" fill="none" stroke="rgba(25,23,20,.62)" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 126 L${92 + slope} 30 L218 124" fill="none" stroke="rgba(184,77,53,.55)" stroke-width="2" stroke-dasharray="8 7"/>
      <circle cx="${58 + seed * 19}" cy="${38 + seed * 13}" r="${12 + seed}" fill="none" stroke="rgba(25,23,20,.36)" stroke-width="2"/>
      <path d="M36 136 H224" stroke="rgba(25,23,20,.25)" stroke-width="2"/>
      <path d="M62 136 V92 M116 136 V78 M172 136 V102 M210 136 V66" stroke="rgba(25,23,20,.22)" stroke-width="2"/>
    </svg>
  `;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
