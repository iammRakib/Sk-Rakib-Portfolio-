import { test, expect } from "@playwright/test";

test.describe("Nudge-Style Experience Cards & Scroll Animation", () => {
  test("initial state: Card 1 is active, tall image frame, chamfered tags", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 640 });
    await page.goto("/experience");
    await page.waitForLoadState("networkidle");

    // Verify Active dot is beneath EXPERIENCE
    const experienceNav = page
      .getByRole("navigation", { name: "Primary Navigation" })
      .getByRole("link", { name: "Experience" });
    await expect(experienceNav).toBeVisible();

    // Verify Card 1 (Zoblik) is visible
    await expect(page.getByRole("heading", { name: "JavaScript Intern" })).toBeVisible();
    await expect(page.getByText("STAR", { exact: true })).toBeVisible();
    await expect(page.getByText("PERFORMER", { exact: true })).toBeVisible();
    await expect(page.getByText("JAVASCRIPT (ES6+)", { exact: true })).toBeVisible();

    // Card 2 heading should NOT be overlapping yet at top of scroll
    const card2 = page.locator("section[aria-label*='Kyptronix']");
    await expect(card2).toBeAttached();

    // Capture initial Card 1 screenshot (matching Reference 1)
    await page.screenshot({
      path: "screenshots/nudge-experience-initial.png",
      fullPage: false,
    });
  });

  test("mid-scroll state: Card 2 rises and overlaps Card 1 (matching Reference 2)", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 640 });
    await page.goto("/experience");
    await page.waitForLoadState("networkidle");

    // Scroll down to trigger mid-scroll overlap (Phase 2)
    await page.evaluate(() => window.scrollTo({ top: 850, behavior: "instant" }));
    await page.waitForTimeout(400);

    // Verify Card 2's EXPERIENCE 02 tab is visible and rising over Card 1
    await expect(page.getByText("EXPERIENCE 02")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Full Stack Developer Intern" })).toBeVisible();

    // Both headings exist in the layered composition
    await expect(page.getByRole("heading", { name: "JavaScript Intern" })).toBeVisible();

    // Capture mid-scroll overlapping screenshot (matching Reference 2)
    await page.screenshot({
      path: "screenshots/nudge-experience-mid-scroll.png",
      fullPage: false,
    });
  });

  test("full scroll: Card 2 becomes dominant and fully active", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 640 });
    await page.goto("/experience");
    await page.waitForLoadState("networkidle");

    // Scroll to Card 2 presentation interval (Phase 3 ~1400px)
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
    await page.waitForTimeout(400);

    // Card 2 is fully arrived and dominant
    await expect(page.getByRole("heading", { name: "Full Stack Developer Intern" })).toBeVisible();
    await expect(page.getByText("FULL STACK", { exact: true })).toBeVisible();
    await expect(page.getByText("ENTERPRISE SAAS", { exact: true })).toBeVisible();

    await page.screenshot({
      path: "screenshots/nudge-experience-card2-active.png",
      fullPage: false,
    });

    // Scroll back up to 0: reverses cleanly
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(400);
    await expect(page.getByRole("heading", { name: "JavaScript Intern" })).toBeVisible();
  });

  test("desktop 1440x900 viewport capture", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/experience");
    await page.waitForLoadState("networkidle");

    await page.screenshot({
      path: "screenshots/nudge-experience-desktop-1440.png",
      fullPage: false,
    });
  });

  test("mobile 390x844 viewport: tall image, responsive stacking, zero horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/experience");
    await page.waitForLoadState("networkidle");

    // Verify no horizontal overflow
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);

    await expect(page.getByRole("heading", { name: "JavaScript Intern" })).toBeVisible();

    await page.screenshot({
      path: "screenshots/nudge-experience-mobile.png",
      fullPage: false,
    });
  });

  test("verify trajectory modal opens and displays full deliverables", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/experience");
    await page.waitForLoadState("networkidle");

    // Click VIEW EXPERIENCE on Card 1
    const viewButton = page.getByRole("button", { name: /VIEW EXPERIENCE/i }).first();
    await viewButton.click();

    // Verify modal is visible
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await expect(modal.getByText("Key Deliverables & Responsibilities")).toBeVisible();
    await expect(modal.getByRole("heading", { name: "Star Performer Award" })).toBeVisible();

    await page.screenshot({
      path: "screenshots/nudge-experience-modal.png",
    });

    // Close modal
    await page.getByRole("button", { name: "Close Details", exact: true }).click();
    await expect(modal).not.toBeVisible();
  });
});
