"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectVisualPlate } from "@/components/ui/ProjectVisualPlate";
import { Reveal, SectionHeader } from "@/components/ui/RevealText";

export function SelectedWorkSection() {
  const [activeSlug, setActiveSlug] = useState<string>(projects[0].slug);
  const activeProject =
    projects.find((p) => p.slug === activeSlug) ?? projects[0];

  return (
    <section
      id="work"
      className="border-b border-hairline py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            code="02 // SELECTED WORK · ORDER-BOOK LEDGER"
            title="Shipped systems & open AI slots."
            description="Every entry opens into a full technical case study (Problem → What I Built → Architecture → Outcome). Hover any row on desktop to inspect its live telemetry plate."
            rightSlot={
              <div className="inline-flex items-center gap-3 font-mono text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent" />3 LIVE
                </span>
                <span className="text-hairline">/</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-signal" />2 AI SLOTS READY
                </span>
              </div>
            }
          />
        </Reveal>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Institutional Order-Book Ledger */}
          <div className="overflow-hidden rounded-lg border border-hairline bg-surface lg:col-span-7">
            {/* Column Headers */}
            <div className="hidden grid-cols-12 border-b border-hairline bg-elevated/60 px-5 py-2.5 font-mono text-[10px] tracking-[0.15em] text-ink-muted uppercase sm:grid">
              <span className="col-span-1">ID</span>
              <span className="col-span-5">SYSTEM</span>
              <span className="col-span-3">DOMAIN</span>
              <span className="col-span-2">STATUS</span>
              <span className="col-span-1 text-right">OPEN</span>
            </div>

            <div className="divide-y divide-hairline">
              {projects.map((project) => {
                const isSelected = project.slug === activeProject.slug;
                return (
                  <div
                    key={project.slug}
                    onMouseEnter={() => setActiveSlug(project.slug)}
                    onFocus={() => setActiveSlug(project.slug)}
                    className={`group relative transition-colors ${
                      isSelected ? "bg-elevated/80" : "hover:bg-elevated/45"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="orderbook-active-indicator"
                        className="absolute bottom-0 left-0 top-0 w-1 bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}

                    <Link
                      href={`/work/${project.slug}`}
                      data-cursor="inspect"
                      className="block px-4 py-5 sm:px-5"
                    >
                      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
                        <span className="font-mono text-xs text-ink-muted sm:col-span-1">
                          {project.index}
                        </span>

                        <div className="sm:col-span-5">
                          <h3 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-accent">
                            {project.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                            {project.tagline}
                          </p>
                        </div>

                        <div className="font-mono text-xs text-ink-secondary sm:col-span-3">
                          {project.domain}
                        </div>

                        <div className="sm:col-span-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              project.isPlaceholder
                                ? "border border-amber-signal/35 bg-amber-soft text-amber-signal"
                                : "border border-accent/35 bg-accent-soft text-accent"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                project.isPlaceholder
                                  ? "bg-amber-signal"
                                  : "bg-accent"
                              }`}
                            />
                            {project.isPlaceholder ? "SLOT READY" : "LIVE"}
                          </span>
                        </div>

                        <div className="hidden justify-end sm:col-span-1 sm:flex">
                          <ArrowUpRight
                            className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      {/* Primary Stack Row */}
                      <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:pl-[8.33%]">
                        {project.primaryStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-hairline bg-canvas/70 px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </Link>

                    {/* Mobile / Tablet Inline Actions + Compact Preview */}
                    <div className="border-t border-hairline/60 px-4 pb-4 pt-3 lg:hidden">
                      <ProjectVisualPlate variant={project.visualVariant} compact />
                      <div className="mt-3 flex flex-wrap items-center gap-2.5">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-2 font-mono text-xs font-bold text-accent-ink"
                        >
                          <span>Read Case Study</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3.5 py-2 font-mono text-xs text-ink"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Live Preview Plate (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-lg border border-hairline bg-surface p-5 shadow-xl"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-ink-muted">
                    <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    PREVIEW PLATE // {activeProject.index}
                  </span>
                  <span className="text-ink-secondary">{activeProject.year}</span>
                </div>

                <ProjectVisualPlate variant={activeProject.visualVariant} />

                <div className="mt-5">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                    {activeProject.role}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-hairline pt-4">
                  <Link
                    href={`/work/${activeProject.slug}`}
                    className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 font-mono text-xs font-bold tracking-wide text-accent-ink transition-opacity hover:opacity-90"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-canvas px-4 py-2.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>Live App</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
