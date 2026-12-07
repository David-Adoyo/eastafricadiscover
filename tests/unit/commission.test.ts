import { describe, expect, it } from "vitest";
import { commission } from "@/config/site";
import { breakdown } from "@/lib/commission";

describe("commission", () => {
  it("defaults to the owner-confirmed 12%", () => {
    expect(commission.percent).toBe(12);
  });

  it("takes 12% of the stated price and passes government fees through", () => {
    const b = breakdown(2000, 400);
    expect(b.travellerPays).toBe(2400);
    expect(b.commission).toBe(240);
    expect(b.payout).toBe(2160);
  });

  it("never commissions government fees", () => {
    expect(breakdown(0, 800).commission).toBe(0);
    expect(breakdown(350, 800).commission).toBe(42);
  });

  it("rounds to cents", () => {
    expect(breakdown(99.99, 0).commission).toBe(12);
    expect(breakdown(10.05, 0).payout).toBe(8.84);
  });

  it("treats invalid input as zero", () => {
    expect(breakdown(NaN, -5)).toMatchObject({ stated: 0, passThrough: 0, commission: 0, payout: 0 });
  });

  it("respects a different configured rate", () => {
    expect(breakdown(1000, 0, 10).commission).toBe(100);
  });
});
