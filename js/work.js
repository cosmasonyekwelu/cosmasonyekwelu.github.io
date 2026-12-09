/**
 * Selected Work: Institutional Order-Book Ledger + Category Filters + Top-6 Expandable Control
 * + Live Hover Preview Plate (real WebP screenshots + architectural plates)
 * + Full-Screen Hash-Linked Case Study Overlay (#intellihr, #worknest, #bambifound, #betahouse, etc.)
 * Uses History API hash routing, View Transitions API (with CSS fallback),
 * Escape close, and full accessible Tab focus trapping.
 */

import { PROJECT_FILTERS, PROJECTS } from "../data.js";
import { getMarketState, subscribeMarket } from "./market.js";
import { renderVisualPlate } from "./plates.js";
import {
  escapeHtml,
  handleFocusTrap,
  prefersReducedMotion,
  setBackgroundInert,
} from "./utils.js";

const INITIAL_VISIBLE_COUNT = 6;

let openCaseStudyFn = null;

export function openCaseStudyBySlug(slug) {
  openCaseStudyFn?.(slug);
}

function isFillPlaceholder(value) {
  return typeof value === "string" && value.includes("[FILL");
}

function renderValueOrFill(value, fallbackLabel = "Details coming soon") {
  if (!isFillPlaceholder(value)) {
    return escapeHtml(value);
  }
  return `<span class="fill-note" title="Placeholder awaiting project details">${escapeHtml(fallbackLabel)}</span>`;
}

function renderProjectVisual(project, marketState) {
  if (project.thumbnail) {
    return `
      <figure class="project-thumb-wrap">
        <img
          src="${escapeHtml(project.thumbnail)}"
          alt="${escapeHtml(project.thumbnailAlt || `${project.title} preview`)}"
          width="${project.thumbnailWidth || 1280}"
          height="${project.thumbnailHeight || 800}"
          loading="lazy"
          decoding="async"
          class="project-thumb-img"
        >
      </figure>
    `;
  }
  return renderVisualPlate(project.visualVariant, marketState);
}

function renderBadges(project) {
  const badges = [];
  if (project.featured) {
    badges.push(`<span class="badge badge-featured">★ FEATURED</span>`);
  }
  if (project.isTeamProject) {
    badges.push(`<span class="badge badge-team">TEAM PROJECT</span>`);
  }
  if (!project.featured && !project.isTeamProject) {
    badges.push(
      `<span class="badge badge-live"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(project.status)}</span>`
    );
  }
  return badges.join("");
}

function renderStackChips(stack) {
  return stack
    .map((tech) =>
      isFillPlaceholder(tech)
        ? `<span class="chip is-fill">Stack details coming soon</span>`
        : `<span class="chip">${escapeHtml(tech)}</span>`
    )
    .join("");
}

export function initWork() {
  const filterBar = document.getElementById("workCategoryFilters");
  const ledgerBody = document.getElementById("workLedgerBody");
  const expandBar = document.getElementById("workExpandBar");
  const previewCard = document.getElementById("workPreviewCard");
  const overlay = document.getElementById("caseOverlay");
  const overlayContent = document.getElementById("caseOverlayContent");
  const overlayIndex = document.getElementById("caseOverlayIndex");
  const overlayBadge = document.getElementById("caseOverlayBadge");
  const closeOverlayBtn = document.getElementById("caseOverlayClose");

  if (!ledgerBody || !overlay || !overlayContent) return;

  let selectedFilter = "ALL";
  let showAll = false;
  let activeSlug = PROJECTS[0].slug;
  let openSlug = null;
  let previousFocusEl = null;

  function findProject(slug) {
    return PROJECTS.find((p) => p.slug === slug);
  }

  function getFilteredProjects() {
    if (selectedFilter === "ALL") return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        Array.isArray(p.categoryTags) && p.categoryTags.includes(selectedFilter)
    );
  }

  function runWithTransition(callback) {
    if (
      typeof document.startViewTransition === "function" &&
      !prefersReducedMotion()
    ) {
      return document.startViewTransition(() => callback());
    }
    callback();
    return null;
  }

  function renderFilterBar() {
    if (!filterBar) return;
    filterBar.innerHTML = PROJECT_FILTERS.map((cat) => {
      const count =
        cat === "ALL"
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.categoryTags?.includes(cat)).length;
      const label = cat === "ALL" ? `All (${count})` : `${cat} (${count})`;
      return `
        <button
          type="button"
          class="filter-btn ${selectedFilter === cat ? "is-active" : ""}"
          data-work-filter="${escapeHtml(cat)}"
          aria-pressed="${selectedFilter === cat}"
        >
          ${escapeHtml(label)}
        </button>
      `;
    }).join("");
  }

  function renderPreview(project) {
    if (!previewCard || !project) return;
    const roleMarkup = isFillPlaceholder(project.role)
      ? `<span class="fill-note">Role details coming soon</span>`
      : escapeHtml(project.role);

    previewCard.innerHTML = `
      <div class="preview-meta-row">
        <span>PREVIEW // ${escapeHtml(project.index)}${project.featured ? " · FEATURED" : ""}</span>
        <span>${escapeHtml(project.year)}</span>
      </div>
      ${renderProjectVisual(project, getMarketState())}
      <div style="margin-top:1rem">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;margin-bottom:0.45rem">
          ${renderBadges(project)}
        </div>
        <p class="mono" style="font-size:0.68rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--accent)">
          ${roleMarkup}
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
    const filtered = getFilteredProjects();
    const shouldClamp =
      selectedFilter === "ALL" && !showAll && filtered.length > INITIAL_VISIBLE_COUNT;
    const visible = shouldClamp
      ? filtered.slice(0, INITIAL_VISIBLE_COUNT)
      : filtered;

    if (!visible.some((p) => p.slug === activeSlug) && visible.length > 0) {
      activeSlug = visible[0].slug;
    }

    ledgerBody.innerHTML = visible
      .map((project) => {
        const isSelected = project.slug === activeSlug;
        const rowClasses = [
          "ledger-row",
          isSelected ? "is-active" : "",
          project.featured ? "is-featured" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return `
          <article class="${rowClasses}" data-project-row="${escapeHtml(project.slug)}">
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
                  ${
                    project.isTeamProject
                      ? `<p class="mono ledger-role-line">${escapeHtml(project.role)}</p>`
                      : ""
                  }
                </div>
                <span class="mono" style="font-size:0.74rem;color:var(--ink-secondary)">${escapeHtml(project.domain)}</span>
                <div class="ledger-badges">
                  ${renderBadges(project)}
                </div>
                <span class="mono" aria-hidden="true" style="text-align:right;color:var(--ink-muted)">↗</span>
              </div>
              <div class="ledger-stack-row">
                ${renderStackChips(project.primaryStack)}
              </div>
            </button>

            <div class="ledger-mobile-plate">
              ${renderProjectVisual(project, market)}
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
      })
      .join("");

    if (expandBar) {
      if (selectedFilter === "ALL" && filtered.length > INITIAL_VISIBLE_COUNT) {
        expandBar.hidden = false;
        expandBar.innerHTML = `
          <button type="button" id="workToggleAllBtn" class="btn btn-secondary btn-sm">
            ${
              showAll
                ? `Show top ${INITIAL_VISIBLE_COUNT} projects ↑`
                : `View all ${filtered.length} projects ↓`
            }
          </button>
        `;
      } else {
        expandBar.hidden = true;
        expandBar.innerHTML = "";
      }
    }

    renderPreview(findProject(activeSlug) || visible[0] || PROJECTS[0]);
  }

  function renderCaseListItems(items, numbered = false) {
    return items
      .map((item, i) => {
        const bullet = numbered ? `0${i + 1}.` : "✓";
        if (isFillPlaceholder(item)) {
          // Preserve honest visible prefix (e.g. "Backend ownership:") if present before [FILL]
          const colonIdx = item.indexOf("[FILL");
          const prefix = colonIdx > 0 ? item.slice(0, colonIdx).trim() : "";
          return `
            <li>
              <span class="case-chapter-bullet" aria-hidden="true">${bullet}</span>
              <span>${prefix ? `<strong style="color:var(--ink-primary)">${escapeHtml(prefix)}</strong> ` : ""}<span class="fill-note">Details coming soon</span></span>
            </li>
          `;
        }
        return `
          <li>
            <span class="case-chapter-bullet" aria-hidden="true">${bullet}</span>
            <span>${escapeHtml(item)}</span>
          </li>
        `;
      })
      .join("");
  }

  function renderOverlayContent(project) {
    const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    if (overlayIndex) overlayIndex.textContent = `CASE // ${project.index}`;
    if (overlayBadge) {
      if (project.featured) {
        overlayBadge.className = "badge badge-featured";
        overlayBadge.textContent = "★ FEATURED · LIVE";
      } else if (project.isTeamProject) {
        overlayBadge.className = "badge badge-team";
        overlayBadge.textContent = "TEAM PROJECT · LIVE";
      } else {
        overlayBadge.className = "badge badge-live";
        overlayBadge.innerHTML = `<span class="status-dot" aria-hidden="true"></span>LIVE PRODUCTION`;
      }
    }

    const roleHeader = isFillPlaceholder(project.role)
      ? `<span class="fill-note">Role details coming soon</span>`
      : escapeHtml(project.role);

    overlayContent.innerHTML = `
      <header>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;margin-bottom:0.65rem">
          ${project.featured ? `<span class="badge badge-featured">★ FEATURED AI AUTOMATION</span>` : ""}
          ${project.isTeamProject ? `<span class="badge badge-team">TEAM PROJECT</span>` : ""}
          ${(project.categoryTags || [])
            .filter((tag) => !(project.isTeamProject && tag === "Team Project"))
            .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
            .join("")}
        </div>
        <p class="mono" style="font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--accent)">
          ${escapeHtml(project.domain)} · ${escapeHtml(project.year)} · ${roleHeader}
        </p>
        ${
          project.isTeamProject
            ? `<p class="mono" style="margin-top:0.45rem;font-size:0.74rem;color:var(--ink-secondary)">${escapeHtml(project.teamContext)} · Team size: ${renderValueOrFill(project.teamSize, "Details coming soon")}</p>`
            : ""
        }
        <h2 id="caseOverlayTitle" class="case-title">${escapeHtml(project.title)}</h2>
        <p class="case-summary">${escapeHtml(project.summary)}</p>

        <div class="case-actions">
          ${
            project.liveUrl
              ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Live Application ↗</a>`
              : ""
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
        ${renderProjectVisual(project, getMarketState())}
        <div class="case-highlights">
          ${project.caseStudy.highlights
            .map(
              (item) => `
            <div class="case-highlight-cell">
              <div class="mono" style="font-size:0.62rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--ink-muted)">${escapeHtml(item.label)}</div>
              <div class="mono" style="margin-top:0.25rem;font-size:0.78rem;font-weight:700;color:var(--ink-primary)">${renderValueOrFill(item.value, "Details coming soon")}</div>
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
            ${renderCaseListItems(project.caseStudy.whatIBuilt, false)}
          </ul>
        </section>

        <section class="case-chapter">
          <p class="section-code">03 // STACK &amp; ARCHITECTURE</p>
          <div style="margin-top:0.85rem;display:flex;flex-wrap:wrap;gap:0.45rem">
            ${renderStackChips(project.fullStack)}
          </div>
          <ul class="case-chapter-list" style="margin-top:1.1rem;padding-top:1rem;border-top:1px solid var(--border-hairline)">
            ${renderCaseListItems(project.caseStudy.architectureNotes, true)}
          </ul>
        </section>

        <section class="case-chapter is-outcome">
          <p class="section-code">04 // OUTCOME</p>
          <p style="margin-top:0.75rem;color:var(--ink-primary);font-size:1.05rem">${renderValueOrFill(project.caseStudy.outcome, "Outcome details coming soon")}</p>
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

    const transition = runWithTransition(() => {
      renderOverlayContent(project);
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      overlay.scrollTop = 0;
      document.body.style.overflow = "hidden";
      setBackgroundInert(true);
    });

    if (pushHash && window.location.hash !== `#${slug}`) {
      window.history.pushState({ caseSlug: slug }, "", `#${slug}`);
    }

    const focusClose = () => {
      window.requestAnimationFrame(() => {
        closeOverlayBtn?.focus({ preventScroll: true });
      });
    };

    if (transition?.updateCallbackDone) {
      transition.updateCallbackDone.then(focusClose).catch(focusClose);
    } else {
      focusClose();
    }
  }

  function closeCase(updateHistory = true) {
    if (!openSlug) return;
    openSlug = null;

    runWithTransition(() => {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      setBackgroundInert(false);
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

  renderFilterBar();
  renderLedger();

  // Category filter bar handler
  filterBar?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-work-filter]");
    if (!btn) return;
    selectedFilter = btn.dataset.workFilter;
    renderFilterBar();
    renderLedger();
  });

  // Expand / collapse all projects
  expandBar?.addEventListener("click", (event) => {
    if (!event.target.closest("#workToggleAllBtn")) return;
    showAll = !showAll;
    renderLedger();
  });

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
    document.querySelectorAll("[data-live-btc-notional]").forEach((el) => {
      el.textContent = text;
    });
  });
}
