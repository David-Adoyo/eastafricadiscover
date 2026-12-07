"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { submitTripRequest, type FormState } from "@/app/actions";
import { Arrow } from "../ui";
import { Chip, Field, FieldError, FormResult, Honeypot, inputCls, Radio } from "./shared";

const STEPS = ["Where", "When", "Who", "Style", "Interests", "Contact"] as const;

const FIELD_STEP: Record<string, number> = {
  markets: 0, places: 0, journey: 0,
  month: 1, flexibility: 1, nights: 1,
  adults: 2, childAges: 2,
  style: 3, comfort: 3, budgetPerPerson: 3,
  interests: 4, occasion: 4, accessibility: 4, notes: 4,
  name: 5, email: 5, phone: 5, contactPreference: 5, consent: 5,
};

const MARKETS = [
  ["kenya", "Kenya"],
  ["tanzania", "Tanzania"],
  ["zanzibar", "Zanzibar"],
  ["uganda", "Uganda"],
  ["rwanda", "Rwanda"],
] as const;

const INTERESTS = [
  ["great-migration", "Great Migration"],
  ["big-cats", "Big cats"],
  ["gorillas", "Gorillas"],
  ["chimpanzees", "Chimpanzees"],
  ["walking", "Walking safaris"],
  ["beach", "Beach"],
  ["culture", "Culture & history"],
  ["kilimanjaro", "Kilimanjaro"],
  ["photography", "Photography"],
  ["diving", "Diving & snorkelling"],
  ["wellness", "Wellness"],
  ["birding", "Birding"],
] as const;

export function DesignMyTripForm() {
  const sp = useSearchParams();
  const [step, setStep] = useState(0);
  const [state, action, pending] = useActionState<FormState, FormData>(async (prev, fd) => {
    const result = await submitTripRequest(prev, fd);
    if (result.status === "error" && result.fieldErrors) {
      // Jump back to the first step that has a problem.
      setStep(Math.min(...Object.keys(result.fieldErrors).map((k) => FIELD_STEP[k] ?? 5)));
    }
    return result;
  }, { status: "idle" });
  const top = useRef<HTMLDivElement>(null);

  const preMarket = sp.get("market");
  const preInterest = sp.get("interest");
  const preMonth = sp.get("month") ?? "";
  const preAdults = sp.get("adults") ?? "2";
  const preJourney = sp.get("journey") ?? "";
  const preDestination = sp.get("destination") ?? "";
  const preOccasion = sp.get("occasion") ?? "";

  useEffect(() => {
    if (state.status !== "idle") top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state]);

  const go = (n: number) => {
    setStep(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const show = (i: number) => (i === step ? "block" : "hidden");

  return (
    <div ref={top} className="scroll-mt-28">
      <ol className="grid grid-cols-6 gap-1" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === step ? "step" : undefined}
              className={`w-full border-t-2 pt-2 text-left text-xs sm:text-sm ${i <= step ? "border-charcoal text-charcoal" : "border-line text-ink-soft"}`}
            >
              <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span> <span className="hidden sm:inline">{s}</span>
            </button>
          </li>
        ))}
      </ol>

      <form action={action} className="relative mt-10" noValidate>
        <Honeypot />
        <input type="hidden" name="journey" value={preJourney} />

        <fieldset className={show(0)}>
          <legend className="display text-4xl sm:text-5xl">
            Where would you <em>like</em> to go?
          </legend>
          <div className="mt-8 flex flex-wrap gap-3">
            {MARKETS.map(([v, l]) => (
              <Chip key={v} name="markets" value={v} label={l} defaultChecked={preMarket === v} />
            ))}
          </div>
          <FieldError state={state} name="markets" />
          <div className="mt-8 max-w-2xl">
            <Field label="Places or experiences you already have in mind" hint="Optional — e.g. Maasai Mara, Stone Town, gorillas in Rwanda">
              <textarea name="places" rows={3} className={inputCls} defaultValue={preDestination ? preDestination.replace(/-/g, " ") : ""} />
            </Field>
          </div>
          {preJourney && <p className="mt-4 text-sm text-ink-soft">You&apos;re requesting the “{preJourney.replace(/-/g, " ")}” journey framework.</p>}
        </fieldset>

        <fieldset className={show(1)}>
          <legend className="display text-4xl sm:text-5xl">
            <em>When</em> can you travel?
          </legend>
          <div className="mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
            <Field label="Preferred month">
              <input type="month" name="month" defaultValue={preMonth} className={inputCls} />
            </Field>
            <Field label="Number of nights">
              <input type="number" name="nights" min={2} max={60} defaultValue={10} className={inputCls} />
            </Field>
          </div>
          <FieldError state={state} name="month" />
          <FieldError state={state} name="nights" />
          <p className="mt-8 text-sm font-semibold">How flexible are your dates?</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Radio name="flexibility" value="fixed" label="Fixed dates" />
            <Radio name="flexibility" value="flexible-week" label="± a week" />
            <Radio name="flexibility" value="flexible-month" label="Flexible within the month" defaultChecked />
            <Radio name="flexibility" value="undecided" label="Not sure yet" />
          </div>
        </fieldset>

        <fieldset className={show(2)}>
          <legend className="display text-4xl sm:text-5xl">
            <em>Who</em> is travelling?
          </legend>
          <div className="mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
            <Field label="Adults">
              <input type="number" name="adults" min={1} max={40} defaultValue={preAdults} className={inputCls} />
            </Field>
            <Field label="Children's ages" hint="Optional — e.g. 8, 12. Many activities have minimum ages.">
              <input type="text" name="childAges" className={inputCls} />
            </Field>
          </div>
          <FieldError state={state} name="adults" />
        </fieldset>

        <fieldset className={show(3)}>
          <legend className="display text-4xl sm:text-5xl">
            Your <em>style</em>
          </legend>
          <p className="mt-8 text-sm font-semibold">How do you like to travel?</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Radio name="style" value="private" label="Private vehicle & guide" defaultChecked />
            <Radio name="style" value="small-group" label="Small group" />
            <Radio name="style" value="fly-in" label="Fly-in" />
            <Radio name="style" value="road" label="Road safari" />
            <Radio name="style" value="undecided" label="Advise me" />
          </div>
          <p className="mt-8 text-sm font-semibold">Comfort</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Radio name="comfort" value="classic" label="Classic" />
            <Radio name="comfort" value="luxury" label="Luxury" defaultChecked />
            <Radio name="comfort" value="ultra-luxury" label="Ultra-luxury" />
          </div>
          <div className="mt-8 max-w-sm">
            <Field label="Budget per person (USD, excluding international flights)">
              <select name="budgetPerPerson" className={inputCls} defaultValue="undecided">
                <option value="under-3000">Under 3,000</option>
                <option value="3000-6000">3,000–6,000</option>
                <option value="6000-10000">6,000–10,000</option>
                <option value="10000-20000">10,000–20,000</option>
                <option value="20000-plus">20,000+</option>
                <option value="undecided">Not sure yet</option>
              </select>
            </Field>
          </div>
        </fieldset>

        <fieldset className={show(4)}>
          <legend className="display text-4xl sm:text-5xl">
            What <em>matters</em> most?
          </legend>
          <div className="mt-8 flex flex-wrap gap-3">
            {INTERESTS.map(([v, l]) => (
              <Chip key={v} name="interests" value={v} label={l} defaultChecked={preInterest === v || (preInterest === "safari" && v === "big-cats")} />
            ))}
          </div>
          <div className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
            <Field label="Celebrating something?" hint="Optional">
              <select name="occasion" className={inputCls} defaultValue={preOccasion}>
                <option value="">No special occasion</option>
                <option value="honeymoons">Honeymoon</option>
                <option value="proposals">Proposal</option>
                <option value="milestones">Birthday or anniversary</option>
                <option value="family-reunions">Family reunion</option>
                <option value="weddings">Intimate wedding</option>
                <option value="celebration">Other celebration</option>
              </select>
            </Field>
            <Field label="Accessibility or medical needs" hint="Optional — helps us suggest suitable camps and activities">
              <input type="text" name="accessibility" className={inputCls} />
            </Field>
          </div>
          <div className="mt-6 max-w-3xl">
            <Field label="Anything else?" hint="Optional">
              <textarea name="notes" rows={4} className={inputCls} />
            </Field>
          </div>
        </fieldset>

        <fieldset className={show(5)}>
          <legend className="display text-4xl sm:text-5xl">
            How should we <em>reach</em> you?
          </legend>
          <div className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
            <Field label="Your name">
              <input type="text" name="name" autoComplete="name" className={inputCls} />
            </Field>
            <Field label="Email">
              <input type="email" name="email" autoComplete="email" className={inputCls} />
            </Field>
            <Field label="Phone or WhatsApp" hint="Optional">
              <input type="tel" name="phone" autoComplete="tel" className={inputCls} />
            </Field>
          </div>
          <FieldError state={state} name="name" />
          <FieldError state={state} name="email" />
          <p className="mt-8 text-sm font-semibold">Preferred contact</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Radio name="contactPreference" value="email" label="Email" defaultChecked />
            <Radio name="contactPreference" value="whatsapp" label="WhatsApp" />
            <Radio name="contactPreference" value="call" label="A call" />
          </div>
          <label className="mt-8 flex max-w-2xl items-start gap-3 text-sm">
            <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-charcoal" />
            <span>
              I agree that my trip brief may be shared with a named trip designer and up to three matched, verified providers so they can prepare proposals. I can withdraw consent at any time.
            </span>
          </label>
          <FieldError state={state} name="consent" />
        </fieldset>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="min-h-11 rounded-full border border-charcoal px-6 text-sm font-semibold hover:bg-sand">
              Back
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button key="next" type="button" onClick={() => go(step + 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-charcoal px-6 text-sm font-semibold text-ivory hover:bg-acacia">
              Continue <Arrow className="h-4 w-4" />
            </button>
          ) : (
            <button key="submit" type="submit" disabled={pending} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ochre-deep px-6 text-sm font-semibold text-ivory hover:bg-charcoal disabled:opacity-60">
              {pending ? "Sending…" : "Send my brief"} <Arrow className="h-4 w-4" />
            </button>
          )}
        </div>
        <FormResult state={state} />
      </form>
    </div>
  );
}
