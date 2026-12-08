/**
 * Interactive 5-Layer & Project-Linked Stack Matrix (#stack)
 * Clicking any project chip inside the inspector opens that case study overlay directly.
 */

import { PROJECTS, STACK_GROUPS, STACK_ITEMS } from "../data.js";
import { escapeHtml } from "./utils.js";

export function initStackMatrix() {
  const groupFiltersEl = document.getElementById("stackGroupFilters");
  const projectFiltersEl = document.getElementById("stackProjectFilters");
  const inspectorEl = document.getElementById("stackInspector");
  const ledgerEl = document.getElementById("stackLedger");
  const resetBtn = document.getElementById("stackResetBtn");

  if (!groupFiltersEl || !projectFiltersEl || !inspectorEl || !ledgerEl) return;

  const projectMap = new Map(PROJECTS.map((p) => [p.slug, p]));

  let selectedGroup = "ALL";
  let selectedProject = "ALL";
  let inspectedTool = STACK_ITEMS[0];

  function renderFilters() {
    groupFiltersEl.innerHTML = [
      `<button type="button" class="filter-btn ${selectedGroup === "ALL" ? "is-active" : ""}" data-group="ALL">All Layers</button>`,
      ...STACK_GROUPS.map(
        (g) =>
          `<button type="button" class="filter-btn ${selectedGroup === g.id ? "is-active" : ""}" data-group="${escapeHtml(g.id)}">${escapeHtml(g.id)}</button>`
      ),
    ].join("");

    projectFiltersEl.innerHTML = [
      `<button type="button" class="filter-btn ${selectedProject === "ALL" ? "is-soft-active" : ""}" data-project="ALL">All Builds</button>`,
      ...PROJECTS.map(
        (p) =>
          `<button type="button" class="filter-btn ${selectedProject === p.slug ? "is-soft-active" : ""}" data-project="${escapeHtml(p.slug)}">${escapeHtml(p.index)} · ${escapeHtml(p.shortTitle)}</button>`
      ),
    ].join("");

    if (resetBtn) {
      resetBtn.hidden = selectedGroup === "ALL" && selectedProject === "ALL";
    }
  }

  function renderInspector() {
    const linked = inspectedTool.projectSlugs
      .map((slug) => projectMap.get(slug))
      .filter(Boolean);

    inspectorEl.innerHTML = `
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;font-family:var(--font-mono);font-size:0.65rem">
          <span style="letter-spacing:0.13em;text-transform:uppercase;color:var(--accent)">INSPECTOR // ${escapeHtml(inspectedTool.group)}</span>
          <span class="badge badge-neutral">${escapeHtml(inspectedTool.tier)}</span>
        </div>
        <h3 class="display" style="margin-top:0.55rem;font-size:1.5rem;font-weight:800">${escapeHtml(inspectedTool.name)}</h3>
        <p style="margin-top:0.45rem;font-size:0.88rem;color:var(--ink-secondary)">${escapeHtml(inspectedTool.usage)}</p>
      </div>
      <div style="margin-top:1.1rem;padding-top:0.85rem;border-top:1px solid var(--border-hairline)">
        <div class="filter-label">USED IN CASE STUDIES</div>
        ${
          linked.length > 0
            ? `<div style="display:flex;flex-wrap:wrap;gap:0.45rem">
                ${linked
                  .map(
                    (p) =>
                      `<button type="button" class="social-chip" data-open-case="${escapeHtml(p.slug)}">${escapeHtml(p.shortTitle)} ↗</button>`
                  )
                  .join("")}
              </div>`
            : `<p class="mono" style="font-size:0.72rem;color:var(--ink-muted)">Supporting layer across client & prototype environments.</p>`
        }
      </div>
    `;
  }

  function renderLedger() {
    const visibleGroups =
      selectedGroup === "ALL"
        ? STACK_GROUPS
        : STACK_GROUPS.filter((g) => g.id === selectedGroup);

    ledgerEl.innerHTML = visibleGroups
      .map((group) => {
        const items = STACK_ITEMS.filter((item) => item.group === group.id);
        return `
          <div class="stack-group-row">
            <div>
              <div class="mono" style="font-size:0.72rem;font-weight:700;letter-spacing:0.14em;color:var(--accent)">${escapeHtml(group.code)}</div>
              <p style="margin-top:0.3rem;font-size:0.8rem;color:var(--ink-secondary)">${escapeHtml(group.tagline)}</p>
            </div>
            <div class="stack-tools-wrap">
              ${items
                .map((tool) => {
                  const matchesProject =
                    selectedProject === "ALL" ||
                    tool.projectSlugs.includes(selectedProject);
                  const isInspected = inspectedTool.id === tool.id;
                  const dotColor =
                    tool.tier === "core"
                      ? "var(--accent)"
                      : tool.tier === "production"
                        ? "var(--amber)"
                        : "var(--ink-muted)";

                  return `
                    <button
                      type="button"
                      class="tool-btn ${isInspected ? "is-inspected" : ""} ${matchesProject ? "" : "is-dimmed"}"
                      data-tool-id="${escapeHtml(tool.id)}"
                      data-cursor="drag"
                    >
                      <span style="width:6px;height:6px;border-radius:50%;background:${dotColor};flex-shrink:0" aria-hidden="true"></span>
                      <span>${escapeHtml(tool.name)}</span>
                      ${
                        tool.projectSlugs.length > 0
                          ? `<span style="font-size:0.64rem;color:var(--ink-muted)">(${tool.projectSlugs.length})</span>`
                          : ""
                      }
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderFilters();
    renderInspector();
    renderLedger();
  }

  renderAll();

  groupFiltersEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-group]");
    if (!btn) return;
    selectedGroup = btn.dataset.group;
    renderAll();
  });

  projectFiltersEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-project]");
    if (!btn) return;
    selectedProject = btn.dataset.project;
    renderAll();
  });

  resetBtn?.addEventListener("click", () => {
    selectedGroup = "ALL";
    selectedProject = "ALL";
    renderAll();
  });

  const handleInspect = (event) => {
    const btn = event.target.closest("[data-tool-id]");
    if (!btn) return;
    const found = STACK_ITEMS.find((t) => t.id === btn.dataset.toolId);
    if (!found || found.id === inspectedTool.id) return;
    inspectedTool = found;
    renderInspector();
    ledgerEl.querySelectorAll("[data-tool-id]").forEach((el) => {
      el.classList.toggle("is-inspected", el.dataset.toolId === found.id);
    });
  };

  ledgerEl.addEventListener("click", handleInspect);
  ledgerEl.addEventListener("mouseover", handleInspect);
}
