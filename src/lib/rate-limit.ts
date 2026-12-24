/**
 * Small in-memory rate limiter for the enquiry form. It protects a single
 * server instance; behind several instances or serverless functions each
 * instance keeps its own count (see README, "Spam protection").
 *
 * Only recent submission times are kept, keyed by IP address, and entries are
 * removed once they fall outside the window.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const SWEEP_EVERY_MS = 60 * 1000;
const hits = new Map<string, number[]>();
let lastSweep = 0;

function sweep(now: number) {
  if (now - lastSweep < SWEEP_EVERY_MS) return;
  lastSweep = now;
  for (const [key, times] of hits) {
    if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
}

// Sweep on a timer too, so entries do not linger while no one submits a form.
// unref() lets the process exit normally during builds and tests.
const timer = setInterval(() => sweep(Date.now()), SWEEP_EVERY_MS);
timer.unref?.();

export function rateLimit(key: string, now = Date.now()) {
  sweep(now);
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return { allowed: false, retryAfterMinutes: Math.ceil((WINDOW_MS - (now - recent[0])) / 60000) };
  }
  recent.push(now);
  hits.set(key, recent);
  return { allowed: true, retryAfterMinutes: 0 };
}

/** For tests: forget all recorded submissions. */
export function resetRateLimit() {
  hits.clear();
  lastSweep = 0;
}
