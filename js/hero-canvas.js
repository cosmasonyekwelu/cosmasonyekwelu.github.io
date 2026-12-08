/**
 * Interactive 2D Canvas Signal & Liquidity Depth Visualizer
 * Zero forced reflows: caches geometry via ResizeObserver and theme tokens via
 * desk:themechange, pauses offscreen, and renders statically under reduced motion.
 */

import { prefersReducedMotion } from "./utils.js";

export function initHeroCanvas() {
  const canvas = document.getElementById("heroSignalCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let tick = 0;
  let pointerX = 0.5;
  let isVisible = true;
  let lastFrame = 0;
  let rafId = 0;

  let colors = {
    accent: "#00e58b",
    hairline: "#232833",
    amber: "#f5a623",
  };

  function syncThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    colors = {
      accent: styles.getPropertyValue("--accent").trim() || "#00e58b",
      hairline: styles.getPropertyValue("--border-hairline").trim() || "#232833",
      amber: styles.getPropertyValue("--amber").trim() || "#f5a623",
    };
  }

  function syncSize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1 : 2);
    if (width > 0 && height > 0) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
  }

  function draw() {
    if (width <= 0 || height <= 0) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Reference grid lines
    ctx.strokeStyle = colors.hairline;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      const y = (height / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Order-depth bars
    const bars = 24;
    const barW = width / bars;
    for (let i = 0; i < bars; i++) {
      const norm = i / bars;
      const wave =
        Math.sin(norm * 6.5 + tick * 0.04 + pointerX * 2.2) * 0.5 + 0.5;
      const barH = 10 + wave * (height * 0.34);
      ctx.fillStyle = i % 7 === 0 ? `${colors.amber}22` : `${colors.accent}1a`;
      ctx.fillRect(i * barW + 2, height - barH, Math.max(2, barW - 4), barH);
    }

    // Primary execution wave
    const points = 48;
    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const progress = i / points;
      const x = progress * width;
      const wave =
        Math.sin(progress * 7.2 + tick * 0.055) * 14 +
        Math.cos(progress * 15 - tick * 0.03 + pointerX * 3) * 5.5;
      const y = Math.max(
        14,
        Math.min(height - 14, (0.58 - progress * 0.24) * height + wave)
      );
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dashed benchmark line
    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const progress = i / points;
      const x = progress * width;
      const y =
        (0.68 - progress * 0.14) * height +
        Math.sin(progress * 5 + tick * 0.028 + 1.4) * 9;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `${colors.amber}99`;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Active terminal marker
    const endY = Math.max(
      14,
      Math.min(
        height - 14,
        (0.58 - 0.24) * height +
          Math.sin(7.2 + tick * 0.055) * 14 +
          Math.cos(15 - tick * 0.03 + pointerX * 3) * 5.5
      )
    );
    ctx.beginPath();
    ctx.arc(width - 6, endY, 4, 0, Math.PI * 2);
    ctx.fillStyle = colors.accent;
    ctx.fill();

    ctx.restore();
  }

  function loop(now) {
    if (!isVisible) return;
    const frameInterval = window.innerWidth < 640 ? 60 : 42;
    if (now - lastFrame >= frameInterval) {
      lastFrame = now;
      tick += 1;
      draw();
    }
    rafId = window.requestAnimationFrame(loop);
  }

  canvas.addEventListener(
    "mousemove",
    (event) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / Math.max(1, rect.width);
    },
    { passive: true }
  );

  syncThemeColors();
  syncSize();
  draw();

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      syncSize();
      draw();
    });
    ro.observe(canvas);
  }

  window.addEventListener("desk:themechange", () => {
    syncThemeColors();
    draw();
  });

  if (!prefersReducedMotion()) {
    window.setTimeout(() => {
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible) {
              window.cancelAnimationFrame(rafId);
              rafId = window.requestAnimationFrame(loop);
            }
          },
          { threshold: 0.05 }
        );
        io.observe(canvas);
      }
      rafId = window.requestAnimationFrame(loop);
    }, 900);
  }
}
