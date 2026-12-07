import "server-only";

/**
 * Persists form submissions to Supabase (PostgREST) when the database is
 * configured. Without configuration nothing is stored and the caller is told
 * so honestly — we never pretend a request was received.
 */
export type StoreResult = { stored: true; reference: string } | { stored: false; reason: string };

export async function storeLead(table: "trip_requests" | "provider_applications" | "newsletter_signups", row: Record<string, unknown>): Promise<StoreResult> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { stored: false, reason: "not-configured" };
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) return { stored: false, reason: `database-error-${res.status}` };
  const [created] = (await res.json()) as { id: string; reference?: string }[];
  return { stored: true, reference: created.reference ?? created.id };
}

/** Very small in-memory rate limiter (per server instance). Replace with a shared store in production. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(key, arr);
  return arr.length > max;
}
