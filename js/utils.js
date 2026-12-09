/**
 * Shared lightweight helpers: XSS-safe HTML escaping, toast notifications,
 * clipboard copy, focus trapping, and currency formatting.
 */

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let toastTimer = null;

export function showToast(message) {
  const toast = document.getElementById("deskToast");
  const textEl = document.getElementById("deskToastText");
  if (!toast || !textEl) return;

  textEl.textContent = message;
  toast.classList.add("is-visible");

  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
}

export async function copyToClipboard(text, toastLabel) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    showToast(toastLabel || `Copied ${text}`);
    return true;
  } catch {
    showToast(`Email: ${text}`);
    return false;
  }
}

export function formatUsdt(num, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Accessible Tab focus trap for modal dialogs & full-screen overlays.
 * Uses getClientRects() (safe for position: fixed/sticky descendants) and pulls
 * focus back into the dialog if focus somehow starts outside it.
 */
export function handleFocusTrap(container, event) {
  if (event.key !== "Tab") return;

  const focusable = Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => {
    const style = window.getComputedStyle(el);
    return (
      style.visibility !== "hidden" &&
      style.display !== "none" &&
      el.getClientRects().length > 0
    );
  });

  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (!container.contains(active)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
    return;
  }

  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

export function setBackgroundInert(inert) {
  document
    .querySelectorAll("header.site-header, main#main-content, footer.site-footer")
    .forEach((el) => {
      el.inert = Boolean(inert);
    });
}
