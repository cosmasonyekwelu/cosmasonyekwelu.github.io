/**
 * Dark / Light Theme Manager
 * Defaults to prefers-color-scheme and persists manual choice in localStorage.
 */

const STORAGE_KEY = "desk-theme";

function getPreferredTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage access errors
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

export function applyTheme(theme, persist = false) {
  const mode = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", mode);

  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage quota errors
    }
  }

  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    const nextLabel =
      mode === "dark"
        ? "Switch to Broadsheet Light Mode"
        : "Switch to Night Desk Dark Mode";
    toggleBtn.setAttribute("aria-label", nextLabel);
    toggleBtn.setAttribute("title", nextLabel);
    toggleBtn.setAttribute("aria-pressed", String(mode === "light"));

    const sunIcon = toggleBtn.querySelector("[data-icon-sun]");
    const moonIcon = toggleBtn.querySelector("[data-icon-moon]");
    if (sunIcon && moonIcon) {
      sunIcon.hidden = mode === "light";
      moonIcon.hidden = mode === "dark";
    }
  }

  window.dispatchEvent(new CustomEvent("desk:themechange", { detail: mode }));
}

export function toggleTheme() {
  const next = getCurrentTheme() === "dark" ? "light" : "dark";
  applyTheme(next, true);
  return next;
}

export function initTheme() {
  applyTheme(getPreferredTheme(), false);

  const toggleBtn = document.getElementById("themeToggle");
  toggleBtn?.addEventListener("click", () => {
    toggleTheme();
  });

  // Follow OS theme changes automatically if user hasn't manually overridden
  const media = window.matchMedia("(prefers-color-scheme: light)");
  media.addEventListener?.("change", (event) => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Ignore
    }
    applyTheme(event.matches ? "light" : "dark", false);
  });
}
