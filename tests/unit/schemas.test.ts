import { describe, expect, it } from "vitest";
import { partnerSchema, tripRequestSchema } from "@/lib/schemas";

const pkg = { title: "4-day Mara safari", type: "safari", markets: ["kenya"], durationDays: "4", currency: "USD", basis: "per-person", price: "2000", governmentFees: "400" };
const partner = {
  legalName: "Test Safaris Ltd",
  entityType: "individual-guide",
  contactName: "Test Person",
  email: "TEST@example.com",
  phone: "+254700000000",
  country: "kenya",
  markets: ["kenya"],
  categories: ["Safari operator"],
  about: "We run private safaris in the Maasai Mara with our own guides and vehicles.",
  packages: JSON.stringify([pkg]),
  payoutMethod: "mobile-money",
  commissionAccepted: "on",
  consent: "on",
};

describe("partner registration", () => {
  it("accepts a complete individual-guide registration and parses packages", () => {
    const r = partnerSchema.safeParse(partner);
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.email).toBe("test@example.com");
      expect(r.data.packages[0].price).toBe(2000);
      expect(r.data.packages[0].governmentFees).toBe(400);
    }
  });

  it("requires commission acceptance", () => {
    const r = partnerSchema.safeParse({ ...partner, commissionAccepted: undefined });
    expect(r.success).toBe(false);
  });

  it("requires at least one priced package", () => {
    expect(partnerSchema.safeParse({ ...partner, packages: "[]" }).success).toBe(false);
    expect(partnerSchema.safeParse({ ...partner, packages: JSON.stringify([{ ...pkg, price: "0" }]) }).success).toBe(false);
    expect(partnerSchema.safeParse({ ...partner, packages: "not json" }).success).toBe(false);
  });

  it("rejects markets outside the five", () => {
    expect(partnerSchema.safeParse({ ...partner, markets: ["ethiopia"] }).success).toBe(false);
  });
});

describe("trip request", () => {
  const trip = {
    markets: ["tanzania", "zanzibar"],
    interests: [],
    flexibility: "flexible-month",
    nights: "10",
    adults: "2",
    style: "private",
    comfort: "luxury",
    budgetPerPerson: "undecided",
    name: "Traveller",
    email: "t@example.com",
    contactPreference: "email",
    consent: "on",
  };
  it("accepts a minimal valid brief", () => {
    expect(tripRequestSchema.safeParse(trip).success).toBe(true);
  });
  it("requires consent and at least one place", () => {
    expect(tripRequestSchema.safeParse({ ...trip, consent: undefined }).success).toBe(false);
    expect(tripRequestSchema.safeParse({ ...trip, markets: [] }).success).toBe(false);
  });
});
