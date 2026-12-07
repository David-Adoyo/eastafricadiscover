import { expect, test } from "@playwright/test";
import { SAMPLE_ROUTES } from "./routes";

test("pre-launch pages are noindex", async ({ page }) => {
  for (const path of ["/", "/kenya/maasai-mara/", "/partners/"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
});

test("robots.txt blocks crawling while indexing is off", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toMatch(/Disallow: \//);
});

for (const path of SAMPLE_ROUTES) {
  test(`sample page ${path} is labelled, noindex and has no SAMPLE in JSON-LD`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText(/Sample data — for template review only/i)).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    for (const ld of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(ld).not.toMatch(/\bSAMPLE\b/);
  });
}

test("destination page has canonical and structured data", async ({ page }) => {
  await page.goto("/kenya/maasai-mara/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/kenya\/maasai-mara\/$/);
  const types = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
  expect(types).toMatch(/TouristDestination|TouristAttraction/);
  expect(types).toMatch(/BreadcrumbList/);
});
