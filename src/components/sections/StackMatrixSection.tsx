"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Filter, RotateCcw } from "lucide-react";
import { projects } from "@/data/projects";
import { stackGroups, stackItems, type StackGroupId, type StackItem } from "@/data/stack";
import { Reveal, SectionHeader } from "@/components/ui/RevealText";

export function StackMatrixSection() {
  const [selectedGroup, setSelectedGroup] = useState<StackGroupId | "ALL">("ALL");
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string>("ALL");
  const [inspectedTool, setInspectedTool] = useState<StackItem>(stackItems[0]);

  const projectMap = useMemo(
    () => new Map(projects.map((p) => [p.slug, p])),
    []
  );

  const visibleGroups = useMemo(() => {
    return selectedGroup === "ALL"
      ? stackGroups
      : stackGroups.filter((g) => g.id === selectedGroup);
  }, [selectedGroup]);

  const isFiltered = selectedGroup !== "ALL" || selectedProjectSlug !== "ALL";

  const linkedProjects = inspectedTool.projectSlugs
    .map((slug) => projectMap.get(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="stack"
      className="border-b border-hairline py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            code="03 // STACK MATRIX · PROJECT-LINKED"
            title="Tools tied to shipped execution."
            description="Filter by layer or filter by project to see exactly what powers each build. Select any technology to inspect how I use it in production."
            rightSlot={
              isFiltered ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGroup("ALL");
                    setSelectedProjectSlug("ALL");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 py-2 font-mono text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Filters</span>
                </button>
              ) : null
            }
          />
        </Reveal>

        {/* Controls + Active Tool Inspector */}
        <div className="mb-8 grid gap-4 lg:grid-cols-12">
          {/* Filters */}
          <div className="space-y-4 rounded-lg border border-hairline bg-surface p-4 sm:p-5 lg:col-span-7">
            <div>
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                <Filter className="h-3 w-3 text-accent" aria-hidden="true" />
                FILTER BY DISCIPLINE
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedGroup("ALL")}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                    selectedGroup === "ALL"
                      ? "bg-accent font-bold text-accent-ink"
                      : "border border-hairline bg-canvas text-ink-secondary hover:text-ink"
                  }`}
                >
                  All Layers
                </button>
                {stackGroups.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedGroup(group.id)}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                      selectedGroup === group.id
                        ? "bg-accent font-bold text-accent-ink"
                        : "border border-hairline bg-canvas text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {group.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-hairline pt-3.5">
              <p className="mb-2 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                HIGHLIGHT BY PROJECT
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedProjectSlug("ALL")}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    selectedProjectSlug === "ALL"
                      ? "border border-accent/60 bg-accent-soft text-accent"
                      : "border border-hairline bg-canvas text-ink-secondary hover:text-ink"
                  }`}
                >
                  All Builds
                </button>
                {projects.map((project) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => setSelectedProjectSlug(project.slug)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      selectedProjectSlug === project.slug
                        ? "border border-accent/60 bg-accent-soft text-accent"
                        : "border border-hairline bg-canvas text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {project.index} · {project.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Technology Inspector */}
          <div className="flex flex-col justify-between rounded-lg border border-accent/40 bg-surface p-4 sm:p-5 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                <span className="tracking-[0.14em] text-accent uppercase">
                  INSPECTOR // {inspectedTool.group}
                </span>
                <span className="rounded border border-hairline bg-elevated px-2 py-0.5 text-ink-secondary uppercase">
                  {inspectedTool.tier}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                {inspectedTool.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {inspectedTool.usage}
              </p>
            </div>

            <div className="mt-4 border-t border-hairline pt-3">
              <p className="mb-2 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                USED IN CASE STUDIES
              </p>
              {linkedProjects.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {linkedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1 rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{project.shortTitle}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="font-mono text-xs text-ink-muted">
                  Supporting tool across prototypes & client environments.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Structured 5-Layer Ledger (zero orphan cards) */}
        <div className="overflow-hidden rounded-lg border border-hairline bg-surface divide-y divide-hairline">
          {visibleGroups.map((group) => {
            const itemsInGroup = stackItems.filter(
              (item) => item.group === group.id
            );

            return (
              <div
                key={group.id}
                className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent">
                    {group.code}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {group.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 lg:col-span-8">
                  {itemsInGroup.map((tool) => {
                    const matchesProject =
                      selectedProjectSlug === "ALL" ||
                      tool.projectSlugs.includes(selectedProjectSlug);
                    const isInspected = inspectedTool.id === tool.id;

                    return (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => setInspectedTool(tool)}
                        onMouseEnter={() => setInspectedTool(tool)}
                        data-cursor="drag"
                        className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 font-mono text-xs transition-all ${
                          isInspected
                            ? "border-accent bg-accent-soft font-semibold text-ink shadow-sm"
                            : matchesProject
                              ? "border-hairline bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink"
                              : "border-hairline/50 bg-canvas/40 text-ink-muted opacity-35 hover:opacity-80"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            tool.tier === "core"
                              ? "bg-accent"
                              : tool.tier === "production"
                                ? "bg-amber-signal"
                                : "bg-ink-muted"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{tool.name}</span>
                        {tool.projectSlugs.length > 0 && (
                          <span className="text-[10px] text-ink-muted">
                            ({tool.projectSlugs.length})
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
