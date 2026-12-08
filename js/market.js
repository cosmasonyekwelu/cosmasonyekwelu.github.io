/**
 * Live CORS-friendly BTC/USDT Market Feed (Static Browser-Native)
 * Concurrently races unrestricted wildcard-CORS endpoints
 * (CoinGecko BTC/USDT ratio & CoinPaprika).
 * Never displays a stale hardcoded fallback price if offline.
 */

import { formatUsdt } from "./utils.js";

const subscribers = new Set();

let marketState = {
  price: null,
  change24h: null,
  source: "SYNC",
  direction: "flat",
  status: "loading",
};

export function getMarketState() {
  return marketState;
}

export function subscribeMarket(callback) {
  subscribers.add(callback);
  callback(marketState);
  return () => subscribers.delete(callback);
}

function broadcast(next) {
  marketState = next;
  subscribers.forEach((fn) => fn(marketState));
}

async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    window.clearTimeout(timer);
  }
}

async function fromCoinGeckoUsdt() {
  const data = await fetchJsonWithTimeout(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,tether&vs_currencies=usd&include_24hr_change=true"
  );
  const btcUsd = Number(data?.bitcoin?.usd);
  const usdtUsd = Number(data?.tether?.usd) || 1;
  if (!Number.isFinite(btcUsd) || btcUsd <= 0) throw new Error("Invalid CoinGecko");
  const change24h = Number(data?.bitcoin?.usd_24h_change);
  return {
    price: btcUsd / usdtUsd,
    change24h: Number.isFinite(change24h) ? change24h : null,
    source: "COINGECKO",
  };
}

async function fromCoinPaprika() {
  const data = await fetchJsonWithTimeout(
    "https://api.coinpaprika.com/v1/tickers/btc-bitcoin"
  );
  const quote = data?.quotes?.USD;
  const price = Number(quote?.price);
  if (!Number.isFinite(price) || price <= 0) throw new Error("Invalid CoinPaprika");
  const change24h = Number(quote?.percent_change_24h);
  return {
    price,
    change24h: Number.isFinite(change24h) ? change24h : null,
    source: "COINPAPRIKA",
  };
}

async function pollMarket() {
  // Primary: CoinPaprika (reliable wildcard CORS, no aggressive 429 CORS drops)
  // Secondary fallback: CoinGecko BTC/USDT ratio
  const providers = [fromCoinPaprika, fromCoinGeckoUsdt];

  for (const provider of providers) {
    try {
      const result = await provider();
      const prev = marketState.price;
      const direction =
        prev === null
          ? "flat"
          : result.price > prev
            ? "up"
            : result.price < prev
              ? "down"
              : marketState.direction;

      broadcast({
        price: result.price,
        change24h: result.change24h,
        source: result.source,
        direction,
        status: "live",
      });
      return;
    } catch {
      // Try next provider silently
    }
  }

  if (marketState.price === null) {
    broadcast({
      ...marketState,
      status: "offline",
      source: "OFFLINE",
    });
  }
}

function updateHeroTickerDom(state) {
  const priceEl = document.getElementById("heroMarketPrice");
  const changeEl = document.getElementById("heroMarketChange");
  const sourceEl = document.getElementById("heroMarketSource");
  if (!priceEl || !sourceEl) return;

  priceEl.classList.remove("is-up", "is-down");
  if (state.status === "live" && state.price !== null) {
    priceEl.textContent = `$${formatUsdt(state.price, 2)}`;
    if (state.direction === "up") priceEl.classList.add("is-up");
    if (state.direction === "down") priceEl.classList.add("is-down");
    sourceEl.textContent = state.source;
  } else if (state.status === "offline") {
    priceEl.textContent = "OFFLINE";
    sourceEl.textContent = "OFFLINE";
  } else {
    priceEl.textContent = "SYNCING...";
    sourceEl.textContent = "SYNC";
  }

  if (changeEl) {
    if (state.change24h !== null) {
      const sign = state.change24h >= 0 ? "+" : "";
      changeEl.textContent = `${sign}${state.change24h.toFixed(2)}%`;
      changeEl.classList.toggle("is-up", state.change24h >= 0);
      changeEl.classList.toggle("is-down", state.change24h < 0);
      changeEl.hidden = false;
    } else {
      changeEl.hidden = true;
    }
  }
}

export function initMarketFeed() {
  subscribeMarket(updateHeroTickerDom);
  void pollMarket();

  window.setInterval(() => {
    if (document.visibilityState === "visible") {
      void pollMarket();
    }
  }, 30000);
}
