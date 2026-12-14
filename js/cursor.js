/**
 * Context-Aware Custom Cursor (Desktop Fine Pointer Only)
 * Automatically disabled on touch screens and under prefers-reduced-motion.
 */

import { prefersReducedMotion } from "./utils.js";

const CURSOR_LABELS = {
  inspect: "INSPECT ↗",
  run: "RUN ▸",
  drag: "FILTER",
};

export function initCursor() {
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (!finePointer || prefersReducedMotion()) return;

  const dot = document.createElement("div");
  dot.className = "desk-cursor-dot";
  dot.setAttribute("aria-hidden", "true");

  const ring = document.createElement("div");
  ring.className = "desk-cursor-ring";
  ring.setAttribute("aria-hidden", "true");

  document.body.append(dot, ring);
  document.documentElement.classList.add("custom-cursor-active");

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let rafRunning = false;

  function animateRing() {
    ringX += (targetX - ringX) * 0.22;
    ringY += (targetY - ringY) * 0.22;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    if (Math.abs(targetX - ringX) > 0.2 || Math.abs(targetY - ringY) > 0.2) {
      window.requestAnimationFrame(animateRing);
    } else {
      rafRunning = false;
    }
  }

  function setMode(mode) {
    ring.classList.remove("is-pointer", "is-pill");
    dot.classList.remove("is-hidden");

    if (mode in CURSOR_LABELS) {
      ring.classList.add("is-pill");
      ring.textContent = CURSOR_LABELS[mode];
      dot.classList.add("is-hidden");
    } else if (mode === "pointer") {
      ring.classList.add("is-pointer");
      ring.textContent = "";
    } else {
      ring.textContent = "";
    }
  }

  window.addEventListener(
    "mousemove",
    (event) => {
      targetX = event.clientX;
      targetY = event.clientY;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");

      if (!rafRunning) {
        rafRunning = true;
        window.requestAnimationFrame(animateRing);
      }

      const custom = event.target?.closest?.("[data-cursor]");
      if (custom && custom.dataset.cursor in CURSOR_LABELS) {
        setMode(custom.dataset.cursor);
        return;
      }

      const interactive = event.target?.closest?.(
        "a, button, input, textarea, select, [role='button']"
      );
      setMode(interactive ? "pointer" : "default");
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
  });

  // Reset context pill immediately on click (e.g. when opening case study overlay)
  document.addEventListener("click", () => {
    setMode("default");
  });
}
