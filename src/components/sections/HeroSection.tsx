"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Command,
  Copy,
  Play,
  Terminal,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { Magnetic } from "@/components/ui/MagneticButton";
import { useDeskUI } from "@/components/providers/ThemeProvider";
import { formatUsdt, useBtcUsdtFeed } from "@/hooks/useBtcUsdtFeed";

function DepthSignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerX = useRef(0.5);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frameId = 0;
    let tick = 0;
    let isVisible = true;
    let lastDrawTime = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let palette = {
      accent: "#00e58b",
      hairline: "#232833",
      amber: "#f5a623",
    };

    const syncThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      palette = {
        accent: styles.getPropertyValue("--accent").trim() || "#00e58b",
        hairline:
          styles.getPropertyValue("--border-hairline").trim() || "#232833",
        amber: styles.getPropertyValue("--signal-amber").trim() || "#f5a623",
      };
    };

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (width > 0 && height > 0) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
    };

    const renderFrame = () => {
      if (width <= 0 || height <= 0) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle horizontal reference lines
      ctx.strokeStyle = palette.hairline;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        const y = (height / 4) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Order-depth bid/ask stepped bars
      const bars = 24;
      const barW = width / bars;
      for (let i = 0; i < bars; i++) {
        const norm = i / bars;
        const wave =
          Math.sin(norm * 6.5 + tick * 0.04 + pointerX.current * 2.2) * 0.5 +
          0.5;
        const barH = 10 + wave * (height * 0.34);
        ctx.fillStyle =
          i % 7 === 0 ? `${palette.amber}22` : `${palette.accent}18`;
        ctx.fillRect(i * barW + 2, height - barH, Math.max(2, barW - 4), barH);
      }

      // Primary execution telemetry line
      ctx.beginPath();
      const points = 48;
      for (let i = 0; i <= points; i++) {
        const x = (i / points) * width;
        const progress = i / points;
        const primaryWave =
          Math.sin(progress * 7.2 + tick * 0.055) * 15 +
          Math.cos(progress * 15 - tick * 0.03 + pointerX.current * 3) * 6;
        const trend = (0.58 - progress * 0.24) * height;
        const y = Math.max(14, Math.min(height - 14, trend + primaryWave));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Secondary reference curve
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const x = (i / points) * width;
        const progress = i / points;
        const y =
          (0.68 - progress * 0.14) * height +
          Math.sin(progress * 5 + tick * 0.028 + 1.4) * 10;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `${palette.amber}99`;
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Live terminal cursor dot at right edge
      const endY =
        (0.58 - 0.24) * height +
        Math.sin(7.2 + tick * 0.055) * 15 +
        Math.cos(15 - tick * 0.03 + pointerX.current * 3) * 6;
      const clampedEndY = Math.max(14, Math.min(height - 14, endY));

      ctx.beginPath();
      ctx.arc(width - 6, clampedEndY, 4, 0, Math.PI * 2);
      ctx.fillStyle = palette.accent;
      ctx.fill();

      ctx.restore();
    };

    const loop = (now: number) => {
      if (!isVisible) return;
      // Smooth ~24fps cadence avoids main-thread contention while staying visually fluid
      if (now - lastDrawTime >= 42) {
        lastDrawTime = now;
        tick += 1;
        renderFrame();
      }
      frameId = window.requestAnimationFrame(loop);
    };

    syncThemeColors();
    syncSize();
    renderFrame();

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      renderFrame();
    });
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      syncThemeColors();
      renderFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !reducedMotion) {
          window.cancelAnimationFrame(frameId);
          frameId = window.requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(canvas);

    if (!reducedMotion) {
      frameId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerX.current = (e.clientX - rect.left) / Math.max(1, rect.width);
      }}
      aria-label="Live execution signal and liquidity depth visualization"
      className="h-32 w-full rounded border border-hairline bg-canvas/85 sm:h-36"
    />
  );
}

export function HeroSection() {
  const { setCommandOpen, showToast } = useDeskUI();
  const market = useBtcUsdtFeed();

  const formattedPrice =
    market.price !== null
      ? `$${formatUsdt(market.price, 2)}`
      : market.status === "offline"
        ? "OFFLINE"
        : "SYNCING...";

  const changeLabel =
    market.change24h !== null
      ? `${market.change24h >= 0 ? "+" : ""}${market.change24h.toFixed(2)}%`
      : null;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
    showToast(`Copied ${siteConfig.email} to clipboard`);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-hairline desk-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Identity & Positioning (SSR-immediate LCP, zero opacity-0 delay) */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-accent/35 bg-accent-soft px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>FULL-STACK ENGINEER · AI AUTOMATION · OTC TRADER</span>
            </div>

            <h1 className="font-display text-[2.85rem] font-extrabold leading-[0.96] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[4.6rem]">
              Cosmas
              <br />
              Onyekwelu<span className="text-accent">.</span>
            </h1>

            <p className="mt-6 max-w-2xl font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
              {siteConfig.headline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
              {siteConfig.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-accent-ink uppercase transition-transform hover:-translate-y-0.5"
                >
                  <span>View Selected Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-ink uppercase transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Get In Touch</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="inline-flex items-center gap-2 rounded-md px-3 py-3 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
              >
                <Command className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Press ⌘K</span>
              </button>
            </div>
          </div>

          {/* Right Column: Live Execution Desk Telemetry Console */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-hairline bg-surface shadow-2xl">
              {/* Console Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-elevated/60 px-4 py-2.5 font-mono text-[11px]">
                <span className="flex items-center gap-2 font-semibold text-ink">
                  <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  DESK_TELEMETRY // 01
                </span>
                <span className="flex items-center gap-2 text-ink-secondary">
                  <span>BTC/USDT</span>
                  <span
                    className={`font-semibold transition-colors ${
                      market.direction === "up"
                        ? "text-accent"
                        : market.direction === "down"
                          ? "text-danger"
                          : "text-ink"
                    }`}
                  >
                    {formattedPrice}
                  </span>
                  {changeLabel && (
                    <span
                      className={`text-[10px] font-semibold ${
                        (market.change24h ?? 0) >= 0
                          ? "text-accent"
                          : "text-danger"
                      }`}
                    >
                      {changeLabel}
                    </span>
                  )}
                  <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[9px] text-accent">
                    {market.status === "live" ? market.source : market.status.toUpperCase()}
                  </span>
                </span>
              </div>

              <div className="space-y-4 p-4">
                {/* Interactive Live Signal Canvas */}
                <DepthSignalCanvas />

                {/* Status Row */}
                <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="rounded border border-hairline bg-canvas/70 p-2.5">
                    <p className="text-[10px] text-ink-muted">AVAILABILITY</p>
                    <p className="mt-1 flex items-center gap-1.5 font-semibold text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      OPEN FOR WORK
                    </p>
                  </div>
                  <div className="rounded border border-hairline bg-canvas/70 p-2.5">
                    <p className="text-[10px] text-ink-muted">PRIMARY LEAN</p>
                    <p className="mt-1 font-semibold text-ink">
                      Backend + AI Ops
                    </p>
                  </div>
                </div>

                {/* Interactive Quick Commands */}
                <div className="space-y-1.5 border-t border-hairline pt-3 font-mono text-xs">
                  <p className="text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    QUICK COMMANDS
                  </p>
                  <a
                    href="#capabilities"
                    data-cursor="run"
                    className="flex items-center justify-between rounded border border-hairline bg-canvas/60 px-3 py-2 text-ink-secondary transition-colors hover:border-accent/60 hover:text-ink"
                  >
                    <span className="truncate">
                      <span className="text-accent">&gt;</span> run ai-workflow-simulator
                    </span>
                    <Play className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  </a>
                  <Link
                    href="/work/zura-crm"
                    data-cursor="inspect"
                    className="flex items-center justify-between rounded border border-hairline bg-canvas/60 px-3 py-2 text-ink-secondary transition-colors hover:border-accent/60 hover:text-ink"
                  >
                    <span className="truncate">
                      <span className="text-accent">&gt;</span> inspect case-study/zura-crm
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex w-full items-center justify-between rounded border border-hairline bg-canvas/60 px-3 py-2 text-left text-ink-secondary transition-colors hover:border-accent/60 hover:text-ink"
                  >
                    <span className="truncate">
                      <span className="text-accent">&gt;</span> copy {siteConfig.email}
                    </span>
                    <Copy className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grounded Proof Strip (replaces filler vanity counters) */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.proofBar.map((item) => (
            <div key={item.label} className="bg-surface px-4 py-3.5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                {item.label}
              </p>
              <p className="mt-1 font-mono text-xs font-semibold text-ink sm:text-sm">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Live Desk Capability Ticker Marquee */}
      <div
        aria-label="Core disciplines ticker"
        className="overflow-hidden border-t border-hairline bg-surface/90 py-3"
      >
        <div className="animate-desk-marquee flex items-center gap-8 font-mono text-xs tracking-[0.14em] text-ink-secondary uppercase">
          {[...siteConfig.tickerItems, ...siteConfig.tickerItems].map(
            (label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="inline-flex shrink-0 items-center gap-3"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>{label}</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
