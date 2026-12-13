import { test } from "@playwright/test";

test.describe("Contact Page Visual Verification", () => {
  test("capture 1024x1536, desktop 1440x900, and mobile 390x844", async ({ page }, testInfo) => {
    test.setTimeout(60000);

    const triggerScrollReveals = async () => {
      // Step scroll to trigger in-view intersection observers for all sections
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(400);
      await page.mouse.wheel(0, 800);
      await page.waitForTimeout(400);
      await page.mouse.wheel(0, 800);
      await page.waitForTimeout(400);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(400);
    };

    if (testInfo.project.name === "Desktop Chrome") {
      // 1. Primary Reference Comparison: 1024 x 1536
      await page.setViewportSize({ width: 1024, height: 1536 });
      await page.goto("/contact");
      await page.waitForLoadState("networkidle");
      await page.addStyleTag({
        content: "nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important; }",
      });
      await triggerScrollReveals();
      await page.screenshot({ path: "screenshots/contact-1024x1536.png", fullPage: true });

      // 2. Desktop: 1440 x 900
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/contact");
      await page.waitForLoadState("networkidle");
      await page.addStyleTag({
        content: "nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important; }",
      });
      await triggerScrollReveals();
      await page.screenshot({ path: "screenshots/contact-desktop-1440.png", fullPage: false });
      await page.screenshot({ path: "screenshots/contact-desktop-1440-full.png", fullPage: true });
    } else if (testInfo.project.name === "Mobile Chrome") {
      // 3. Mobile: 390 x 844
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/contact");
      await page.waitForLoadState("networkidle");
      await page.addStyleTag({
        content: "nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important; }",
      });
      await triggerScrollReveals();
      await page.screenshot({ path: "screenshots/contact-mobile-390.png", fullPage: true });
    }
  });
});
