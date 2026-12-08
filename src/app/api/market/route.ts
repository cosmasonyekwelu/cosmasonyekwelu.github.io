import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export interface MarketSnapshot {
  pair: "BTC/USDT";
  price: number;
  change24h: number | null;
  high24h: number | null;
  low24h: number | null;
  source: string;
  updatedAt: string;
}

// Short in-memory server cache (10s) to keep responses instant & avoid rate limits
let cachedSnapshot: { data: MarketSnapshot; expiresAt: number } | null = null;

async function fetchWithTimeout(url: string, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "User-Agent": "cosmasonyekwelu-portfolio/2.0",
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fromBitstamp(): Promise<MarketSnapshot> {
  const res = await fetchWithTimeout(
    "https://www.bitstamp.net/api/v2/ticker/btcusdt/"
  );
  if (!res.ok) throw new Error(`Bitstamp HTTP ${res.status}`);
  const data = await res.json();
  const price = Number(data?.last);
  const open = Number(data?.open);
  const high24h = Number(data?.high);
  const low24h = Number(data?.low);
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error("Invalid Bitstamp price");
  }
  const change24h =
    Number.isFinite(open) && open > 0 ? ((price - open) / open) * 100 : null;

  return {
    pair: "BTC/USDT",
    price,
    change24h,
    high24h: Number.isFinite(high24h) ? high24h : null,
    low24h: Number.isFinite(low24h) ? low24h : null,
    source: "BITSTAMP",
    updatedAt: new Date().toISOString(),
  };
}

async function fromBinanceVision(): Promise<MarketSnapshot> {
  const res = await fetchWithTimeout(
    "https://data-api.binance.vision/api/v3/ticker/24hr?symbol=BTCUSDT"
  );
  if (!res.ok) throw new Error(`Binance HTTP ${res.status}`);
  const data = await res.json();
  const price = Number(data?.lastPrice);
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error("Invalid Binance price");
  }
  const change24h = Number(data?.priceChangePercent);
  const high24h = Number(data?.highPrice);
  const low24h = Number(data?.lowPrice);

  return {
    pair: "BTC/USDT",
    price,
    change24h: Number.isFinite(change24h) ? change24h : null,
    high24h: Number.isFinite(high24h) ? high24h : null,
    low24h: Number.isFinite(low24h) ? low24h : null,
    source: "BINANCE",
    updatedAt: new Date().toISOString(),
  };
}

async function fromCoinGeckoUsdt(): Promise<MarketSnapshot> {
  const res = await fetchWithTimeout(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,tether&vs_currencies=usd&include_24hr_change=true"
  );
  if (!res.ok) throw new Error(`CoinGecko HTTP ${res.status}`);
  const json = await res.json();
  const btcUsd = Number(json?.bitcoin?.usd);
  const usdtUsd = Number(json?.tether?.usd) || 1;
  if (!Number.isFinite(btcUsd) || btcUsd <= 0) {
    throw new Error("Invalid CoinGecko price");
  }
  const price = btcUsd / usdtUsd;
  const change24h = Number(json?.bitcoin?.usd_24h_change);

  return {
    pair: "BTC/USDT",
    price,
    change24h: Number.isFinite(change24h) ? change24h : null,
    high24h: null,
    low24h: null,
    source: "COINGECKO",
    updatedAt: new Date().toISOString(),
  };
}

async function fromCoinPaprika(): Promise<MarketSnapshot> {
  const res = await fetchWithTimeout(
    "https://api.coinpaprika.com/v1/tickers/btc-bitcoin"
  );
  if (!res.ok) throw new Error(`CoinPaprika HTTP ${res.status}`);
  const json = await res.json();
  const quote = json?.quotes?.USD;
  const price = Number(quote?.price);
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error("Invalid CoinPaprika price");
  }
  const change24h = Number(quote?.percent_change_24h);

  return {
    pair: "BTC/USDT",
    price,
    change24h: Number.isFinite(change24h) ? change24h : null,
    high24h: null,
    low24h: null,
    source: "COINPAPRIKA",
    updatedAt: new Date().toISOString(),
  };
}

export async function GET() {
  const now = Date.now();
  if (cachedSnapshot && cachedSnapshot.expiresAt > now) {
    return NextResponse.json(
      { ok: true, data: cachedSnapshot.data },
      {
        headers: {
          "Cache-Control": "public, s-maxage=10, stale-while-revalidate=20",
        },
      }
    );
  }

  try {
    // Race all live providers concurrently so blocked/slow regional hosts never stall the feed
    const snapshot = await Promise.any([
      fromBitstamp(),
      fromBinanceVision(),
      fromCoinGeckoUsdt(),
      fromCoinPaprika(),
    ]);

    cachedSnapshot = {
      data: snapshot,
      expiresAt: now + 10_000,
    };

    return NextResponse.json(
      { ok: true, data: snapshot },
      {
        headers: {
          "Cache-Control": "public, s-maxage=10, stale-while-revalidate=20",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { ok: false, offline: true, error: "Market feeds temporarily unreachable" },
      { status: 200 }
    );
  }
}
