"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Flame, Radio } from "lucide-react";
import { challengeConfig, type SprintProductSlot } from "@/data/challenge";
import { newsletterConfig, type WritingPost } from "@/data/posts";
import { Reveal, SectionHeader } from "@/components/ui/RevealText";

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  launched: boolean;
}

function computeCountdown(targetIso: string): CountdownState {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: "00", hours: "00", minutes: "00", seconds: "00", launched: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    launched: false,
  };
}

export function WritingPublicSection({
  posts,
  isLiveFeed,
}: {
  posts: WritingPost[];
  isLiveFeed: boolean;
}) {
  const [countdown, setCountdown] = useState<CountdownState | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<SprintProductSlot>(
    challengeConfig.sprintSlots[0]
  );

  useEffect(() => {
    setCountdown(computeCountdown(challengeConfig.launchIso));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(challengeConfig.launchIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const shippedCount = challengeConfig.sprintSlots.filter(
    (s) => s.status === "shipped"
  ).length;
  const overallPercent = Math.round(
    (challengeConfig.completedDays / challengeConfig.totalDays) * 100
  );

  return (
    <section
      id="writing"
      className="border-b border-hairline py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            code="04 // WRITING & BUILDING IN PUBLIC"
            title="Essays, systems notes & the 2027 AI sprint."
            description="Sharing what holds up in production—on Substack and through a public 100-day build streak kicking off with 30 products in 30 days."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Substack Newsletter Dispatch */}
          <Reveal className="flex min-w-0 flex-col justify-between overflow-hidden rounded-lg border border-hairline bg-surface lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-elevated/60 px-5 py-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink">
                  <BookOpen className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  SUBSTACK DISPATCH
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[10px] ${
                    isLiveFeed
                      ? "bg-accent-soft text-accent"
                      : "bg-elevated text-ink-secondary"
                  }`}
                >
                  <Radio className="h-3 w-3" aria-hidden="true" />
                  {isLiveFeed ? "LIVE RSS SYNCED" : "UPCOMING FEED PREVIEW"}
                </span>
              </div>

              <div className="border-b border-hairline px-5 py-4">
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {newsletterConfig.tagline}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {newsletterConfig.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] text-ink-secondary"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Posts Feed */}
              <div className="divide-y divide-hairline">
                {posts.map((post) => (
                  <a
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block px-5 py-4 transition-colors hover:bg-elevated/60"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-ink-muted">
                      <span className="text-accent">{post.tag}</span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="mt-1.5 flex items-start justify-between gap-3 font-display text-base font-bold text-ink transition-colors group-hover:text-accent sm:text-lg">
                      <span>{post.title}</span>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {post.excerpt}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas/60 px-5 py-3.5">
              <span className="truncate font-mono text-[11px] text-ink-muted">
                cosmasonyekwelu.substack.com
              </span>
              <a
                href={newsletterConfig.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-accent px-3.5 py-2 font-mono text-xs font-bold text-accent-ink transition-opacity hover:opacity-90"
              >
                <span>Read & Subscribe</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Right: 100 Days of Building with AI Tracker */}
          <Reveal
            delay={0.08}
            className="flex min-w-0 flex-col justify-between overflow-hidden rounded-lg border border-hairline bg-surface lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-elevated/60 px-5 py-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink">
                  <Flame className="h-3.5 w-3.5 text-amber-signal" aria-hidden="true" />
                  PUBLIC CHALLENGE TRACKER
                </span>
                <span className="rounded border border-amber-signal/40 bg-amber-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-signal">
                  LAUNCHES {challengeConfig.launchDisplay.toUpperCase()}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-display text-2xl font-bold text-ink">
                  {challengeConfig.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-accent">
                  {challengeConfig.sprintName}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {challengeConfig.manifesto}
                </p>

                {/* Countdown to Jan 1, 2027 (WAT) */}
                <div className="mt-5 grid grid-cols-4 gap-2 font-mono">
                  {[
                    { label: "DAYS", value: countdown?.days ?? "--" },
                    { label: "HRS", value: countdown?.hours ?? "--" },
                    { label: "MIN", value: countdown?.minutes ?? "--" },
                    { label: "SEC", value: countdown?.seconds ?? "--" },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-md border border-hairline bg-canvas px-2 py-2.5 text-center"
                    >
                      <p className="text-xl font-bold text-ink sm:text-2xl">
                        {unit.value}
                      </p>
                      <p className="mt-0.5 text-[10px] tracking-widest text-ink-muted">
                        {unit.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Progress Bar (100-Day Streak) */}
                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-ink-secondary">
                      100-DAY STREAK PROGRESS
                    </span>
                    <span className="font-semibold text-ink">
                      {challengeConfig.completedDays} / {challengeConfig.totalDays} DAYS ({overallPercent}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-canvas">
                    <div
                      className="h-full rounded-full bg-accent transition-all"
                      style={{ width: `${Math.max(2, overallPercent)}%` }}
                    />
                  </div>
                </div>

                {/* 30 Products in 30 Days Interactive Matrix */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-ink-muted">
                    <span>30-PRODUCT OPENING SPRINT BOARD</span>
                    <span>
                      {shippedCount} / {challengeConfig.sprintTarget} SHIPPED
                    </span>
                  </div>

                  <div
                    className="grid grid-cols-6 gap-1.5 sm:grid-cols-10"
                    role="group"
                    aria-label="30 products in 30 days progress grid"
                  >
                    {challengeConfig.sprintSlots.map((slot) => {
                      const isSelected = selectedSlot.day === slot.day;
                      return (
                        <button
                          key={slot.day}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          onMouseEnter={() => setSelectedSlot(slot)}
                          aria-label={`Day ${slot.day}: ${slot.title}`}
                          className={`flex h-8 items-center justify-center rounded border font-mono text-[11px] transition-all ${
                            slot.status === "shipped"
                              ? "border-accent bg-accent font-bold text-accent-ink"
                              : slot.status === "building"
                                ? "border-amber-signal bg-amber-soft font-bold text-amber-signal"
                                : isSelected
                                  ? "border-accent bg-elevated font-semibold text-ink"
                                  : "border-hairline bg-canvas text-ink-muted hover:border-border-strong hover:text-ink"
                          }`}
                        >
                          {String(slot.day).padStart(2, "0")}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Slot Inspector */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-hairline bg-canvas px-3 py-2.5 font-mono text-xs">
                    <div className="min-w-0">
                      <span className="mr-2 text-accent">
                        DAY {String(selectedSlot.day).padStart(2, "0")}
                      </span>
                      <span className="text-ink">{selectedSlot.title}</span>
                    </div>
                    <span className="shrink-0 rounded bg-elevated px-2 py-0.5 text-[10px] text-ink-secondary uppercase">
                      {selectedSlot.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas/60 px-5 py-3.5 font-mono text-xs">
              <span className="text-[11px] text-ink-muted">
                Updated via src/data/challenge.ts
              </span>
              <a
                href={challengeConfig.followUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-accent transition-opacity hover:opacity-80"
              >
                <span>Follow on X</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
