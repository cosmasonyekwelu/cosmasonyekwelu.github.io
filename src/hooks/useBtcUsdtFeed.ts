"use client";

import { useEffect, useState } from "react";

export interface LiveBtcMarket {
  price: number | null;
  change24h: number | null;
  high24h: number | null;
  low24h: number | null;
  source: string;
  direction: "up" | "down" | "flat";
  status: "loading" | "live" | "offline";
}

type Listener = (snapshot: LiveBtcMarket) => void;

const listeners = new Set<Listener>();
let currentState: LiveBtcMarket = {
  price: null,
  change24h: null,
  high24h: null,
  low24h: null,
  source: "SYNC",
  direction: "flat",
  status: "loading",
};

let pollTimer: number | null = null;
let started = false;

function notify(next: LiveBtcMarket) {
  currentState = next;
  listeners.forEach((listener) => listener(currentState));
}

function applyUpdate(
  nextPrice: number,
  change24h: number | null,
  high24h: number | null,
  low24h: number | null,
  source: string
) {
  if (!Number.isFinite(nextPrice) || nextPrice <= 0) return;
  const prev = currentState.price;
  const direction: "up" | "down" | "flat" =
    prev === null
      ? "flat"
      : nextPrice > prev
        ? "up"
        : nextPrice < prev
          ? "down"
          : currentState.direction;

  notify({
    price: nextPrice,
    change24h: change24h ?? currentState.change24h,
    high24h: high24h ?? currentState.high24h,
    low24h: low24h ?? currentState.low24h,
    source,
    direction,
    status: "live",
  });
}

async function fetchSnapshot() {
  try {
    const res = await fetch("/api/market", { cache: "no-store" });
    if (!res.ok) throw new Error("Market API unavailable");
    const json = await res.json();
    if (json?.ok && json?.data?.price) {
      applyUpdate(
        Number(json.data.price),
        json.data.change24h ?? null,
        json.data.high24h ?? null,
        json.data.low24h ?? null,
        String(json.data.source || "LIVE")
      );
    }
  } catch {
    if (currentState.price === null) {
      notify({
        ...currentState,
        status: "offline",
        source: "OFFLINE",
      });
    }
  }
}

function startFeed() {
  if (started || typeof window === "undefined") return;
  started = true;

  // Immediate live server-backed BTC/USDT snapshot (zero CORS / regional DNS issues)
  void fetchSnapshot();

  // Refresh cleanly every 12 seconds while tab is visible
  pollTimer = window.setInterval(() => {
    if (document.visibilityState === "visible") {
      void fetchSnapshot();
    }
  }, 12000);
}

function stopFeedIfUnused() {
  if (listeners.size > 0) return;
  started = false;
  if (pollTimer !== null) {
    window.clearInterval(pollTimer);
    pollTimer = null;
  }
}

export function useBtcUsdtFeed(): LiveBtcMarket {
  const [market, setMarket] = useState<LiveBtcMarket>(currentState);

  useEffect(() => {
    listeners.add(setMarket);
    setMarket(currentState);
    startFeed();

    return () => {
      listeners.delete(setMarket);
      stopFeedIfUnused();
    };
  }, []);

  return market;
}

export function formatUsdt(price: number, decimals = 2): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(price);
}
