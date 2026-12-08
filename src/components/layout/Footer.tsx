"use client";

import React from "react";
import { ArrowUp, Command } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useDeskUI } from "@/components/providers/ThemeProvider";

export function Footer() {
  const { setCommandOpen } = useDeskUI();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-hairline bg-surface/75">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1 font-mono text-xs">
          <p className="font-semibold text-ink">
            © {siteConfig.copyrightYear} {siteConfig.name}
          </p>
          <p className="text-[11px] text-ink-muted">
            Built with Next.js, TypeScript & Framer Motion · {siteConfig.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 py-1.5 text-ink-secondary transition-colors hover:border-accent hover:text-accent"
          >
            <Command className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Quick Menu (⌘K)</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-canvas px-3 py-1.5 text-ink-secondary transition-colors hover:border-accent hover:text-accent"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
