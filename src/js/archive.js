import { siteConfig } from "./config.js";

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

export function renderArchive({ grid, onBurst }) {
  const fragment = document.createDocumentFragment();

  archiveEntries.forEach((entry, index) => {
    const card = document.createElement("article");
    card.className = "archive-card ui-control";
    card.tabIndex = 0;
    card.dataset.archiveId = entry.id;
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");
    card.setAttribute("aria-label", `${entry.title}，按 Enter 或 Space 打开切口`);

    // Each card contains a calm paper layer over a digital layer. The reveal is
    // a clipped aperture, expressing the site's "digital dualism" premise.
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
    onBurst?.({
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
