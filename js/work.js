/**
 * Selected Work: Institutional Order-Book Ledger + Live Hover Preview Plate
 * + Full-Screen Hash-Linked Case Study Overlay (#zura-crm, etc.)
 * Uses History API hash routing, View Transitions API (with CSS fallback),
 * Escape close, and full accessible Tab focus trapping.
 */

import { PROJECTS } from "../data.js";
import { getMarketState, subscribeMarket } from "./market.js";
import { renderVisualPlate } from "./plates.js";
import { escapeHtml, handleFocusTrap, prefersReducedMotion } from "./utils.js";

let openCaseStudyFn = null;

export function openCaseStudyBySlug(slug) {
  openCaseStudyFn?.(slug);
}

export function initWork() {
  const ledgerBody = document.getElementById("workLedgerBody");
  const previewCard = document.getElementById("workPreviewCard");
  const overlay = document.getElementById("caseOverlay");
  const overlayContent = document.getElementById("caseOverlayContent");
  const overlayIndex = document.getElementById("caseOverlayIndex");
  const overlayBadge = document.getElementById("caseOverlayBadge");
  const closeOverlayBtn = document.getElementById("caseOverlayClose");

  if (!ledgerBody || !overlay || !overlayContent) return;

  let activeSlug = PROJECTS[0].slug;
  let openSlug = null;
  let previousFocusEl = null;

  function findProject(slug) {
    return PROJECTS.find((p) => p.slug === slug);
  }

  function runWithTransition(callback) {
    if (
      typeof document.startViewTransition === "function" &&
      !prefersReducedMotion()
    ) {
      document.startViewTransition(() => callback());
    } else {
      callback();
    }
  }

  function renderPreview(project) {
    if (!previewCard) return;
    previewCard.innerHTML = `
      <div class="preview-meta-row">
        <span>PREVIEW PLATE // ${escapeHtml(project.index)}</span>
        <span>${escapeHtml(project.year)}</span>
      </div>
      ${renderVisualPlate(project.visualVariant, getMarketState())}
      <div style="margin-top:1rem">
        <p class="mono" style="font-size:0.66rem;letter-spacing:0.13em;text-transform:uppercase;color:var(--accent)">
          ${escapeHtml(project.role)}
        </p>
        <h3 class="preview-title">${escapeHtml(project.title)}</h3>
        <p class="preview-summary">${escapeHtml(project.summary)}</p>
      </div>
      <div class="preview-actions">
        <button type="button" class="btn btn-primary btn-sm" data-open-case="${escapeHtml(project.slug)}">
          Inspect Case Study →
        </button>
        ${
          project.liveUrl
            ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Live App ↗</a>`
            : ""
        }
      </div>
    `;
  }

  function renderLedger() {
    const market = getMarketState();
    ledgerBody.innerHTML = PROJECTS.map((project) => {
      const isSelected = project.slug === activeSlug;
      const badgeClass = project.isPlaceholder ? "badge-slot" : "badge-live";
      const dotClass = project.isPlaceholder ? "status-dot is-amber" : "status-dot";
      const badgeLabel = project.isPlaceholder ? "SLOT READY" : "LIVE";

      return `
        <article class="ledger-row ${isSelected ? "is-active" : ""}" data-project-row="${escapeHtml(project.slug)}">
          <button
            type="button"
            class="ledger-trigger"
            data-open-case="${escapeHtml(project.slug)}"
            data-cursor="inspect"
          >
            <div class="ledger-row-grid">
              <span class="mono" style="font-size:0.75rem;color:var(--ink-muted)">${escapeHtml(project.index)}</span>
              <div>
                <h3 class="ledger-project-title">${escapeHtml(project.title)}</h3>
                <p class="ledger-project-tag">${escapeHtml(project.tagline)}</p>
              </div>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-secondary)">${escapeHtml(project.domain)}</span>
              <div>
                <span class="badge ${badgeClass}">
                  <span class="${dotClass}" aria-hidden="true"></span>${badgeLabel}
                </span>
              </div>
              <span class="mono" aria-hidden="true" style="text-align:right;color:var(--ink-muted)">↗</span>
            </div>
            <div class="ledger-stack-row">
              ${project.primaryStack
                .map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`)
                .join("")}
            </div>
          </button>

          <div class="ledger-mobile-plate">
            ${renderVisualPlate(project.visualVariant, market)}
            <div class="ledger-mobile-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-case="${escapeHtml(project.slug)}">
                Read Case Study →
              </button>
              ${
                project.liveUrl
                  ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Live Demo ↗</a>`
                  : ""
              }
            </div>
          </div>
        </article>
      `;
    }).join("");

    renderPreview(findProject(activeSlug) || PROJECTS[0]);
  }

  function renderOverlayContent(project) {
    const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    if (overlayIndex) overlayIndex.textContent = `CASE // ${project.index}`;
    if (overlayBadge) {
      overlayBadge.className = `badge ${project.isPlaceholder ? "badge-slot" : "badge-live"}`;
      overlayBadge.innerHTML = `<span class="${project.isPlaceholder ? "status-dot is-amber" : "status-dot"}" aria-hidden="true"></span>${
        project.isPlaceholder ? "OPEN AI SLOT" : "LIVE PRODUCTION"
      }`;
    }

    overlayContent.innerHTML = `
      <header>
        <p class="mono" style="font-size:0.72rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--accent)">
          ${escapeHtml(project.domain)} · ${escapeHtml(project.year)} · ${escapeHtml(project.role)}
        </p>
        <h2 id="caseOverlayTitle" class="case-title">${escapeHtml(project.title)}</h2>
        <p class="case-summary">${escapeHtml(project.summary)}</p>

        <div class="case-actions">
          ${
            project.liveUrl
              ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Live Application ↗</a>`
              : `<span class="badge badge-slot" style="padding:0.65rem 0.9rem">Edit data.js to attach your live demo URL</span>`
          }
          ${
            project.repoUrl
              ? `<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Source Code ↗</a>`
              : ""
          }
          <button type="button" class="btn btn-secondary" data-case-contact>Discuss a Similar Build</button>
        </div>
      </header>

      <div class="case-plate-wrap">
        ${renderVisualPlate(project.visualVariant, getMarketState())}
        <div class="case-highlights">
          ${project.caseStudy.highlights
            .map(
              (item) => `
            <div class="case-highlight-cell">
              <div class="mono" style="font-size:0.62rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--ink-muted)">${escapeHtml(item.label)}</div>
              <div class="mono" style="margin-top:0.25rem;font-size:0.78rem;font-weight:700;color:var(--ink-primary)">${escapeHtml(item.value)}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="case-chapters">
        <section class="case-chapter">
          <p class="section-code">01 // THE PROBLEM</p>
          <p style="margin-top:0.75rem;color:var(--ink-secondary);font-size:1.02rem">${escapeHtml(project.caseStudy.problem)}</p>
        </section>

        <section class="case-chapter">
          <p class="section-code">02 // WHAT I BUILT</p>
          <ul class="case-chapter-list">
            ${project.caseStudy.whatIBuilt
              .map(
                (pt) => `
              <li>
                <span class="case-chapter-bullet" aria-hidden="true">✓</span>
                <span>${escapeHtml(pt)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>

        <section class="case-chapter">
          <p class="section-code">03 // STACK & ARCHITECTURE</p>
          <div style="margin-top:0.85rem;display:flex;flex-wrap:wrap;gap:0.45rem">
            ${project.fullStack
              .map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`)
              .join("")}
          </div>
          <ul class="case-chapter-list" style="margin-top:1.1rem;padding-top:1rem;border-top:1px solid var(--border-hairline)">
            ${project.caseStudy.architectureNotes
              .map(
                (note, i) => `
              <li>
                <span class="case-chapter-bullet">0${i + 1}.</span>
                <span>${escapeHtml(note)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>

        <section class="case-chapter is-outcome">
          <p class="section-code">04 // OUTCOME</p>
          <p style="margin-top:0.75rem;color:var(--ink-primary);font-size:1.05rem">${escapeHtml(project.caseStudy.outcome)}</p>
        </section>
      </div>

      <nav class="case-pagination" aria-label="Case study pagination">
        <button type="button" class="case-page-btn" data-open-case="${escapeHtml(prev.slug)}">
          <div class="mono" style="font-size:0.66rem;color:var(--ink-muted)">← PREVIOUS CASE STUDY</div>
          <div class="display" style="margin-top:0.35rem;font-size:1.05rem;font-weight:700">${escapeHtml(prev.index)} // ${escapeHtml(prev.title)}</div>
        </button>
        <button type="button" class="case-page-btn is-next" data-open-case="${escapeHtml(next.slug)}">
          <div class="mono" style="font-size:0.66rem;color:var(--ink-muted)">NEXT CASE STUDY →</div>
          <div class="display" style="margin-top:0.35rem;font-size:1.05rem;font-weight:700">${escapeHtml(next.index)} // ${escapeHtml(next.title)}</div>
        </button>
      </nav>
    `;
  }

  function openCase(slug, pushHash = true) {
    const project = findProject(slug);
    if (!project) return;

    if (!openSlug) {
      previousFocusEl = document.activeElement;
    }
    openSlug = slug;
    activeSlug = slug;

    runWithTransition(() => {
      renderOverlayContent(project);
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      overlay.scrollTop = 0;
      document.body.style.overflow = "hidden";
    });

    if (pushHash && window.location.hash !== `#${slug}`) {
      window.history.pushState({ caseSlug: slug }, "", `#${slug}`);
    }

    window.setTimeout(() => closeOverlayBtn?.focus(), 40);
  }

  function closeCase(updateHistory = true) {
    if (!openSlug) return;
    openSlug = null;

    runWithTransition(() => {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    });

    if (updateHistory && findProject(window.location.hash.replace(/^#/, ""))) {
      window.history.pushState({}, "", "#work");
    }

    if (previousFocusEl && typeof previousFocusEl.focus === "function") {
      previousFocusEl.focus();
      previousFocusEl = null;
    }
  }

  openCaseStudyFn = (slug) => openCase(slug, true);

  function setActiveRow(slug) {
    if (slug === activeSlug) return;
    const project = findProject(slug);
    if (!project) return;
    activeSlug = slug;

    ledgerBody.querySelectorAll("[data-project-row]").forEach((row) => {
      row.classList.toggle("is-active", row.dataset.projectRow === slug);
    });
    renderPreview(project);
  }

  renderLedger();

  // Hover & focus updates live right-hand Preview Plate
  ledgerBody.addEventListener("mouseover", (event) => {
    const row = event.target.closest("[data-project-row]");
    if (row) setActiveRow(row.dataset.projectRow);
  });

  ledgerBody.addEventListener("focusin", (event) => {
    const row = event.target.closest("[data-project-row]");
    if (row) setActiveRow(row.dataset.projectRow);
  });

  // Delegated click handler for opening any case study
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-case]");
    if (trigger) {
      event.preventDefault();
      openCase(trigger.dataset.openCase, true);
      return;
    }
    if (event.target.closest("[data-case-contact]")) {
      closeCase(false);
      window.history.pushState({}, "", "#contact");
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  closeOverlayBtn?.addEventListener("click", () => closeCase(true));

  // Keyboard Escape + Tab focus trap inside overlay
  document.addEventListener("keydown", (event) => {
    if (!openSlug) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeCase(true);
    } else {
      handleFocusTrap(overlay, event);
    }
  });

  // Sync URL hash on direct load or Back/Forward browser navigation
  function syncFromHash() {
    const hashSlug = window.location.hash.replace(/^#/, "");
    if (findProject(hashSlug)) {
      if (openSlug !== hashSlug) openCase(hashSlug, false);
    } else if (openSlug) {
      closeCase(false);
    }
  }

  window.addEventListener("hashchange", syncFromHash);
  window.addEventListener("popstate", syncFromHash);
  syncFromHash();

  // Keep live BTC notional text in plates refreshed cleanly
  subscribeMarket((state) => {
    if (!state.price) return;
    const text = `≈ $${new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(state.price * 0.425)} USDT (live spot)`;
    document
      .querySelectorAll("[data-live-btc-notional]")
      .forEach((el) => {
        el.textContent = text;
      });
  });
}
