import { expect, test } from "@playwright/test";

const next = async (page: import("@playwright/test").Page) => {
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.waitForTimeout(300);
};

test("partner registration shows 12% commission and submits honestly", async ({ page }) => {
  await page.goto("/partners/register/");
  await page.fill("input[name=legalName]", "Test Safaris Ltd");
  await page.getByText("Individual guide").click();
  await page.fill("input[name=contactName]", "Test Person");
  await page.fill("input[name=email]", "test@example.com");
  await page.fill("input[name=phone]", "+254700000000");
  await next(page);
  await page.locator("label:has(input[name=markets][value=kenya])").click();
  await page.locator('label:has(input[name=categories][value="Safari operator"])').click();
  await page.fill("textarea[name=about]", "We run private safaris in the Maasai Mara and Laikipia with our own guides and vehicles.");
  await next(page);
  await page.getByPlaceholder("e.g. 4-day Maasai Mara private safari").fill("4-day Mara safari");
  await page.locator("fieldset:visible button[aria-pressed]", { hasText: "Kenya" }).click();
  const prices = page.locator('fieldset:visible input[placeholder="0.00"]');
  await prices.nth(0).fill("2000");
  await prices.nth(1).fill("400");
  const summary = page.locator("fieldset:visible dl");
  await expect(summary).toContainText("US$2,400.00");
  await expect(summary).toContainText("Platform commission (12%)");
  await expect(summary).toContainText("US$240.00");
  await expect(summary).toContainText("US$2,160.00");
  await next(page);
  await page.locator("input[name=commissionAccepted]").check();
  await next(page);
  await expect(page.locator("[aria-current=step]")).toContainText("Review");
  await page.locator("input[name=consent]").check();
  await page.getByRole("button", { name: /Submit registration/ }).click();
  await expect(page.locator("[role=status]")).toContainText(/not yet connected|reference/);
});

test("partner registration requires accepting the commission", async ({ page }) => {
  await page.goto("/partners/register/");
  for (let i = 0; i < 4; i++) await next(page);
  await page.locator("input[name=consent]").check();
  await page.getByRole("button", { name: /Submit registration/ }).click();
  await expect(page.locator("[role=status]")).toContainText("Please check the highlighted fields");
});

test("design-my-trip reaches the last step without submitting early", async ({ page }) => {
  await page.goto("/design-my-trip/?market=kenya&adults=3");
  await expect(page.locator("input[name=markets][value=kenya]")).toBeChecked();
  for (let i = 0; i < 5; i++) await next(page);
  await expect(page.locator("[aria-current=step]")).toContainText("Contact");
  await expect(page.locator("[role=status]")).toHaveCount(0);
});

test("commission calculator updates live", async ({ page }) => {
  await page.goto("/partners/commission/");
  const calc = page.locator("text=Commission calculator").locator("..");
  await calc.locator("input").nth(0).fill("1000");
  await calc.locator("input").nth(1).fill("0");
  await expect(calc).toContainText("US$120.00");
  await expect(calc).toContainText("US$880.00");
});
