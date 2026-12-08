/**
 * Writing & Building in Public (#writing)
 * 1. Loads ./posts.json (synced automatically by GitHub Actions from Substack RSS),
 *    falling back cleanly to FALLBACK_POSTS in data.js if unavailable.
 * 2. Renders the live countdown & interactive 30-product grid for
 *    "100 Days of Building with AI" (opening sprint starting January 1, 2027).
 */

import { CHALLENGE, FALLBACK_POSTS, NEWSLETTER } from "../data.js";
import { escapeHtml } from "./utils.js";

function renderPosts(posts, isLive) {
  const listEl = document.getElementById("substackPostsList");
  const statusEl = document.getElementById("substackFeedBadge");
  if (!listEl) return;

  if (statusEl) {
    statusEl.className = `badge ${isLive ? "badge-live" : "badge-neutral"}`;
    statusEl.textContent = isLive ? "LIVE RSS SYNCED" : "DISPATCH PREVIEW";
  }

  listEl.innerHTML = posts
    .slice(0, 3)
    .map(
      (post) => `
      <a href="${escapeHtml(post.url)}" target="_blank" rel="noopener noreferrer" class="post-item">
        <div class="post-meta">
          <span style="color:var(--accent);font-weight:700">${escapeHtml(post.tag || "Engineering")}</span>
          <span>${escapeHtml(post.date || "Recent")}</span>
        </div>
        <h3 class="post-title">${escapeHtml(post.title)} ↗</h3>
        <p class="post-excerpt">${escapeHtml(post.excerpt)}</p>
      </a>
    `
    )
    .join("");
}

async function initSubstackFeed() {
  // Paint fallback immediately for zero layout shift, then hydrate with posts.json
  renderPosts(FALLBACK_POSTS, false);

  try {
    const response = await fetch(NEWSLETTER.feedJsonPath, { cache: "no-cache" });
    if (!response.ok) return;
    const data = await response.json();
    if (Array.isArray(data?.posts) && data.posts.length > 0) {
      renderPosts(data.posts, data.source === "live-rss");
    }
  } catch {
    // Keep clean fallback posts (e.g. when opened directly via file://)
  }
}

function initChallengeTracker() {
  const daysEl = document.getElementById("cdDays");
  const hrsEl = document.getElementById("cdHours");
  const minsEl = document.getElementById("cdMins");
  const secsEl = document.getElementById("cdSecs");
  const streakLabelEl = document.getElementById("streakProgressLabel");
  const streakBarEl = document.getElementById("streakProgressFill");
  const sprintCountEl = document.getElementById("sprintShippedCount");
  const gridEl = document.getElementById("sprintGrid");
  const inspectDayEl = document.getElementById("sprintInspectDay");
  const inspectTitleEl = document.getElementById("sprintInspectTitle");
  const inspectStatusEl = document.getElementById("sprintInspectStatus");

  if (!gridEl) return;

  const targetTs = new Date(CHALLENGE.launchIso).getTime();

  function updateCountdown() {
    const diff = targetTs - Date.now();
    const d = diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
    const h = diff > 0 ? Math.floor((diff / (1000 * 60 * 60)) % 24) : 0;
    const m = diff > 0 ? Math.floor((diff / (1000 * 60)) % 60) : 0;
    const s = diff > 0 ? Math.floor((diff / 1000) % 60) : 0;

    if (daysEl) daysEl.textContent = String(d).padStart(2, "0");
    if (hrsEl) hrsEl.textContent = String(h).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(m).padStart(2, "0");
    if (secsEl) secsEl.textContent = String(s).padStart(2, "0");
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const shippedCount = CHALLENGE.sprintSlots.filter(
    (s) => s.status === "shipped"
  ).length;
  const pct = Math.round((CHALLENGE.completedDays / CHALLENGE.totalDays) * 100);

  if (streakLabelEl) {
    streakLabelEl.textContent = `${CHALLENGE.completedDays} / ${CHALLENGE.totalDays} DAYS (${pct}%)`;
  }
  if (streakBarEl) {
    streakBarEl.style.width = `${Math.max(3, pct)}%`;
  }
  if (sprintCountEl) {
    sprintCountEl.textContent = `${shippedCount} / ${CHALLENGE.sprintTarget} SHIPPED`;
  }

  let selectedDay = CHALLENGE.sprintSlots[0].day;

  function renderSlotInspector(slot) {
    if (inspectDayEl) {
      inspectDayEl.textContent = `DAY ${String(slot.day).padStart(2, "0")}`;
    }
    if (inspectTitleEl) {
      if (slot.url) {
        inspectTitleEl.innerHTML = `<a href="${escapeHtml(slot.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:var(--ink-primary)">${escapeHtml(slot.title)} ↗</a>`;
      } else {
        inspectTitleEl.textContent = slot.title;
      }
    }
    if (inspectStatusEl) {
      inspectStatusEl.textContent = slot.status.toUpperCase();
    }
  }

  function renderGrid() {
    gridEl.innerHTML = CHALLENGE.sprintSlots
      .map((slot) => {
        const stateClass =
          slot.status === "shipped"
            ? "is-shipped"
            : slot.status === "building"
              ? "is-building"
              : slot.day === selectedDay
                ? "is-selected"
                : "";
        return `
          <button
            type="button"
            class="sprint-cell ${stateClass}"
            data-sprint-day="${slot.day}"
            aria-label="Day ${slot.day}: ${escapeHtml(slot.title)}"
          >
            ${String(slot.day).padStart(2, "0")}
          </button>
        `;
      })
      .join("");
  }

  renderGrid();
  renderSlotInspector(CHALLENGE.sprintSlots[0]);

  const handleSelect = (event) => {
    const btn = event.target.closest("[data-sprint-day]");
    if (!btn) return;
    const day = Number(btn.dataset.sprintDay);
    const slot = CHALLENGE.sprintSlots.find((s) => s.day === day);
    if (!slot) return;
    selectedDay = day;
    renderSlotInspector(slot);
    gridEl.querySelectorAll("[data-sprint-day]").forEach((cell) => {
      cell.classList.toggle(
        "is-selected",
        Number(cell.dataset.sprintDay) === day &&
          !cell.classList.contains("is-shipped") &&
          !cell.classList.contains("is-building")
      );
    });
  };

  gridEl.addEventListener("click", handleSelect);
  gridEl.addEventListener("mouseover", handleSelect);
}

export function initWritingSection() {
  void initSubstackFeed();
  initChallengeTracker();
}
