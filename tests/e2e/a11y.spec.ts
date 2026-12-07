import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/", "/kenya/", "/kenya/maasai-mara/", "/design-my-trip/", "/partners/", "/partners/register/", "/partners/commission/", "/partners/grow/", "/guides/safari-cost/", "/search/"];

for (const path of PAGES) {
  test(`no serious accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    // Let reveal animations finish so contrast is measured on final colours.
    await page.evaluate(() => document.querySelectorAll(".reveal-word").forEach((el) => el.closest("[aria-label]")?.classList.add("is-revealed")));
    await page.waitForTimeout(1200);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
  });
}
