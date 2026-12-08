"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Terminal,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisualPlate } from "@/components/ui/ProjectVisualPlate";
import { Magnetic } from "@/components/ui/MagneticButton";

export function CaseStudyView({
  project,
  previousProject,
  nextProject,
}: {
  project: Project;
  previousProject: Project;
  nextProject: Project;
}) {
  return (
    <article className="pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4 font-mono text-xs">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BACK TO EXECUTION LEDGER</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-ink-muted">CASE // {project.index}</span>
            <span
              className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[10px] font-semibold ${
                project.isPlaceholder
                  ? "border border-amber-signal/40 bg-amber-soft text-amber-signal"
                  : "border border-accent/40 bg-accent-soft text-accent"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.isPlaceholder ? "bg-amber-signal" : "bg-accent"
                }`}
              />
              {project.isPlaceholder ? "OPEN AI SLOT" : "LIVE PRODUCTION"}
            </span>
          </div>
        </div>

        {/* Hero Block */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
            {project.domain} · {project.year} · {project.role}
          </p>

          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
            {project.summary}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <Magnetic>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-xs font-bold tracking-wider text-accent-ink uppercase transition-opacity hover:opacity-90"
                >
                  <span>Open Live Application</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Magnetic>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-md border border-amber-signal/40 bg-amber-soft px-4 py-2.5 font-mono text-xs text-amber-signal">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit src/data/projects.ts to attach your live URL</span>
              </span>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-3 font-mono text-xs font-semibold text-ink uppercase transition-colors hover:border-accent hover:text-accent"
              >
                <span>Source Code</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-5 py-3 font-mono text-xs font-medium text-ink-secondary transition-colors hover:border-accent hover:text-ink"
            >
              <span>Discuss a Similar Build</span>
            </Link>
          </div>
        </motion.header>

        {/* System Visual Plate */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 rounded-lg border border-hairline bg-surface p-4 sm:p-6"
        >
          <ProjectVisualPlate variant={project.visualVariant} />

          {/* Highlights Strip */}
          <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {project.caseStudy.highlights.map((item) => (
              <div key={item.label} className="bg-canvas px-4 py-3">
                <p className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                  {item.label}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-ink">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Structured Case Study Chapters */}
        <div className="mt-12 space-y-8">
          {/* 01 Problem */}
          <section className="rounded-lg border border-hairline bg-surface p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">
              01 // THE PROBLEM
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {project.caseStudy.problem}
            </p>
          </section>

          {/* 02 What I Built */}
          <section className="rounded-lg border border-hairline bg-surface p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">
              02 // WHAT I BUILT
            </p>
            <ul className="mt-4 space-y-3.5">
              {project.caseStudy.whatIBuilt.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-base leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 03 Stack & Architecture */}
          <section className="rounded-lg border border-hairline bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>03 // STACK & ARCHITECTURE NOTES</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.fullStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-hairline bg-canvas px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-3 border-t border-hairline pt-5">
              {project.caseStudy.architectureNotes.map((note, idx) => (
                <div
                  key={note}
                  className="flex items-start gap-3 font-mono text-xs leading-relaxed text-ink-secondary sm:text-sm"
                >
                  <span className="text-accent">0{idx + 1}.</span>
                  <span className="font-sans">{note}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 04 Outcome */}
          <section className="rounded-lg border border-accent/35 bg-surface p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-accent uppercase">
              04 // OUTCOME
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink sm:text-lg">
              {project.caseStudy.outcome}
            </p>
          </section>
        </div>

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-14 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/work/${previousProject.slug}`}
            className="group rounded-lg border border-hairline bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              PREVIOUS CASE STUDY
            </span>
            <p className="mt-2 font-display text-lg font-bold text-ink transition-colors group-hover:text-accent">
              {previousProject.index} // {previousProject.title}
            </p>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group rounded-lg border border-hairline bg-surface p-5 text-left transition-colors hover:border-accent sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
              NEXT CASE STUDY
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <p className="mt-2 font-display text-lg font-bold text-ink transition-colors group-hover:text-accent">
              {nextProject.index} // {nextProject.title}
            </p>
          </Link>
        </nav>
      </div>
    </article>
  );
}
