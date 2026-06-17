import { test, expect } from "@playwright/test";

test("favorite content", async ({ page }) => {
  await page.goto("http://localhost:5173");

  await page.click('a[href="/favorites"]');

  await expect(
    page.getByRole("heading", {
      name: /^Favorites$/,
    })
  ).toBeVisible();
});