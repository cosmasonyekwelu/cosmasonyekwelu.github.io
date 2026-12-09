/**
 * Focus-Trapped Command Palette (Cmd/Ctrl + K)
 * Instant fuzzy filtering across Quick Actions, Case Studies, and Navigation.
 */

import { PROJECTS, SITE } from "../data.js";
import { presetContactTopic } from "./contact.js";
import { getCurrentTheme, toggleTheme } from "./theme.js";
import {
  copyToClipboard,
  escapeHtml,
  handleFocusTrap,
  showToast,
} from "./utils.js";
import { openCaseStudyBySlug } from "./work.js";

export function initCommandPalette() {
  const backdrop = document.getElementById("cmdBackdrop");
  const panel = document.getElementById("cmdPanel");
  const input = document.getElementById("cmdInput");
  const listEl = document.getElementById("cmdList");
  const triggers = document.querySelectorAll("[data-open-cmd]");

  if (!backdrop || !panel || !input || !listEl) return;

  let isOpen = false;
  let selectedIndex = 0;
  let filtered = [];
  let previousFocus = null;

  function jumpToSection(hash) {
    close();
    const target = document.querySelector(hash);
    target?.scrollIntoView({ behavior: "smooth" });
  }

  function buildCommands() {
    const isDark = getCurrentTheme() === "dark";

    const actions = [
      {
        group: "Quick Actions",
        label: `Copy Email (${SITE.email})`,
        hint: "CLIPBOARD",
        keywords: "copy email mail contact address",
        run: () => {
          close();
          void copyToClipboard(SITE.email, `Copied ${SITE.email} to clipboard`);
        },
      },
      {
        group: "Quick Actions",
        label: SITE.resumeUrl ? "Open Resume / CV (PDF)" : "Request Latest Resume / CV",
        hint: SITE.resumeUrl ? "PDF ↗" : "DISPATCH",
        keywords: "resume cv pdf recruiter hire",
        run: () => {
          close();
          if (SITE.resumeUrl) {
            window.open(SITE.resumeUrl, "_blank", "noopener,noreferrer");
          } else {
            presetContactTopic("Resume / Role Inquiry");
            showToast("Pre-filled Resume Request in Contact Dispatch");
            jumpToSection("#contact");
          }
        },
      },
      {
        group: "Quick Actions",
        label: isDark
          ? "Switch to Broadsheet Light Mode"
          : "Switch to Night Desk Dark Mode",
        hint: "THEME",
        keywords: "theme light dark toggle mode color",
        run: () => {
          const next = toggleTheme();
          showToast(
            next === "light"
              ? "Switched to Broadsheet Light Mode"
              : "Switched to Night Desk Dark Mode"
          );
          close();
        },
      },
      {
        group: "Quick Actions",
        label: "Open GitHub (@cosmasonyekwelu)",
        hint: "EXTERNAL ↗",
        keywords: "github code repos open source",
        run: () => {
          close();
          window.open("https://github.com/cosmasonyekwelu", "_blank", "noopener,noreferrer");
        },
      },
      {
        group: "Quick Actions",
        label: "Open Substack Newsletter",
        hint: "EXTERNAL ↗",
        keywords: "substack writing essays blog",
        run: () => {
          close();
          window.open("https://cosmasonyekwelu.substack.com", "_blank", "noopener,noreferrer");
        },
      },
    ];

    const caseStudies = PROJECTS.map((p) => ({
      group: "Case Studies",
      label: `${p.index} // ${p.title}`,
      hint: p.featured
        ? `FEATURED · #${p.slug}`
        : p.isTeamProject
          ? `TEAM · #${p.slug}`
          : `#${p.slug}`,
      keywords: `${p.title} ${p.domain} ${(p.categoryTags || []).join(" ")} ${p.primaryStack.join(" ")}`,
      run: () => {
        close();
        openCaseStudyBySlug(p.slug);
      },
    }));

    const nav = [
      { group: "Navigation", label: "Hero / Desk Overview", hint: "#top", keywords: "hero top home", run: () => jumpToSection("#top") },
      { group: "Navigation", label: "Live Execution Desk Simulator", hint: "#capabilities", keywords: "what i do simulator ai agents trading", run: () => jumpToSection("#capabilities") },
      { group: "Navigation", label: "Selected Work Ledger", hint: "#work", keywords: "work projects portfolio", run: () => jumpToSection("#work") },
      { group: "Navigation", label: "Interactive Stack Matrix", hint: "#stack", keywords: "stack skills tech backend frontend", run: () => jumpToSection("#stack") },
      { group: "Navigation", label: "Writing & 100 Days with AI", hint: "#writing", keywords: "writing substack challenge 2027 30 products", run: () => jumpToSection("#writing") },
      { group: "Navigation", label: "About & Career Phases", hint: "#about", keywords: "about bio phases otc lagos", run: () => jumpToSection("#about") },
      { group: "Navigation", label: "Contact Dispatch", hint: "#contact", keywords: "contact form email hire", run: () => jumpToSection("#contact") },
    ];

    return [...actions, ...caseStudies, ...nav];
  }

  function renderList() {
    const query = input.value.trim().toLowerCase();
    const all = buildCommands();
    filtered = query
      ? all.filter(
          (item) =>
            item.label.toLowerCase().includes(query) ||
            item.keywords.toLowerCase().includes(query) ||
            item.group.toLowerCase().includes(query)
        )
      : all;

    if (selectedIndex >= filtered.length) selectedIndex = 0;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="mono" style="padding:2rem 1rem;text-align:center;font-size:0.78rem;color:var(--ink-muted)">No desk commands matched "${escapeHtml(input.value)}".</div>`;
      return;
    }

    const groups = new Map();
    filtered.forEach((item, flatIdx) => {
      const arr = groups.get(item.group) || [];
      arr.push({ ...item, flatIdx });
      groups.set(item.group, arr);
    });

    listEl.innerHTML = Array.from(groups.entries())
      .map(
        ([groupName, items]) => `
        <div>
          <div class="cmd-group-label">${escapeHtml(groupName)}</div>
          ${items
            .map(
              (item) => `
            <button
              type="button"
              class="cmd-item ${item.flatIdx === selectedIndex ? "is-selected" : ""}"
              data-cmd-idx="${item.flatIdx}"
            >
              <span class="cmd-item-label">${escapeHtml(item.label)}</span>
              <span class="cmd-item-hint">${escapeHtml(item.hint)}</span>
            </button>`
            )
            .join("")}
        </div>
      `
      )
      .join("");
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    previousFocus = document.activeElement;
    input.value = "";
    selectedIndex = 0;
    renderList();
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    window.setTimeout(() => input.focus(), 20);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
      previousFocus = null;
    }
  }

  triggers.forEach((btn) => btn.addEventListener("click", open));

  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) close();
  });

  input.addEventListener("input", () => {
    selectedIndex = 0;
    renderList();
  });

  listEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cmd-idx]");
    if (!btn) return;
    filtered[Number(btn.dataset.cmdIdx)]?.run();
  });

  listEl.addEventListener("mousemove", (event) => {
    const btn = event.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const idx = Number(btn.dataset.cmdIdx);
    if (idx !== selectedIndex) {
      selectedIndex = idx;
      listEl.querySelectorAll("[data-cmd-idx]").forEach((el) => {
        el.classList.toggle("is-selected", Number(el.dataset.cmdIdx) === idx);
      });
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (isOpen) close();
      else open();
      return;
    }

    if (!isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        selectedIndex = (selectedIndex + 1) % filtered.length;
        renderList();
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
        renderList();
      }
    } else if (event.key === "Enter" && filtered[selectedIndex]) {
      event.preventDefault();
      filtered[selectedIndex].run();
    } else {
      handleFocusTrap(panel, event);
    }
  });
}
