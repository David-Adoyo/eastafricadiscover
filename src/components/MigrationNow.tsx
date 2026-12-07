"use client";

import { useSyncExternalStore } from "react";

const WHERE: Record<number, { area: string; text: string }> = {
  0: { area: "Southern Serengeti & Ndutu", text: "Calving season usually begins on the short-grass plains." },
  1: { area: "Southern Serengeti & Ndutu", text: "Peak calving in many years, with high predator activity." },
  2: { area: "Southern Serengeti", text: "Herds usually remain in the south as the rains begin." },
  3: { area: "Central & western Serengeti", text: "Long rains; the herds start moving north-west." },
  4: { area: "Central & western Serengeti", text: "Columns on the move; the rut begins." },
  5: { area: "Western Corridor (Grumeti)", text: "Grumeti River crossings in many years." },
  6: { area: "Northern Serengeti & Maasai Mara", text: "Herds arrive in the north; first Mara crossings in some years." },
  7: { area: "Northern Serengeti & Maasai Mara", text: "River-crossing season." },
  8: { area: "Northern Serengeti & Maasai Mara", text: "River-crossing season." },
  9: { area: "Northern Serengeti & Maasai Mara", text: "Herds begin turning south; crossings still possible." },
  10: { area: "Eastern Serengeti", text: "Short rains draw the herds south." },
  11: { area: "Southern Serengeti", text: "Herds arriving back on the southern plains." },
};

const noop = () => () => {};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Editorial month indicator — not live tracking. Computed in the visitor's browser. */
export function MigrationNow() {
  // Client-only value: null during prerender/hydration, the visitor's month afterwards.
  const m = useSyncExternalStore<number | null>(noop, () => new Date().getMonth(), () => null);
  const month = m ?? 0;
  return (
    <div aria-live="polite">
      <p className="eyebrow text-ivory/80">{m === null ? "This month" : `Typically in ${MONTHS[month]}`}</p>
      <p className="display mt-3 text-4xl sm:text-5xl">{m === null ? "Follow the herds" : WHERE[month].area}</p>
      <p className="mt-3 max-w-md text-ivory/85">{m === null ? "A month-by-month guide to the Great Migration." : WHERE[month].text}</p>
      <p className="mt-4 text-xs text-ivory/70">Editorial guidance, not live tracking. Movements vary each year with rainfall.</p>
    </div>
  );
}
