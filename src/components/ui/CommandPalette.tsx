"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  FileText,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  Compass,
  FolderGit2,
} from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useDeskUI } from "@/components/providers/ThemeProvider";

interface CommandItem {
  id: string;
  group: "Navigation" | "Case Studies" | "Quick Actions";
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    commandOpen,
    setCommandOpen,
    showToast,
    setContactTopicPreset,
  } = useDeskUI();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateToHash = (hash: string) => {
    setCommandOpen(false);
    if (pathname !== "/") {
      router.push(`/${hash}`);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-top",
        group: "Navigation",
        label: "Jump to Hero / Desk Overview",
        hint: "#top",
        keywords: "home top hero start",
        icon: <Compass className="h-4 w-4" />,
        run: () => navigateToHash("#top"),
      },
      {
        id: "nav-capabilities",
        group: "Navigation",
        label: "Launch Live Execution Simulator",
        hint: "#capabilities",
        keywords: "what i do ai agents trading simulator workflow",
        icon: <Terminal className="h-4 w-4" />,
        run: () => navigateToHash("#capabilities"),
      },
      {
        id: "nav-work",
        group: "Navigation",
        label: "Inspect Selected Work Ledger",
        hint: "#work",
        keywords: "projects case studies zura btc twitterplus",
        icon: <FolderGit2 className="h-4 w-4" />,
        run: () => navigateToHash("#work"),
      },
      {
        id: "nav-stack",
        group: "Navigation",
        label: "Explore Interactive Stack Matrix",
        hint: "#stack",
        keywords: "skills technologies backend frontend ai databases tools",
        icon: <Layers className="h-4 w-4" />,
        run: () => navigateToHash("#stack"),
      },
      {
        id: "nav-writing",
        group: "Navigation",
        label: "Writing & 100 Days of Building with AI",
        hint: "#writing",
        keywords: "substack newsletter 30 products challenge 2027",
        icon: <FileText className="h-4 w-4" />,
        run: () => navigateToHash("#writing"),
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "About & Career Phases",
        hint: "#about",
        keywords: "bio story otc trading lagos phases",
        icon: <Compass className="h-4 w-4" />,
        run: () => navigateToHash("#about"),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Open Contact Dispatch",
        hint: "#contact",
        keywords: "email hire contact form message",
        icon: <Mail className="h-4 w-4" />,
        run: () => navigateToHash("#contact"),
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: "Case Studies",
      label: `${project.index} // ${project.title}`,
      hint: project.isPlaceholder ? "SLOT READY" : "LIVE CASE STUDY",
      keywords: `${project.title} ${project.domain} ${project.primaryStack.join(" ")}`,
      icon: <ArrowUpRight className="h-4 w-4" />,
      run: () => {
        setCommandOpen(false);
        router.push(`/work/${project.slug}`);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label: `Copy Email (${siteConfig.email})`,
        hint: "CLIPBOARD",
        keywords: "copy email mail contact address",
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
          showToast(`Copied ${siteConfig.email} to clipboard`);
          setCommandOpen(false);
        },
      },
      {
        id: "action-resume",
        group: "Quick Actions",
        label: siteConfig.resumeUrl
          ? "Open Resume / CV (PDF)"
          : "Request Latest Resume / CV",
        hint: siteConfig.resumeUrl ? "PDF ↗" : "DISPATCH",
        keywords: "resume cv pdf hire recruiter",
        icon: <FileText className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          if (siteConfig.resumeUrl) {
            window.open(siteConfig.resumeUrl, "_blank", "noopener,noreferrer");
          } else {
            setContactTopicPreset("Resume / Role Inquiry");
            showToast("Pre-filled Resume Request in Contact Dispatch");
            navigateToHash("#contact");
          }
        },
      },
      {
        id: "action-theme",
        group: "Quick Actions",
        label:
          theme === "dark"
            ? "Switch to Broadsheet Light Mode"
            : "Switch to Night Desk Dark Mode",
        hint: "THEME",
        keywords: "theme dark light mode toggle appearance",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          ),
        run: () => {
          toggleTheme();
          showToast(
            theme === "dark"
              ? "Switched to Broadsheet Light Mode"
              : "Switched to Night Desk Dark Mode"
          );
          setCommandOpen(false);
        },
      },
      {
        id: "action-github",
        group: "Quick Actions",
        label: "Open GitHub (@cosmasonyekwelu)",
        hint: "EXTERNAL ↗",
        keywords: "github code repos open source",
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          window.open(
            "https://github.com/cosmasonyekwelu",
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
      {
        id: "action-substack",
        group: "Quick Actions",
        label: "Open Substack Newsletter",
        hint: "EXTERNAL ↗",
        keywords: "substack blog essays newsletter",
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          window.open(
            "https://cosmasonyekwelu.substack.com",
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
    ];

    return [...actionItems, ...projectItems, ...navItems];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, pathname]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, commandOpen]);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(timer);
    }
  }, [commandOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setCommandOpen(false);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (event.key === "Enter" && filtered[selectedIndex]) {
        event.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, filtered, selectedIndex, setCommandOpen]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const existing = map.get(item.group) ?? [];
      existing.push(item);
      map.set(item.group, existing);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setCommandOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Desk Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-lg border border-border-strong bg-surface shadow-2xl"
          >
            {/* Command Input Header */}
            <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or action..."
                aria-label="Search commands"
                className="w-full bg-transparent font-mono text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <kbd className="rounded border border-hairline bg-elevated px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center font-mono text-xs text-ink-muted">
                  No desk commands matched &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map(([groupName, groupItems]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.15em] text-ink-muted uppercase">
                      {groupName}
                    </p>
                    {groupItems.map((item) => {
                      const flatIndex = filtered.findIndex(
                        (f) => f.id === item.id
                      );
                      const isActive = flatIndex === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIndex)}
                          onClick={item.run}
                          className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? "bg-elevated text-ink"
                              : "text-ink-secondary hover:bg-elevated/60 hover:text-ink"
                          }`}
                        >
                          <span className="flex items-center gap-3 text-sm font-medium">
                            <span
                              className={
                                isActive ? "text-accent" : "text-ink-muted"
                              }
                            >
                              {item.icon}
                            </span>
                            <span>{item.label}</span>
                          </span>
                          <span className="font-mono text-[10px] tracking-wider text-ink-muted">
                            {item.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-hairline bg-elevated/50 px-4 py-2 font-mono text-[10px] text-ink-muted">
              <span>↑↓ SELECT · ↵ EXECUTE</span>
              <span>CO // EXECUTION BLOTTER</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
