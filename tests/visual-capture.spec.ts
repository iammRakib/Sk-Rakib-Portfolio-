import { test } from "@playwright/test";

test.describe("Visual Capture for Visual Verification", () => {
  test("capture all key pages at desktop and mobile viewports", async ({ page }, testInfo) => {
    test.setTimeout(60000);

    // Capture on Desktop Chrome, Tablet Safari, and Mobile Chrome
    const projectName = testInfo.project.name;
    if (!["Desktop Chrome", "Tablet Safari", "Mobile Chrome"].includes(projectName)) return;

    const prefix = projectName === "Desktop Chrome" ? "desktop" : projectName === "Tablet Safari" ? "tablet" : "mobile";

    // 1. Homepage Hero
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `screenshots/${prefix}-home.png`, fullPage: false });

    // 1b. Gallery Capture
    if (projectName === "Desktop Chrome") {
      // Scroll to Floating Project Gallery
      await page.evaluate(() => window.scrollTo(0, 1050));
      await page.waitForTimeout(600);
      await page.screenshot({ path: "screenshots/desktop-floating-gallery.png" });

      // Press ArrowRight to test keyboard rotation shift
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(600);
      await page.screenshot({ path: "screenshots/desktop-floating-gallery-shifted.png" });
    } else if (projectName === "Tablet Safari") {
      await page.evaluate(() => window.scrollTo(0, 950));
      await page.waitForTimeout(600);
      await page.screenshot({ path: "screenshots/tablet-floating-gallery.png" });
    } else if (projectName === "Mobile Chrome") {
      await page.evaluate(() => window.scrollTo(0, 1300));
      await page.waitForTimeout(600);
      await page.screenshot({ path: "screenshots/mobile-floating-gallery.png" });
    }

    // 2. Work Archive
    await page.goto("/work");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `screenshots/${prefix}-work.png`, fullPage: false });

    // 3. CareerOS Case Study
    await page.goto("/work/careeros");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `screenshots/${prefix}-careeros.png`, fullPage: false });

    // 4. VirtualOffice Case Study
    await page.goto("/work/virtual-office");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `screenshots/${prefix}-virtualoffice.png`, fullPage: false });

    // 5. About Page
    await page.goto("/about");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `screenshots/${prefix}-about.png`, fullPage: false });

    // 6. Lab Page
    await page.goto("/lab");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `screenshots/${prefix}-lab.png`, fullPage: false });

    // 7. Contact Page
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `screenshots/${prefix}-contact.png`, fullPage: false });
  });

  test("capture recreation verification screenshots", async ({ page }, testInfo) => {
    test.setTimeout(60000);
    const projectName = testInfo.project.name;

    if (projectName === "Desktop Chrome") {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1000);
      await page.screenshot({ path: "screenshots/recreation-hero-desktop.png" });

      await page.evaluate(() => window.scrollTo(0, 800));
      await page.waitForTimeout(1000);
      await page.screenshot({ path: "screenshots/recreation-featured-desktop.png" });
    } else if (projectName === "Mobile Chrome") {
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1000);
      await page.screenshot({ path: "screenshots/recreation-mobile.png" });
    }
  });
});

