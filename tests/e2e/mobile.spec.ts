import { expect, test } from "@playwright/test";

test("mobile menu opens and links to partners", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: /menu/i }).click();
  await expect(page.getByRole("link", { name: /for partners/i }).first()).toBeVisible();
});

test("no horizontal overflow on key pages", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  for (const path of ["/", "/kenya/maasai-mara/", "/partners/", "/partners/register/", "/partners/commission/", "/design-my-trip/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
});
