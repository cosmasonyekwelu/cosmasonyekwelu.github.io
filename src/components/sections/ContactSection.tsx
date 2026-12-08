"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { Magnetic } from "@/components/ui/MagneticButton";
import { Reveal, SectionHeader } from "@/components/ui/RevealText";
import { useDeskUI } from "@/components/providers/ThemeProvider";

const TOPIC_OPTIONS = [
  "AI Automation & Agent Build",
  "Full-Stack / Backend Role",
  "Trading / Market Tooling",
  "Resume / Role Inquiry",
  "Collaboration / General",
];

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
  companyWebsite: string;
}

export function ContactSection() {
  const { showToast, contactTopicPreset, setContactTopicPreset } = useDeskUI();
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    topic: TOPIC_OPTIONS[0],
    message: "",
    companyWebsite: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");

  useEffect(() => {
    if (contactTopicPreset) {
      setForm((prev) => ({ ...prev, topic: contactTopicPreset }));
      setContactTopicPreset(null);
    }
  }, [contactTopicPreset, setContactTopicPreset]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
    setCopied(true);
    showToast(`Copied ${siteConfig.email} to clipboard`);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setFeedbackMessage("");

    // Client-side validation for instant feedback
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 12) {
      errors.message = "Share a short brief (at least 12 characters).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitState("error");
      setFeedbackMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setSubmitState("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setSubmitState("error");
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFeedbackMessage(
          data.error ||
            `Could not send right now. Email ${siteConfig.email} directly.`
        );
        return;
      }

      setSubmitState("success");
      setFeedbackMessage(
        data.message || `Dispatch received. I'll reply to ${form.email} shortly.`
      );
      setForm({
        name: "",
        email: "",
        topic: TOPIC_OPTIONS[0],
        message: "",
        companyWebsite: "",
      });
    } catch {
      setSubmitState("error");
      setFeedbackMessage(
        `Network error. Please email ${siteConfig.email} directly.`
      );
    }
  };

  const primaryLinks = siteConfig.socialLinks.filter(
    (link) => link.tier === "primary"
  );
  const socialLinks = siteConfig.socialLinks.filter(
    (link) => link.tier === "social"
  );

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            code="06 // CONTACT · INITIATE DISPATCH"
            title="Let's build something that actually ships."
            description="Open to backend-leaning full-stack roles, AI automation engagements, trading/market tools, and sharp technical collaborations."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Desk Details & All 8 Links */}
          <Reveal className="space-y-6 lg:col-span-5">
            {/* Direct Email Copy Deck */}
            <div className="rounded-lg border border-hairline bg-surface p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                <span>DIRECT DESK EMAIL</span>
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  ACTIVE
                </span>
              </div>

              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2.5 block break-all font-display text-2xl font-bold text-ink transition-colors hover:text-accent"
              >
                {siteConfig.email}
              </a>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-xs font-bold text-accent-ink transition-opacity hover:opacity-90"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>COPIED EMAIL</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-hairline bg-canvas px-4 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>OPEN MAIL APP</span>
                </a>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-hairline pt-3 font-mono text-xs text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>
                  {siteConfig.location} ({siteConfig.timezoneLabel}) · Remote Worldwide
                </span>
              </div>
            </div>

            {/* Primary Engineering & Writing Links */}
            <div className="rounded-lg border border-hairline bg-surface p-5">
              <p className="mb-3 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                ENGINEERING & WRITING
              </p>
              <div className="divide-y divide-hairline">
                {primaryLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-2.5 transition-colors first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="font-mono text-xs font-semibold text-ink transition-colors group-hover:text-accent">
                        {link.name}
                      </p>
                      <p className="font-mono text-[11px] text-ink-muted">
                        {link.handle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-4 border-t border-hairline pt-4">
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                  SOCIAL & SHORT-FORM
                </p>
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Validated Contact Dispatch Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-hairline bg-surface p-5 sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between border-b border-hairline pb-4 font-mono text-xs">
                <span className="font-semibold text-ink">
                  NEW DISPATCH // DIRECT MESSAGE
                </span>
                <span className="text-[11px] text-ink-muted">
                  AVG REPLY: &lt; 24H
                </span>
              </div>

              {/* Honeypot anti-spam trap (hidden from assistive tech & users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.companyWebsite}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      companyWebsite: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-ink-secondary"
                  >
                    NAME <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ada Okafor"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 font-mono text-[11px] text-danger">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-ink-secondary"
                  >
                    EMAIL <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="ada@company.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 font-mono text-[11px] text-danger">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Topic Selector */}
              <div className="mt-4">
                <label
                  htmlFor="contact-topic"
                  className="mb-1.5 block font-mono text-xs font-medium text-ink-secondary"
                >
                  SCOPE / TOPIC
                </label>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {TOPIC_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, topic: option }))
                      }
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        form.topic === option
                          ? "border-accent bg-accent-soft font-semibold text-accent"
                          : "border-hairline bg-canvas text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <input
                  id="contact-topic"
                  name="topic"
                  type="text"
                  required
                  value={form.topic}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, topic: e.target.value }))
                  }
                  className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
                />
              </div>

              {/* Message */}
              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-ink-secondary"
                >
                  BRIEF / MESSAGE <span className="text-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me what you're building, the problem you want solved, or the role you're hiring for..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full resize-y rounded-md border border-hairline bg-canvas px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1 font-mono text-[11px] text-danger">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {feedbackMessage && (
                <div
                  role={submitState === "error" ? "alert" : "status"}
                  className={`mt-4 rounded-md border px-3.5 py-2.5 font-mono text-xs ${
                    submitState === "success"
                      ? "border-accent/50 bg-accent-soft text-accent"
                      : "border-danger/50 bg-danger/10 text-danger"
                  }`}
                >
                  {feedbackMessage}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] text-ink-muted">
                  Protected with rate limiting & spam filtering.
                </p>

                <Magnetic>
                  <button
                    type="submit"
                    disabled={submitState === "submitting"}
                    className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-xs font-bold tracking-wider text-accent-ink uppercase transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {submitState === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>DISPATCHING...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send Dispatch</span>
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
