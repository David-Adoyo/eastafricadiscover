"use client";

import { useState } from "react";
import { breakdown, money } from "@/lib/commission";

const CURRENCIES = ["USD", "KES", "TZS", "UGX", "RWF", "EUR", "GBP"];

/** Interactive example: what the traveller pays, our commission, the partner's payout. */
export function CommissionCalculator({ percent, dark = false }: { percent: number; dark?: boolean }) {
  const [price, setPrice] = useState("2500");
  const [fees, setFees] = useState("400");
  const [currency, setCurrency] = useState("USD");
  const b = breakdown(parseFloat(price), parseFloat(fees), percent);
  const share = b.travellerPays > 0 ? b.payout / b.travellerPays : 0;
  const field = dark
    ? "w-full rounded-lg border border-ivory/30 bg-transparent px-4 py-3 text-ivory outline-none focus:border-ivory"
    : "w-full rounded-lg border border-line bg-ivory px-4 py-3 outline-none focus:border-charcoal";
  const muted = dark ? "text-ivory/70" : "text-ink-soft";

  return (
    <div className={`rounded-2xl p-6 sm:p-8 ${dark ? "bg-charcoal text-ivory" : "border border-line bg-ivory"}`}>
      <p className={`eyebrow ${muted}`}>Commission calculator</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_8rem]">
        <label className="block text-sm">
          <span className="font-semibold">Your stated price</span>
          <span className={`block text-xs ${muted}`}>Excluding government fees</span>
          <input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} className={`mt-2 ${field}`} />
        </label>
        <label className="block text-sm">
          <span className="font-semibold">Government fees</span>
          <span className={`block text-xs ${muted}`}>Park fees, permits, levies</span>
          <input inputMode="decimal" value={fees} onChange={(e) => setFees(e.target.value)} className={`mt-2 ${field}`} />
        </label>
        <label className="block text-sm">
          <span className="font-semibold">Currency</span>
          <span className={`block text-xs ${muted}`}>&nbsp;</span>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`mt-2 ${field}`}>
            {CURRENCIES.map((c) => (
              <option key={c} className="text-charcoal">
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 h-3 w-full overflow-hidden rounded-full bg-ochre" aria-hidden="true">
        <div className="h-full bg-acacia" style={{ width: `${(share * 100).toFixed(2)}%` }} />
      </div>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3" aria-live="polite">
        <div>
          <dt className={`text-xs ${muted}`}>Traveller pays</dt>
          <dd className="display mt-1 text-3xl">{money(b.travellerPays, currency)}</dd>
        </div>
        <div>
          <dt className={`flex items-center gap-2 text-xs ${muted}`}>
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-ochre" /> Platform commission ({percent}%)
          </dt>
          <dd className="display mt-1 text-3xl">{money(b.commission, currency)}</dd>
        </div>
        <div>
          <dt className={`flex items-center gap-2 text-xs ${muted}`}>
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-acacia" /> You receive
          </dt>
          <dd className="display mt-1 text-3xl">{money(b.payout, currency)}</dd>
        </div>
      </dl>
      <p className={`mt-6 text-xs ${muted}`}>
        {percent}% of your stated price of {money(b.stated, currency)}. Government fees of {money(b.passThrough, currency)} pass through to you in full. The traveller sees your price — our commission is
        never added on top.
      </p>
    </div>
  );
}
