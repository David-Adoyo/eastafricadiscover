"use client";

import type { ReactNode } from "react";
import type { FormState } from "@/app/actions";

export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FieldError({ state, name }: { state: FormState; name: string }) {
  if (state.status !== "error" || !state.fieldErrors?.[name]) return null;
  return (
    <p id={`${name}-error`} className="mt-1 text-sm font-medium text-ochre-deep">
      {state.fieldErrors[name][0]}
    </p>
  );
}

export function FormResult({ state, dark = false }: { state: FormState; dark?: boolean }) {
  if (state.status === "idle") return null;
  const base = dark ? "border-ivory/40 text-ivory" : "border-charcoal/20";
  return (
    <div role="status" aria-live="polite" className={`mt-6 border-l-4 p-4 text-sm ${base} ${state.status === "stored" ? "border-l-acacia" : "border-l-ochre"}`}>
      {state.status === "stored" && <p>Thank you — we have received it. Your reference is <strong>{state.reference}</strong>.</p>}
      {state.status === "not-stored" && <p>{state.message}</p>}
      {state.status === "error" && <p>{state.message}</p>}
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold">{label}</span>
      {hint && <span className="mt-0.5 block text-xs text-ink-soft">{hint}</span>}
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

export const inputCls =
  "w-full rounded-lg border border-line bg-ivory px-4 py-3 text-base outline-none transition focus:border-charcoal focus:ring-2 focus:ring-teal/30";

export function Chip({ name, value, label, defaultChecked }: { name: string; value: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="cursor-pointer">
      <input type="checkbox" name={name} value={value} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm transition peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:ring-2 peer-focus-visible:ring-teal">
        {label}
      </span>
    </label>
  );
}

export function Radio({ name, value, label, defaultChecked }: { name: string; value: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} value={value} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm transition peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:ring-2 peer-focus-visible:ring-teal">
        {label}
      </span>
    </label>
  );
}
