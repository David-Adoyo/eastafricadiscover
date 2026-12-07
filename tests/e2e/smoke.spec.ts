import { expect, test } from "@playwright/test";
import { CONTENT_ROUTES, SAMPLE_ROUTES, STATIC_ROUTES } from "./routes";

const ALL = [...STATIC_ROUTES, ...SAMPLE_ROUTES, ...CONTENT_ROUTES];

for (const path of ALL) {
  test(`renders ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test("unknown pages return 404", async ({ page }) => {
  const res = await page.goto(`/no-such-page-${Date.now()}-${Math.random().toString(36).slice(2)}/`);
  expect(res?.status()).toBe(404);
});

test("old partner URL redirects", async ({ page }) => {
  await page.goto("/become-a-partner/");
  await expect(page).toHaveURL(/\/partners\/$/);
});
