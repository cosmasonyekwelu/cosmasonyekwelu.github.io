/**
 * Contact Dispatch Deck (#contact)
 * - Copy-email button with clipboard toast
 * - All 8 social/writing links cleanly tiered
 * - Formspree / Web3Forms fetch() submission, client validation, honeypot trap,
 *   loading/success/error states, and automatic mailto: fallback.
 */

import {
  CONTACT_FORM_ENDPOINT,
  SITE,
  WEB3FORMS_ACCESS_KEY,
} from "../data.js";
import { copyToClipboard, escapeHtml } from "./utils.js";

const TOPIC_OPTIONS = [
  "AI Automation & Agent Build",
  "Full-Stack / Backend Role",
  "Trading / Market Tooling",
  "Resume / Role Inquiry",
  "Collaboration / General",
];

let setTopicFn = null;

export function presetContactTopic(topic) {
  setTopicFn?.(topic);
}

export function initContact() {
  const copyBtns = document.querySelectorAll("[data-copy-email]");
  const primaryLinksEl = document.getElementById("socialPrimaryList");
  const secondaryLinksEl = document.getElementById("socialSecondaryList");
  const topicChipsEl = document.getElementById("contactTopicChips");
  const topicInput = document.getElementById("contactTopic");
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("contactSubmitBtn");
  const statusBox = document.getElementById("contactFormStatus");

  // Render tiered links from data.js
  if (primaryLinksEl) {
    primaryLinksEl.innerHTML = SITE.socialLinks
      .filter((l) => l.tier === "primary")
      .map(
        (link) => `
        <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="social-primary-row">
          <div>
            <div class="mono social-name" style="font-size:0.78rem;font-weight:700;color:var(--ink-primary)">${escapeHtml(link.name)}</div>
            <div class="mono" style="font-size:0.7rem;color:var(--ink-muted)">${escapeHtml(link.handle)}</div>
          </div>
          <span class="mono" aria-hidden="true" style="color:var(--ink-muted)">↗</span>
        </a>
      `
      )
      .join("");
  }

  if (secondaryLinksEl) {
    secondaryLinksEl.innerHTML = SITE.socialLinks
      .filter((l) => l.tier === "social")
      .map(
        (link) => `
        <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="social-chip">
          <span>${escapeHtml(link.name)}</span>
          <span aria-hidden="true">↗</span>
        </a>
      `
      )
      .join("");
  }

  // Copy email buttons
  copyBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      await copyToClipboard(SITE.email, `Copied ${SITE.email} to clipboard`);
      const label = btn.querySelector("[data-copy-label]");
      if (label) {
        const original = label.textContent;
        label.textContent = "COPIED ✓";
        window.setTimeout(() => {
          label.textContent = original;
        }, 2000);
      }
    });
  });

  // Topic quick-select pills
  function selectTopic(topic) {
    if (topicInput) topicInput.value = topic;
    topicChipsEl?.querySelectorAll("[data-topic]").forEach((btn) => {
      btn.classList.toggle("is-soft-active", btn.dataset.topic === topic);
    });
  }

  setTopicFn = selectTopic;

  if (topicChipsEl) {
    topicChipsEl.innerHTML = TOPIC_OPTIONS.map(
      (topic, i) => `
      <button type="button" class="filter-btn ${i === 0 ? "is-soft-active" : ""}" data-topic="${escapeHtml(topic)}">
        ${escapeHtml(topic)}
      </button>
    `
    ).join("");

    topicChipsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-topic]");
      if (btn) selectTopic(btn.dataset.topic);
    });
  }

  if (!form) return;

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  function showStatus(type, htmlContent) {
    if (!statusBox) return;
    statusBox.className = `form-status ${type === "success" ? "is-success" : "is-error"}`;
    statusBox.innerHTML = htmlContent;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = form.elements.namedItem("name")?.value.trim() || "";
    const email = form.elements.namedItem("email")?.value.trim() || "";
    const topic = form.elements.namedItem("topic")?.value.trim() || TOPIC_OPTIONS[0];
    const message = form.elements.namedItem("message")?.value.trim() || "";
    const honeypot = form.elements.namedItem("companyWebsite")?.value.trim() || "";

    setError("errName", "");
    setError("errEmail", "");
    setError("errMessage", "");
    if (statusBox) {
      statusBox.className = "form-status";
      statusBox.textContent = "";
    }

    // Silent honeypot success for automated bots
    if (honeypot.length > 0) {
      showStatus("success", "Dispatch received. Thank you for reaching out.");
      form.reset();
      selectTopic(TOPIC_OPTIONS[0]);
      return;
    }

    let valid = true;
    if (name.length < 2) {
      setError("errName", "Please enter your name (at least 2 characters).");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("errEmail", "Please enter a valid email address.");
      valid = false;
    }
    if (message.length < 12) {
      setError("errMessage", "Share a short brief (at least 12 characters).");
      valid = false;
    }

    if (!valid) {
      showStatus("error", "Please fix the highlighted fields before sending.");
      return;
    }

    const mailtoHref = `mailto:${encodeURIComponent(SITE.email)}?subject=${encodeURIComponent(
      `[cosmasonyekwelu.com] ${topic} — ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

    const isPlaceholderEndpoint =
      !CONTACT_FORM_ENDPOINT ||
      CONTACT_FORM_ENDPOINT.includes("YOUR_FORMSPREE_ID");

    if (isPlaceholderEndpoint) {
      showStatus(
        "success",
        `Validated locally! Add your Formspree ID in <code>data.js</code> for direct web delivery, or <a href="${mailtoHref}" style="text-decoration:underline;font-weight:700">click here to send via your mail app ↗</a>.`
      );
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "DISPATCHING...";
    }

    try {
      const payload = { name, email, topic, message, _subject: `[cosmasonyekwelu.com] ${topic}` };
      if (WEB3FORMS_ACCESS_KEY) {
        payload.access_key = WEB3FORMS_ACCESS_KEY;
      }

      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      showStatus(
        "success",
        `Dispatch delivered. I'll reply to ${escapeHtml(email)} shortly.`
      );
      form.reset();
      selectTopic(TOPIC_OPTIONS[0]);
    } catch {
      showStatus(
        "error",
        `Unable to reach the form endpoint right now. <a href="${mailtoHref}" style="text-decoration:underline;font-weight:700">Send directly via mail app ↗</a> or copy ${escapeHtml(SITE.email)}.`
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "SEND DISPATCH →";
      }
    }
  });
}
