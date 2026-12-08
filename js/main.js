/**
 * Main Entry Point (ES Module)
 * Hydrates data-driven static templates from data.js and boots interactive modules.
 */

import { SITE } from "../data.js";
import { initCommandPalette } from "./command-palette.js";
import { initContact } from "./contact.js";
import { initCursor } from "./cursor.js";
import { initHeroCanvas } from "./hero-canvas.js";
import { initMarketFeed } from "./market.js";
import {
  initLagosClock,
  initMagneticButtons,
  initMobileNav,
  initReveals,
  initScrollProgressFallback,
} from "./motion.js";
import { initSimulator } from "./simulator.js";
import { initStackMatrix } from "./stack.js";
import { initTheme } from "./theme.js";
import { escapeHtml } from "./utils.js";
import { initWork } from "./work.js";
import { initWritingSection } from "./writing.js";

function hydrateStaticSections() {
  // Grounded Proof Bar
  const proofBar = document.getElementById("heroProofStrip");
  if (proofBar) {
    proofBar.innerHTML = SITE.proofBar
      .map(
        (item) => `
        <div class="proof-cell">
          <div class="proof-label">${escapeHtml(item.label)}</div>
          <div class="proof-value">${escapeHtml(item.value)}</div>
        </div>
      `
      )
      .join("");
  }

  // Ticker Marquee
  const marqueeTrack = document.getElementById("heroMarqueeTrack");
  if (marqueeTrack) {
    const doubled = [...SITE.tickerItems, ...SITE.tickerItems];
    marqueeTrack.innerHTML = doubled
      .map(
        (item) => `
        <span class="marquee-item">
          <span class="status-dot" aria-hidden="true"></span>
          <span>${escapeHtml(item)}</span>
        </span>
      `
      )
      .join("");
  }

  // About Career Phases
  const phasesEl = document.getElementById("aboutPhasesList");
  if (phasesEl) {
    phasesEl.innerHTML = SITE.aboutPhases
      .map(
        (item) => `
        <article class="phase-card reveal">
          <div class="phase-top">
            <span style="color:var(--accent);font-weight:700;letter-spacing:0.14em">${escapeHtml(item.phase)}</span>
            <span class="badge badge-neutral">${escapeHtml(item.tag)}</span>
          </div>
          <h3 class="phase-title">${escapeHtml(item.title)}</h3>
          <p class="phase-copy">${escapeHtml(item.summary)}</p>
          <div class="phase-edge">
            <span style="color:var(--accent);margin-right:0.45rem;font-weight:700">KEY EDGE //</span>
            <span>${escapeHtml(item.edge)}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Back to Top button
  document.getElementById("backToTopBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function scheduleChunk(tasks) {
  let index = 0;
  function runNext() {
    if (index >= tasks.length) return;
    tasks[index++]();
    if (index < tasks.length) {
      window.setTimeout(runNext, 0);
    }
  }
  runNext();
}

function boot() {
  // Above-the-fold immediate hydration
  initTheme();
  hydrateStaticSections();
  initLagosClock();
  initMobileNav();
  initMarketFeed();

  // Yield cleanly between below-the-fold sections to keep TBT near zero on mobile
  scheduleChunk([
    () => initHeroCanvas(),
    () => initSimulator(),
    () => initWork(),
    () => initStackMatrix(),
    () => initWritingSection(),
    () => initContact(),
    () => {
      initCommandPalette();
      initReveals();
      initMagneticButtons();
      initScrollProgressFallback();
      initCursor();
    },
  ]);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
