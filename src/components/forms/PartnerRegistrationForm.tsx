"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitPartnerApplication, type FormState } from "@/app/actions";
import { breakdown, money } from "@/lib/commission";
import { Arrow } from "../ui";
import { Chip, Field, FieldError, FormResult, Honeypot, inputCls, Radio } from "./shared";

const STEPS = ["Business", "Operations", "Packages & prices", "Commission & payouts", "Review"] as const;

const FIELD_STEP: Record<string, number> = {
  legalName: 0, tradingName: 0, entityType: 0, contactName: 0, email: 0, phone: 0, country: 0, yearsOperating: 0,
  markets: 1, categories: 1, languages: 1, licenceNumbers: 1, associations: 1, website: 1, about: 1,
  packages: 2,
  payoutMethod: 3, commissionAccepted: 3,
  consent: 4,
};

const MARKETS = [
  ["kenya", "Kenya"],
  ["tanzania", "Tanzania"],
  ["zanzibar", "Zanzibar"],
  ["uganda", "Uganda"],
  ["rwanda", "Rwanda"],
] as const;

const CATEGORIES = [
  "Safari operator",
  "Lodge or camp",
  "Independent guide",
  "Gorilla / primate trekking",
  "Mountain trekking",
  "Beach & island experiences",
  "Cultural & community tourism",
  "Transfers & transport",
  "Photography",
  "Celebration planning",
  "Wellness",
];

const TYPES = [
  ["safari", "Safari"],
  ["gorilla-trek", "Gorilla trek"],
  ["chimp-trek", "Chimpanzee trek"],
  ["mountain-trek", "Mountain trek"],
  ["beach-island", "Beach & island"],
  ["day-experience", "Day experience"],
  ["transfer", "Transfer"],
  ["accommodation", "Accommodation"],
  ["celebration", "Celebration"],
] as const;

const BASIS = [
  ["per-person", "per person"],
  ["per-group", "per group"],
  ["per-vehicle", "per vehicle"],
  ["per-night", "per night"],
] as const;

const CURRENCIES = ["USD", "KES", "TZS", "UGX", "RWF", "EUR", "GBP"] as const;

type Pkg = {
  id: number;
  title: string;
  type: string;
  markets: string[];
  durationDays: string;
  currency: string;
  basis: string;
  price: string;
  governmentFees: string;
  season: string;
  minGuests: string;
  maxGuests: string;
  inclusions: string;
  exclusions: string;
};

const blank = (id: number): Pkg => ({
  id,
  title: "",
  type: "safari",
  markets: [],
  durationDays: "3",
  currency: "USD",
  basis: "per-person",
  price: "",
  governmentFees: "",
  season: "",
  minGuests: "2",
  maxGuests: "6",
  inclusions: "",
  exclusions: "",
});

export function PartnerRegistrationForm({ percent }: { percent: number }) {
  const [step, setStep] = useState(0);
  const [pkgs, setPkgs] = useState<Pkg[]>([blank(1)]);
  const [name, setName] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const [state, action, pending] = useActionState<FormState, FormData>(async (prev, fd) => {
    const result = await submitPartnerApplication(prev, fd);
    if (result.status === "error" && result.fieldErrors) {
      setStep(Math.min(...Object.keys(result.fieldErrors).map((k) => FIELD_STEP[k] ?? 4)));
    }
    return result;
  }, { status: "idle" });

  useEffect(() => {
    if (state.status !== "idle") top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state]);

  const go = (n: number) => {
    setStep(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const show = (i: number) => (i === step ? "block" : "hidden");
  const update = (id: number, patch: Partial<Pkg>) => setPkgs((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const serialised = JSON.stringify(
    pkgs.map((p) => ({
      title: p.title,
      type: p.type,
      markets: p.markets,
      durationDays: p.durationDays || "0",
      currency: p.currency,
      basis: p.basis,
      price: p.price,
      governmentFees: p.governmentFees || "0",
      season: p.season,
      minGuests: p.minGuests || "1",
      maxGuests: p.maxGuests || "1",
      inclusions: p.inclusions,
      exclusions: p.exclusions,
    })),
  );

  return (
    <div ref={top} className="scroll-mt-44">
      <ol className="grid grid-cols-5 gap-1" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === step ? "step" : undefined}
              className={`w-full border-t-2 pt-2 text-left text-xs sm:text-sm ${i <= step ? "border-charcoal text-charcoal" : "border-line text-ink-soft"}`}
            >
              <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span> <span className="hidden md:inline">{s}</span>
            </button>
          </li>
        ))}
      </ol>

      <form action={action} className="relative mt-10" noValidate>
        <Honeypot />
        <input type="hidden" name="packages" value={serialised} />

        {/* 1 — Business */}
        <fieldset className={show(0)}>
          <legend className="display text-4xl sm:text-5xl">
            Tell us <em>who</em> you are
          </legend>
          <p className="mt-6 text-sm font-semibold">You are registering as…</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Radio name="entityType" value="company" label="Safari company" defaultChecked />
            <Radio name="entityType" value="individual-guide" label="Individual guide" />
            <Radio name="entityType" value="sole-proprietor" label="Sole proprietor" />
            <Radio name="entityType" value="community-organisation" label="Community organisation" />
            <Radio name="entityType" value="specialist" label="Specialist (trekking, diving, photography)" />
            <Radio name="entityType" value="celebration-professional" label="Celebration professional" />
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Field label="Registered business name or your full legal name">
              <input name="legalName" className={inputCls} autoComplete="organization" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="Trading name" hint="Optional — the name travellers know you by">
              <input name="tradingName" className={inputCls} />
            </Field>
          </div>
          <FieldError state={state} name="legalName" />
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <Field label="Contact person">
              <input name="contactName" className={inputCls} autoComplete="name" />
            </Field>
            <Field label="Email">
              <input name="email" type="email" className={inputCls} autoComplete="email" />
            </Field>
            <Field label="Phone or WhatsApp">
              <input name="phone" type="tel" className={inputCls} autoComplete="tel" />
            </Field>
          </div>
          <FieldError state={state} name="contactName" />
          <FieldError state={state} name="email" />
          <FieldError state={state} name="phone" />
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Field label="Country where you are based">
              <select name="country" className={inputCls} defaultValue="kenya">
                {MARKETS.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Years operating" hint="Optional">
              <input name="yearsOperating" type="number" min={0} max={100} className={inputCls} />
            </Field>
          </div>
        </fieldset>

        {/* 2 — Operations */}
        <fieldset className={show(1)}>
          <legend className="display text-4xl sm:text-5xl">
            What you <em>offer</em>
          </legend>
          <p className="mt-6 text-sm font-semibold">Where do you operate?</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {MARKETS.map(([v, l]) => (
              <Chip key={v} name="markets" value={v} label={l} />
            ))}
          </div>
          <FieldError state={state} name="markets" />
          <p className="mt-8 text-sm font-semibold">What do you offer?</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {CATEGORIES.map((c) => (
              <Chip key={c} name="categories" value={c} label={c} />
            ))}
          </div>
          <FieldError state={state} name="categories" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Field label="Licence numbers" hint="e.g. Kenya TRA, Tanzania TALA, Uganda UTB, Rwanda RDB, KPSGA guide level — we verify every one">
              <textarea name="licenceNumbers" rows={3} className={inputCls} />
            </Field>
            <Field label="Association memberships" hint="Optional — e.g. KATO, TATO, AUTO, RTTA">
              <textarea name="associations" rows={3} className={inputCls} />
            </Field>
            <Field label="Languages your guides speak" hint="Optional — e.g. English, Kiswahili, French, German">
              <input name="languages" className={inputCls} />
            </Field>
            <Field label="Website or social profile" hint="Optional">
              <input name="website" className={inputCls} inputMode="url" />
            </Field>
          </div>
          <div className="mt-6">
            <Field label="About your business" hint="What you do best, who your guides are, your vehicles or camps, how long you've operated">
              <textarea name="about" rows={6} className={inputCls} />
            </Field>
            <FieldError state={state} name="about" />
          </div>
        </fieldset>

        {/* 3 — Packages & prices */}
        <fieldset className={show(2)}>
          <legend className="display text-4xl sm:text-5xl">
            Your packages &amp; <em>prices</em>
          </legend>
          <p className="mt-4 max-w-3xl text-ink-soft">
            Enter the price you want travellers to see. Keep government charges — park and conservancy fees, permits, mandatory insurance — in their own box: they pass through to you
            in full and are never commissioned. You can edit prices any time before a listing goes live.
          </p>
          <FieldError state={state} name="packages" />
          <div className="mt-8 space-y-6">
            {pkgs.map((p, i) => {
              const b = breakdown(parseFloat(p.price), parseFloat(p.governmentFees), percent);
              return (
                <div key={p.id} className="rounded-2xl border border-line bg-ivory p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="eyebrow text-ink-soft">Package {String(i + 1).padStart(2, "0")}</p>
                    {pkgs.length > 1 && (
                      <button type="button" onClick={() => setPkgs((ps) => ps.filter((x) => x.id !== p.id))} className="text-sm text-ochre-deep underline underline-offset-4">
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
                    <Field label="Package name">
                      <input value={p.title} onChange={(e) => update(p.id, { title: e.target.value })} placeholder="e.g. 4-day Maasai Mara private safari" className={inputCls} />
                    </Field>
                    <Field label="Type">
                      <select value={p.type} onChange={(e) => update(p.id, { type: e.target.value })} className={inputCls}>
                        {TYPES.map(([v, l]) => (
                          <option key={v} value={v}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Duration (days)" hint="0 for under a day">
                      <input type="number" min={0} max={60} value={p.durationDays} onChange={(e) => update(p.id, { durationDays: e.target.value })} className={inputCls} />
                    </Field>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {MARKETS.map(([v, l]) => {
                      const on = p.markets.includes(v);
                      return (
                        <button
                          key={v}
                          type="button"
                          aria-pressed={on}
                          onClick={() => update(p.id, { markets: on ? p.markets.filter((m) => m !== v) : [...p.markets, v] })}
                          className={`min-h-9 rounded-full border px-4 text-sm ${on ? "border-charcoal bg-charcoal text-ivory" : "border-line"}`}
                        >
                          {l}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-4">
                    <Field label="Your price">
                      <input inputMode="decimal" value={p.price} onChange={(e) => update(p.id, { price: e.target.value })} placeholder="0.00" className={inputCls} />
                    </Field>
                    <Field label="Currency">
                      <select value={p.currency} onChange={(e) => update(p.id, { currency: e.target.value })} className={inputCls}>
                        {CURRENCIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Price basis">
                      <select value={p.basis} onChange={(e) => update(p.id, { basis: e.target.value })} className={inputCls}>
                        {BASIS.map(([v, l]) => (
                          <option key={v} value={v}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Government fees" hint="Same basis — not commissioned">
                      <input inputMode="decimal" value={p.governmentFees} onChange={(e) => update(p.id, { governmentFees: e.target.value })} placeholder="0.00" className={inputCls} />
                    </Field>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <Field label="Season or validity" hint="Optional — e.g. Jul–Oct 2027">
                      <input value={p.season} onChange={(e) => update(p.id, { season: e.target.value })} className={inputCls} />
                    </Field>
                    <Field label="Minimum guests">
                      <input type="number" min={1} value={p.minGuests} onChange={(e) => update(p.id, { minGuests: e.target.value })} className={inputCls} />
                    </Field>
                    <Field label="Maximum guests">
                      <input type="number" min={1} value={p.maxGuests} onChange={(e) => update(p.id, { maxGuests: e.target.value })} className={inputCls} />
                    </Field>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Field label="What's included" hint="Optional — e.g. private vehicle, guide, full board">
                      <textarea rows={2} value={p.inclusions} onChange={(e) => update(p.id, { inclusions: e.target.value })} className={inputCls} />
                    </Field>
                    <Field label="What's not included" hint="Optional — e.g. international flights, tips, visas">
                      <textarea rows={2} value={p.exclusions} onChange={(e) => update(p.id, { exclusions: e.target.value })} className={inputCls} />
                    </Field>
                  </div>
                  <dl className="mt-5 grid gap-3 rounded-xl bg-sand p-4 text-sm sm:grid-cols-3" aria-live="polite">
                    <div>
                      <dt className="text-ink-soft">Traveller pays</dt>
                      <dd className="font-semibold tabular-nums">{money(b.travellerPays, p.currency)}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-soft">Platform commission ({percent}%)</dt>
                      <dd className="font-semibold tabular-nums text-ochre-deep">− {money(b.commission, p.currency)}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-soft">You receive</dt>
                      <dd className="font-semibold tabular-nums text-acacia">{money(b.payout, p.currency)}</dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
          {pkgs.length < 20 && (
            <button
              type="button"
              onClick={() => setPkgs((ps) => [...ps, blank(Math.max(...ps.map((x) => x.id)) + 1)])}
              className="mt-6 min-h-11 rounded-full border border-charcoal px-6 text-sm font-semibold hover:bg-sand"
            >
              + Add another package
            </button>
          )}
        </fieldset>

        {/* 4 — Commission & payouts */}
        <fieldset className={show(3)}>
          <legend className="display text-4xl sm:text-5xl">
            Commission &amp; <em>payouts</em>
          </legend>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-charcoal p-6 text-ivory sm:p-8">
              <p className="display text-6xl">{percent}%</p>
              <p className="mt-2 text-ivory/80">of your stated price, on bookings made through the platform</p>
              <ul className="mt-6 space-y-3 text-sm text-ivory/90">
                <li>• Charged only on confirmed, platform-attributed bookings — never on enquiries, quotes or listings.</li>
                <li>• Never charged on park and conservancy fees, permits or mandatory government insurance.</li>
                <li>• Not added to the traveller&apos;s price: the traveller pays the price you set.</li>
                <li>• Deducted before your payout; every payout comes with a statement showing price, commission and fees.</li>
                <li>• If a booking is cancelled and refunded, commission is refunded in the same proportion.</li>
                <li>• No joining fee. Registering and listing are free.</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold">How would you like to be paid?</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <Radio name="payoutMethod" value="bank-transfer" label="Bank transfer" defaultChecked />
                <Radio name="payoutMethod" value="mobile-money" label="Mobile money (M-Pesa, MTN, Airtel)" />
                <Radio name="payoutMethod" value="undecided" label="Decide later" />
              </div>
              <p className="mt-3 text-xs text-ink-soft">We never ask for bank details in this form. Payout details are collected securely after verification.</p>
              <div className="mt-8 border-l-4 border-ochre bg-sand p-4 text-sm">
                <p className="font-semibold">Still to be confirmed in your partner agreement</p>
                <p className="mt-1">Payout timing, deposit schedule, payment-processing and currency-conversion costs. You&apos;ll see all of them before you sign anything.</p>
              </div>
              <label className="mt-8 flex items-start gap-3 text-sm">
                <input type="checkbox" name="commissionAccepted" className="mt-1 h-4 w-4 accent-charcoal" />
                <span>
                  I understand and accept a <strong>{percent}% commission</strong> on the prices I state for bookings made through {`the platform`}, excluding government fees, as described above
                  and on the{" "}
                  <Link href="/partners/commission/" target="_blank" className="underline underline-offset-4">
                    commission page
                  </Link>
                  .
                </span>
              </label>
              <FieldError state={state} name="commissionAccepted" />
            </div>
          </div>
        </fieldset>

        {/* 5 — Review */}
        <fieldset className={show(4)}>
          <legend className="display text-4xl sm:text-5xl">
            <em>Review</em> &amp; submit
          </legend>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line p-6">
              <p className="eyebrow text-ink-soft">Applicant</p>
              <p className="mt-2 text-xl font-semibold">{name || "—"}</p>
              <p className="mt-6 eyebrow text-ink-soft">Packages</p>
              <ul className="mt-2 divide-y divide-line text-sm">
                {pkgs.map((p) => {
                  const b = breakdown(parseFloat(p.price), parseFloat(p.governmentFees), percent);
                  return (
                    <li key={p.id} className="flex flex-wrap justify-between gap-2 py-2">
                      <span>{p.title || "Untitled package"}</span>
                      <span className="tabular-nums text-ink-soft">
                        {money(b.stated, p.currency)} → you receive {money(b.payout, p.currency)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <p className="font-semibold">What happens next</p>
              <ol className="mt-3 space-y-2 text-sm text-ink-soft">
                <li>1. We acknowledge your application by email.</li>
                <li>2. Verification: registration, licences, insurance, vehicles, guides, references.</li>
                <li>3. Your profile and packages are reviewed by an editor before going live.</li>
                <li>4. You sign the partner agreement, add payout details and start receiving matched enquiries.</li>
              </ol>
              <label className="mt-8 flex items-start gap-3 text-sm">
                <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-charcoal" />
                <span>
                  I confirm the information is accurate, that I am authorised to register this business (or myself as an individual), and that every licence, insurance policy and reference will
                  be independently checked before anything goes live.
                </span>
              </label>
              <FieldError state={state} name="consent" />
            </div>
          </div>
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
              {pending ? "Sending…" : "Submit registration"} <Arrow className="h-4 w-4" />
            </button>
          )}
        </div>
        <FormResult state={state} />
      </form>
    </div>
  );
}
