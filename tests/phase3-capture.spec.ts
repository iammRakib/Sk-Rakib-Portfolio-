import { test } from "@playwright/test";

test.describe("Phase 3 Visual Verification", () => {
  test("capture Phase 3 enhancements", async ({ page }, testInfo) => {
    test.setTimeout(60000);

    if (testInfo.project.name === "Desktop Chrome") {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(600);

      // 1. Full Hero Viewport
      await page.screenshot({ path: "screenshots/phase3-desktop-hero.png" });

      // 2. Hover over Brand Profile Card
      const brandCard = page.locator("header").getByText("SK RAKIB");
      await brandCard.hover();
      await page.waitForTimeout(500);
      await page.screenshot({ path: "screenshots/phase3-brand-hover-card.png" });

      // 3. Hover over LET'S TALK Card
      const talkCard = page.locator("header").getByRole("link", { name: /LET'S TALK/i });
      await talkCard.hover();
      await page.waitForTimeout(500);
      await page.screenshot({ path: "screenshots/phase3-talk-hover-card.png" });

      // 4. Hover over Left 3D Cube using direct mouse coordinates
      const leftCube = page.getByRole("button", { name: /crystal prism/i }).first();
      const box = await leftCube.boundingBox();
      if (box) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(800);
        await page.screenshot({ path: "screenshots/phase3-left-cube-hover.png" });
      }
    } else if (testInfo.project.name === "Mobile Chrome") {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(600);

      // Mobile Hero Viewport
      await page.screenshot({ path: "screenshots/phase3-mobile-hero.png" });
    }
  });
});
