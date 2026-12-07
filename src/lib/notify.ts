import "server-only";

/**
 * Emails the team about a new lead via Resend — only when RESEND_API_KEY,
 * LEADS_NOTIFY_EMAIL and LEADS_FROM_EMAIL are set (the "from" domain must be
 * verified in Resend). Off by default; nothing is sent without configuration.
 */
const TITLES: Record<string, string> = {
  trip_requests: "New trip brief",
  provider_applications: "New partner registration",
  newsletter_signups: "New newsletter sign-up",
};

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function render(value: unknown): string {
  if (Array.isArray(value)) {
    if (value.length && typeof value[0] === "object") return value.map((v) => `<pre style="white-space:pre-wrap">${esc(JSON.stringify(v, null, 2))}</pre>`).join("");
    return esc(value.join(", "));
  }
  return esc(String(value ?? ""));
}

export function notifyConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.LEADS_NOTIFY_EMAIL && process.env.LEADS_FROM_EMAIL);
}

export async function notifyTeam(table: string, reference: string, row: Record<string, unknown>): Promise<boolean> {
  if (!notifyConfigured()) return false;
  const rows = Object.entries(row)
    .filter(([k]) => !["consent", "commissionAccepted"].includes(k))
    .map(([k, v]) => `<tr><th align="left" style="padding:4px 12px 4px 0;vertical-align:top">${esc(k)}</th><td style="padding:4px 0">${render(v)}</td></tr>`)
    .join("");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEADS_FROM_EMAIL,
        to: process.env.LEADS_NOTIFY_EMAIL!.split(",").map((s) => s.trim()),
        reply_to: typeof row.email === "string" ? row.email : undefined,
        subject: `${TITLES[table] ?? "New submission"} · ${reference}`,
        html: `<h2>${TITLES[table] ?? "New submission"} — ${esc(reference)}</h2><table>${rows}</table>`,
      }),
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function newReference() {
  return Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
}
