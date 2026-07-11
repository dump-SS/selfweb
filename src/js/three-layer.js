import { siteConfig } from "./config.js";

export function shouldUseReducedEffects() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 4;
  return reduceMotion || mobile || lowMemory || siteConfig.effects.forceCssFallback;
}

export function initHologramLayer(canvas) {
  if (shouldUseReducedEffects()) {
    document.body.classList.add("low-performance");
    return null;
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

  return {
    dispose() {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    }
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
