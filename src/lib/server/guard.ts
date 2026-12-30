import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

export function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

/** Limits repeat submissions. Memory is per server instance, so this slows abuse and does not replace a firewall. */
export function tooMany(request: Request, form: string, limit = 5) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const key = `${form}:${clientIp(request)}`;
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > limit;
}

/** True when a hidden field was filled in, or the form was sent faster than a person could. */
export function looksAutomated(trap: unknown, elapsed: unknown, minimumMs = 1500) {
  if (typeof trap === "string" && trap.trim()) return true;
  const time = Number(elapsed);
  return Number.isFinite(time) && time >= 0 && time < minimumMs;
}
