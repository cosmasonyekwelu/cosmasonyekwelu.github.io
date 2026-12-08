"use client";

import React from "react";
import type { ProjectVisualVariant } from "@/data/projects";
import { formatUsdt, useBtcUsdtFeed } from "@/hooks/useBtcUsdtFeed";

export function ProjectVisualPlate({
  variant,
  compact = false,
}: {
  variant: ProjectVisualVariant;
  compact?: boolean;
}) {
  const market = useBtcUsdtFeed();
  const heightClass = compact ? "min-h-[210px]" : "min-h-[280px] sm:min-h-[320px]";

  if (variant === "crm") {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-md border border-hairline bg-canvas p-4 font-mono text-xs ${heightClass}`}
      >
        <div className="flex items-center justify-between border-b border-hairline pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-semibold text-ink">ZURA_CRM // PIPELINE</span>
          </div>
          <span className="rounded bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
            JWT · RBAC: ADMIN
          </span>
        </div>

        <div className="my-4 grid grid-cols-3 gap-2.5">
          {[
            {
              stage: "NEW",
              count: "04",
              cards: ["Kora Freight NG", "Apex Imports"],
              accent: false,
            },
            {
              stage: "SUBSCRIBED",
              count: "09",
              cards: ["Lagos ColdChain", "Verve Supply Co"],
              accent: true,
            },
            {
              stage: "FORMER",
              count: "02",
              cards: ["Delta Retail"],
              accent: false,
            },
          ].map((col) => (
            <div
              key={col.stage}
              className="rounded border border-hairline bg-surface p-2.5"
            >
              <div className="mb-2 flex items-center justify-between text-[10px]">
                <span className={col.accent ? "text-accent font-semibold" : "text-ink-muted"}>
                  {col.stage}
                </span>
                <span className="text-ink-secondary">{col.count}</span>
              </div>
              <div className="space-y-1.5">
                {col.cards.map((name) => (
                  <div
                    key={name}
                    className="rounded border border-hairline/80 bg-elevated px-2 py-1.5 text-[10px] text-ink"
                  >
                    {name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-hairline pt-2.5 text-[10px] text-ink-muted">
          <span>POST /api/v1/deals/stage → 200 OK</span>
          <span className="text-accent">MONGODB SYNCED</span>
        </div>
      </div>
    );
  }

  if (variant === "btc") {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-md border border-hairline bg-canvas p-4 font-mono text-xs ${heightClass}`}
      >
        <div className="flex items-center justify-between border-b border-hairline pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-signal" />
            <span className="font-semibold text-ink">BTC_RECEIPT // ON-CHAIN</span>
          </div>
          <span className="rounded bg-amber-soft px-2 py-0.5 text-[10px] text-amber-signal">
            6 CONFS · MAINNET
          </span>
        </div>

        <div className="my-4 grid gap-3 sm:grid-cols-12">
          <div className="rounded border border-hairline bg-surface p-3 sm:col-span-7">
            <p className="text-[10px] text-ink-muted">CONFIRMED TRANSFER</p>
            <p className="mt-1 font-display text-2xl font-bold text-ink">
              0.42500 BTC
            </p>
            <p className="mt-0.5 text-[11px] text-accent">
              {market.price !== null
                ? `≈ $${formatUsdt(market.price * 0.425, 2)} USDT (live spot)`
                : "Resolving live BTC/USDT spot..."}
            </p>
            <div className="mt-3 space-y-1 border-t border-hairline pt-2 text-[10px] text-ink-secondary">
              <div className="flex justify-between">
                <span>TXID</span>
                <span className="text-ink">8f3c...a91d</span>
              </div>
              <div className="flex justify-between">
                <span>SOURCE</span>
                <span className="text-ink">Blockchain.com API</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded border border-hairline bg-surface p-3 sm:col-span-5">
            <p className="text-[10px] text-ink-muted">EXPORT ENGINE</p>
            <div className="my-2 space-y-1.5 text-[10px]">
              <div className="rounded bg-elevated px-2 py-1 text-ink">
                Frame: Mobile Device
              </div>
              <div className="rounded bg-elevated px-2 py-1 text-ink">
                Lib: html-to-image
              </div>
            </div>
            <span className="inline-flex items-center justify-center rounded bg-accent px-2 py-1 text-[10px] font-semibold text-accent-ink">
              EXPORT PNG 1080px
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-hairline pt-2.5 text-[10px] text-ink-muted">
          <span>CLIENT-SIDE RASTERIZATION</span>
          <span className="text-accent">ZERO SERVER LATENCY</span>
        </div>
      </div>
    );
  }

  if (variant === "social") {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-md border border-hairline bg-canvas p-4 font-mono text-xs ${heightClass}`}
      >
        <div className="flex items-center justify-between border-b border-hairline pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-semibold text-ink">TWITTERPLUS // SOCKET.IO</span>
          </div>
          <span className="rounded bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
            WS CONNECTED
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          {[
            {
              event: "dm:receive",
              detail: "Room user_912 -> instant push delivered (24ms)",
              status: "LIVE",
            },
            {
              event: "post:retweet",
              detail: "Optimistic feed count + MongoDB graph sync",
              status: "OK",
            },
            {
              event: "notify:mention",
              detail: "Hashtag index #buildinpublic matched · 3 subscribers",
              status: "PUSH",
            },
          ].map((row) => (
            <div
              key={row.event}
              className="flex items-center justify-between gap-3 rounded border border-hairline bg-surface px-3 py-2"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-ink">{row.event}</p>
                <p className="truncate text-[10px] text-ink-secondary">
                  {row.detail}
                </p>
              </div>
              <span className="shrink-0 rounded border border-accent/30 bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-hairline pt-2.5 text-[10px] text-ink-muted">
          <span>MERN · JWT ROOMS · MEDIA UPLOAD</span>
          <span className="text-accent">REAL-TIME STREAM</span>
        </div>
      </div>
    );
  }

  if (variant === "ai-agent") {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-md border border-dashed border-amber-signal/50 bg-canvas p-4 font-mono text-xs ${heightClass}`}
      >
        <div className="flex items-center justify-between border-b border-hairline pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-signal" />
            <span className="font-semibold text-ink">AI_AGENT_SLOT // 04</span>
          </div>
          <span className="rounded bg-amber-soft px-2 py-0.5 text-[10px] text-amber-signal">
            OPEN SLOT
          </span>
        </div>

        <div className="my-4 grid grid-cols-3 items-center gap-2">
          <div className="rounded border border-hairline bg-surface p-2.5 text-center">
            <p className="text-[10px] text-ink-muted">01 TRIGGER</p>
            <p className="mt-1 text-[11px] font-semibold text-ink">Webhook</p>
          </div>
          <div className="rounded border border-accent/40 bg-accent-soft p-2.5 text-center">
            <p className="text-[10px] text-accent">02 AGENT</p>
            <p className="mt-1 text-[11px] font-semibold text-ink">Claude + n8n</p>
          </div>
          <div className="rounded border border-hairline bg-surface p-2.5 text-center">
            <p className="text-[10px] text-ink-muted">03 ACTION</p>
            <p className="mt-1 text-[11px] font-semibold text-ink">CRM Sync</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-hairline pt-2.5 text-[10px] text-ink-muted">
          <span>EDIT src/data/projects.ts TO PUBLISH</span>
          <span className="text-amber-signal">SLOT READY</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-md border border-dashed border-amber-signal/50 bg-canvas p-4 font-mono text-xs ${heightClass}`}
    >
      <div className="flex items-center justify-between border-b border-hairline pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-signal" />
          <span className="font-semibold text-ink">OTC_AGENT_SLOT // 05</span>
        </div>
        <span className="rounded bg-amber-soft px-2 py-0.5 text-[10px] text-amber-signal">
          OPEN SLOT
        </span>
      </div>

      <div className="my-4 space-y-2">
        <div className="flex items-center justify-between rounded border border-hairline bg-surface px-3 py-2 text-[11px]">
          <span className="text-ink-secondary">SPREAD MONITOR</span>
          <span className="text-accent">WS + REDIS READY</span>
        </div>
        <div className="flex items-center justify-between rounded border border-hairline bg-surface px-3 py-2 text-[11px]">
          <span className="text-ink-secondary">RISK & QUOTE BOT</span>
          <span className="text-amber-signal">AWAITING RELEASE</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-hairline pt-2.5 text-[10px] text-ink-muted">
        <span>EDIT src/data/projects.ts TO PUBLISH</span>
        <span className="text-amber-signal">SLOT READY</span>
      </div>
    </div>
  );
}
