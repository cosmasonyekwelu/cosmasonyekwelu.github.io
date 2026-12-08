interface RateEntry {
  timestamps: number[];
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5;

const store = new Map<string, RateEntry>();

export function checkRateLimit(identifier: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const entry = store.get(identifier) ?? { timestamps: [] };

  const recent = entry.timestamps.filter((ts) => now - ts < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000)
    );
    store.set(identifier, { timestamps: recent });
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  store.set(identifier, { timestamps: recent });

  // Prevent unbounded growth on long-lived instances
  if (store.size > 500) {
    for (const [key, value] of store.entries()) {
      const valid = value.timestamps.filter((ts) => now - ts < WINDOW_MS);
      if (valid.length === 0) {
        store.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
