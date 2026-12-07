import { commission } from "@/config/site";

export type CommissionBreakdown = {
  /** Price the partner states (excl. government pass-through charges). */
  stated: number;
  /** Government charges passed through at cost — never commissioned. */
  passThrough: number;
  /** What the traveller pays: stated + pass-through. */
  travellerPays: number;
  commission: number;
  /** What the partner receives: (stated − commission) + pass-through. */
  payout: number;
  percent: number;
};

const round2 = (n: number) => Math.round(n * 100) / 100;

export function breakdown(stated: number, passThrough = 0, percent: number = commission.percent): CommissionBreakdown {
  const s = Number.isFinite(stated) && stated > 0 ? stated : 0;
  const p = Number.isFinite(passThrough) && passThrough > 0 ? passThrough : 0;
  const c = round2((s * percent) / 100);
  return { stated: s, passThrough: p, travellerPays: round2(s + p), commission: c, payout: round2(s - c + p), percent };
}

export function money(n: number, currency = "USD") {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 2 }).format(n);
}
