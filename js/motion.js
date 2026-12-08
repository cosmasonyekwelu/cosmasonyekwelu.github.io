/**
 * Motion & Shell Behaviors:
 * - Live Lagos (WAT) desk clock
 * - Mobile navigation drawer
 * - IntersectionObserver scroll reveals
 * - Lightweight magnetic CTA hover physics (desktop pointer only)
 * - Scroll progress bar fallback when CSS animation-timeline is unsupported
 */

import { SITE } from "../data.js";
import { prefersReducedMotion } from "./utils.js";

export function initLagosClock() {
  const clockEl = document.getElementById("lagosClock");
  if (!clockEl) return;

  function update() {
    try {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: SITE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `LAGOS, NG · ${formatted} WAT`;
    } catch {
      clockEl.textContent = "LAGOS, NG · UTC+1 WAT";
    }
  }

  update();
  window.setInterval(update, 1000);
}

export function initMobileNav() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileNavDrawer");
  if (!toggleBtn || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle("is-open", open);
    toggleBtn.setAttribute("aria-expanded", String(open));
    toggleBtn.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
  }

  toggleBtn.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth >= 820) setOpen(false);
    },
    { passive: true }
  );
}

export function initReveals() {
  const nodes = document.querySelectorAll(".reveal");
  if (nodes.length === 0) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
  );

  nodes.forEach((el) => observer.observe(el));
}

export function initMagneticButtons() {
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;
  if (!finePointer || prefersReducedMotion()) return;

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
      const y = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate3d(0, 0, 0)";
    });
  });
}

export function initScrollProgressFallback() {
  if (CSS.supports && CSS.supports("animation-timeline", "scroll()")) return;
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;

  const update = () => {
    const max =
      document.documentElement.scrollHeight - window.innerHeight || 1;
    const progress = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.setProperty("--scroll-progress", progress.toFixed(4));
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}
