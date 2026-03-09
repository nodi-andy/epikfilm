import { expect, test } from "@playwright/test";

test("homepage loads and shows hero heading", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.ok()).toBe(true);
  await expect(
    page.getByRole("heading", { name: /It All Started Empty/i }),
  ).toBeVisible();
});

test("terms page loads and shows title", async ({ page }) => {
  const res = await page.goto("/terms/");
  expect(res?.ok()).toBe(true);
  await expect(
    page.getByRole("heading", { name: "Terms of Use", level: 1 }),
  ).toBeVisible();
});

test("privacy page loads and shows title", async ({ page }) => {
  const res = await page.goto("/privacy/");
  expect(res?.ok()).toBe(true);
  await expect(
    page.getByRole("heading", { name: "Privacy Policy", level: 1 }),
  ).toBeVisible();
});

test("robots.txt is served from SSR and includes Sitemap with request origin", async ({
  request,
}) => {
  const res = await request.get("/robots.txt");
  expect(res.ok()).toBe(true);
  const text = await res.text();
  expect(text).toContain("User-agent: *");
  expect(text).toContain("Allow: /");
  expect(text).toContain("Sitemap:");
  expect(text).toContain("localhost:4445");
});
