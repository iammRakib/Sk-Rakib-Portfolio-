import { test, expect } from "@playwright/test";

test.describe("Foundation Smoke Test", () => {
  test("root layout loads with correct title and language", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/SK RAKIB/);
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", "en");
  });
});

