"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { commission } from "@/config/site";
import { rateLimited, storeLead } from "@/lib/leads";
import { newReference, notifyTeam } from "@/lib/notify";
import { newsletterSchema, partnerSchema, tripRequestSchema } from "@/lib/schemas";

export type FormState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> }
  | { status: "stored"; reference: string }
  | { status: "not-stored"; message: string };

const ARRAY_FIELDS = new Set(["markets", "interests", "categories"]);

function toObject(fd: FormData) {
  const o: Record<string, unknown> = {};
  for (const [k, v] of fd.entries()) {
    if (k.startsWith("$")) continue;
    if (ARRAY_FIELDS.has(k)) o[k] = [...((o[k] as string[]) ?? []), v];
    else o[k] = v;
  }
  for (const k of ARRAY_FIELDS) if (!(k in o)) o[k] = [];
  return o;
}

async function guard(fd: FormData): Promise<FormState | null> {
  // Honeypot: real people never fill this hidden field.
  if (String(fd.get("company_website") ?? "").length > 0) return { status: "error", message: "Submission rejected." };
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return { status: "error", message: "Too many submissions. Please try again in a few minutes." };
  return null;
}

async function handle<T extends z.ZodTypeAny>(
  schema: T,
  table: Parameters<typeof storeLead>[0],
  fd: FormData,
  extra: Record<string, unknown> = {},
): Promise<FormState> {
  const blocked = await guard(fd);
  if (blocked) return blocked;
  const obj = toObject(fd);
  delete obj.company_website;
  const parsed = schema.safeParse(obj);
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors as Record<string, string[]> };
  }
  const row = { ...(parsed.data as object), ...extra, submitted_at: new Date().toISOString() } as Record<string, unknown>;
  const result = await storeLead(table, row);
  const reference = result.stored ? result.reference : newReference();
  // Team notification by email (if configured) — also the pre-database way to receive leads.
  const notified = await notifyTeam(table, reference, row);
  if (result.stored || notified) return { status: "stored", reference };
  return {
    status: "not-stored",
    message:
      "Your details are valid, but this preview site is not yet connected to our database, so nothing was saved or sent. Please don't rely on this form until launch.",
  };
}

export async function submitTripRequest(_: FormState, fd: FormData) {
  return handle(tripRequestSchema, "trip_requests", fd);
}
export async function submitPartnerApplication(_: FormState, fd: FormData) {
  // Record the commission rate the partner accepted at the time of applying.
  return handle(partnerSchema, "provider_applications", fd, { commissionPercent: commission.percent });
}
export async function submitNewsletter(_: FormState, fd: FormData) {
  return handle(newsletterSchema, "newsletter_signups", fd);
}
