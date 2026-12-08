"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Copy, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useDeskUI } from "@/components/providers/ThemeProvider";

const navItems = [
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Writing", href: "/#writing" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, setCommandOpen, showToast } = useDeskUI();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lagosTime, setLagosTime] = useState<string>("--:--:-- WAT");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: siteConfig.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setLagosTime(`${formatted} WAT`);
      } catch {
        setLagosTime("UTC+1 WAT");
      }
    };

    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
    showToast(`Copied ${siteConfig.email}`);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-hairline bg-canvas/90 backdrop-blur-md"
          : "border-b border-hairline/70 bg-canvas/80 backdrop-blur-sm"
      }`}
    >
      {/* Top Micro Telemetry Strip */}
      <div className="border-b border-hairline/80 bg-surface/75">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 font-mono text-[11px] text-ink-muted sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-ink-secondary">
              <span
                className="relative flex h-2 w-2"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-semibold text-accent">
                {siteConfig.availability.code}
              </span>
            </span>
            <span className="hidden text-hairline sm:inline">|</span>
            <span className="hidden sm:inline">LAGOS, NG · {lagosTime}</span>
          </div>

          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 text-ink-secondary transition-colors hover:text-accent"
          >
            <span className="hidden sm:inline">QUICK BLOTTER</span>
            <kbd className="rounded border border-hairline bg-elevated px-1.5 py-0.5 text-[10px] text-ink">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 focus-visible:rounded"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded border border-accent/60 bg-surface font-mono text-xs font-bold tracking-tight text-accent transition-colors group-hover:bg-accent group-hover:text-accent-ink"
          >
            CO
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink sm:text-base">
              Cosmas Onyekwelu
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase"
            >
              ENG // AI // OTC
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-md px-3 py-2 font-mono text-xs font-medium tracking-wide text-ink-secondary transition-colors hover:bg-elevated hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Open command palette"
            className="hidden h-9 items-center gap-2 rounded-md border border-hairline bg-surface px-3 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink lg:inline-flex"
          >
            <Command className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Menu</span>
            <kbd className="rounded bg-elevated px-1.5 py-0.5 text-[10px] text-ink-muted">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to Broadsheet Light Mode"
                : "Switch to Night Desk Dark Mode"
            }
            title={
              theme === "dark"
                ? "Switch to Broadsheet Light Mode"
                : "Switch to Night Desk Dark Mode"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-accent/60 hover:text-accent"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-surface md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-md px-3 py-2.5 font-mono text-sm text-ink-secondary transition-colors hover:bg-elevated hover:text-ink"
                >
                  <span>{item.label}</span>
                  <span className="text-[11px] text-ink-muted">
                    0{idx + 1}
                  </span>
                </Link>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-hairline pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setCommandOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-hairline bg-elevated px-3 py-2 font-mono text-xs text-ink"
                >
                  <Command className="h-3.5 w-3.5 text-accent" />
                  <span>Quick Menu</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-3 py-2 font-mono text-xs font-semibold text-accent-ink"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
