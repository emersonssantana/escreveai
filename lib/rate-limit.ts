const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 10;
const MAX_TRACKED_IPS = 5000;

const hits = new Map<string, number[]>();

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

/**
 * Limite simples em memória, por instância. Suficiente para demos e
 * ambientes de instância única; em serverless o estado zera no cold start.
 */
export function checkRateLimit(
  key: string,
  limit = MAX_REQUESTS,
  windowMs = WINDOW_MS,
): RateLimitResult {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter(
    (timestamp) => now - timestamp < windowMs,
  );

  if (recent.length >= limit) {
    hits.set(key, recent);
    const oldest = recent[0] ?? now;
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000)),
    };
  }

  recent.push(now);
  hits.set(key, recent);

  if (hits.size > MAX_TRACKED_IPS) {
    for (const [entryKey, timestamps] of hits) {
      const lastHit = timestamps[timestamps.length - 1] ?? 0;
      if (now - lastHit >= windowMs) {
        hits.delete(entryKey);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
