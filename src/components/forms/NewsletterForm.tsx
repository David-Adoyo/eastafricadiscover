"use client";

import { useActionState } from "react";
import { submitNewsletter, type FormState } from "@/app/actions";
import { FieldError, FormResult, Honeypot } from "./shared";

export function NewsletterForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(submitNewsletter, { status: "idle" });
  return (
    <form action={action} className="relative mt-6" noValidate>
      <Honeypot />
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="Your email address"
            aria-describedby="email-error"
            className="min-h-12 w-full rounded-full border border-ivory/40 bg-transparent px-5 text-ivory placeholder:text-ivory/60 outline-none focus:border-ivory"
          />
        </label>
        <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-ivory px-6 text-sm font-semibold text-charcoal hover:bg-sand disabled:opacity-60">
          {pending ? "Sending…" : "Subscribe"}
        </button>
      </div>
      <FieldError state={state} name="email" />
      <label className="mt-4 flex items-start gap-3 text-sm text-ivory/85">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-ivory" />
        <span>I agree to receive occasional inspiration emails and can unsubscribe at any time. See our privacy notice.</span>
      </label>
      <FieldError state={state} name="consent" />
      <FormResult state={state} dark />
    </form>
  );
}
