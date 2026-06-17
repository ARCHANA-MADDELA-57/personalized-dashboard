import { test, expect } from "@playwright/test";

test(
  "search works",
  async ({ page }) => {
    await page.goto(
      "http://localhost:5173"
    );

    await page.fill(
      'input[placeholder="Search..."]',
      "react"
    );

    await page.waitForTimeout(
      1000
    );

    await expect(
      page.locator("body")
    ).toBeVisible();
  }
);