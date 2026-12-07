"use client";

import { useActionState } from "react";
import { submitPartnerApplication, type FormState } from "@/app/actions";
import { Arrow } from "../ui";
import { Chip, Field, FieldError, FormResult, Honeypot, inputCls, Radio } from "./shared";

const CATEGORIES = [
  "Safari operator",
  "Lodge or camp",
  "Gorilla / primate trekking",
  "Mountain trekking",
  "Beach & island experiences",
  "Cultural & community tourism",
  "Transfers & transport",
  "Photography",
  "Celebration planning",
  "Wellness",
];

export function PartnerForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitPartnerApplication, { status: "idle" });
  return (
    <form action={action} className="relative grid gap-8" noValidate>
      <Honeypot />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Registered legal name">
          <input name="legalName" className={inputCls} autoComplete="organization" />
          <FieldError state={state} name="legalName" />
        </Field>
        <Field label="Trading name" hint="Optional">
          <input name="tradingName" className={inputCls} />
        </Field>
      </div>
      <div>
        <p className="text-sm font-semibold">You are a…</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Radio name="entityType" value="company" label="Registered company" defaultChecked />
          <Radio name="entityType" value="sole-proprietor" label="Sole proprietor" />
          <Radio name="entityType" value="community-organisation" label="Community organisation" />
          <Radio name="entityType" value="specialist" label="Independent specialist" />
          <Radio name="entityType" value="celebration-professional" label="Celebration professional" />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Contact name">
          <input name="contactName" className={inputCls} autoComplete="name" />
          <FieldError state={state} name="contactName" />
        </Field>
        <Field label="Email">
          <input name="email" type="email" className={inputCls} autoComplete="email" />
          <FieldError state={state} name="email" />
        </Field>
        <Field label="Phone or WhatsApp">
          <input name="phone" type="tel" className={inputCls} autoComplete="tel" />
          <FieldError state={state} name="phone" />
        </Field>
      </div>
      <div>
        <p className="text-sm font-semibold">Where do you operate?</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {["kenya", "tanzania", "zanzibar", "uganda", "rwanda"].map((m) => (
            <Chip key={m} name="markets" value={m} label={m[0].toUpperCase() + m.slice(1)} />
          ))}
        </div>
        <FieldError state={state} name="markets" />
      </div>
      <div>
        <p className="text-sm font-semibold">What do you offer?</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {CATEGORIES.map((c) => (
            <Chip key={c} name="categories" value={c} label={c} />
          ))}
        </div>
        <FieldError state={state} name="categories" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Licence numbers" hint="e.g. Kenya TRA, Tanzania TALA, Uganda UTB, Rwanda RDB — we verify every one">
          <textarea name="licenceNumbers" rows={3} className={inputCls} />
        </Field>
        <Field label="Association memberships" hint="Optional — e.g. KATO, TATO, AUTO, RTTA">
          <textarea name="associations" rows={3} className={inputCls} />
        </Field>
      </div>
      <Field label="Website" hint="Optional">
        <input name="website" className={inputCls} inputMode="url" />
      </Field>
      <Field label="Tell us about your business" hint="What you do best, who your guides are, how long you've operated">
        <textarea name="about" rows={6} className={inputCls} />
        <FieldError state={state} name="about" />
      </Field>
      <label className="flex max-w-3xl items-start gap-3 text-sm">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-charcoal" />
        <span>
          I confirm the information is accurate, that I am authorised to apply on behalf of this business, and that I understand every licence, insurance
          policy and reference will be independently checked before any listing goes live.
        </span>
      </label>
      <FieldError state={state} name="consent" />
      <div>
        <button type="submit" disabled={pending} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ochre-deep px-6 text-sm font-semibold text-ivory hover:bg-charcoal disabled:opacity-60">
          {pending ? "Sending…" : "Submit application"} <Arrow className="h-4 w-4" />
        </button>
        <FormResult state={state} />
      </div>
    </form>
  );
}
