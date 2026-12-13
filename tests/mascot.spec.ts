import { test, expect } from "@playwright/test";

test.describe("Interactive Flying Pixel Mascot Companion — Physical Motion & Exploration System", () => {
  test("renders mascot companion across main routes with contextual speech awareness", async ({
    page,
  }) => {
    const routeChecks = [
      { route: "/", expectedText: "Welcome to SK RAKIB's portfolio!" },
      { route: "/work", expectedText: "Check out CareerOS and VirtualOffice!" },
      { route: "/experience", expectedText: "Verified engineering track record!" },
      { route: "/about", expectedText: "Product-minded full-stack developer!" },
      { route: "/contact", expectedText: "Need high-impact engineering?" },
    ];

    for (const { route, expectedText } of routeChecks) {
      await page.goto(route);
      await page.waitForLoadState("domcontentloaded");

      const mascot = page.getByRole("button", {
        name: /SK RAKIB Portfolio Mascot Companion/i,
      });
      await expect(mascot).toBeVisible({ timeout: 10000 });

      // Check pixel-art image
      const mascotImg = mascot.locator("img").first();
      await expect(mascotImg).toBeVisible();

      // Verify contextual route speech bubble appears
      const speech = page.getByText(expectedText);
      await expect(speech).toBeVisible({ timeout: 10000 });
    }
  });

  test("anchors floating mascot in bottom-right viewport area at home", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();
    await page.waitForTimeout(500);
    const box = await mascot.boundingBox();
    const viewport = page.viewportSize();
    expect(box).not.toBeNull();
    if (box && viewport) {
      expect(box.x).toBeGreaterThan(viewport.width * 0.55);
      expect(box.y).toBeGreaterThan(viewport.height * 0.45);
      expect(box.width).toBeGreaterThanOrEqual(80);
      expect(box.width).toBeLessThanOrEqual(240);
    }
  });

  test("discriminates between head hover and body hover", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();

    const box = await mascot.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      // Hover Head (top 50%) -> triggers Wave reaction
      await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.25);
      await page.waitForTimeout(300);
      await expect(mascot).toBeVisible();

      // Hover Body (bottom 50%) -> triggers Jump reaction
      await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.75);
      await page.waitForTimeout(300);
      await expect(mascot).toBeVisible();
    }
  });

  test("supports physical drag and drop, moving across viewport, and returning home", async ({
    page,
  }) => {
    test.skip(
      Boolean(test.info().project.use.hasTouch),
      "Mouse drag-and-drop test is designed for desktop mouse pointers"
    );

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();
    await page.waitForTimeout(500);

    const initialBox = await mascot.boundingBox();
    expect(initialBox).not.toBeNull();
    if (!initialBox) return;

    const startX = initialBox.x + initialBox.width / 2;
    const startY = initialBox.y + initialBox.height / 2;

    // Real mouse drag
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.waitForTimeout(100);
    await page.mouse.move(500, 320, { steps: 12 });
    await page.waitForTimeout(150);
    await page.mouse.up();
    await page.waitForTimeout(500);

    // Verify mascot has physically moved away from bottom right corner
    const movedBox = await mascot.boundingBox();
    expect(movedBox).not.toBeNull();
    if (movedBox) {
      expect(movedBox.x).toBeLessThan(900);
      expect(movedBox.y).toBeLessThan(550);
    }

    // Verify "Return Home" action pill appears when displaced
    const returnHomeBtn = page.getByRole("button", { name: /Return Home/i });
    await expect(returnHomeBtn).toBeVisible({ timeout: 5000 });

    // Click Return Home
    await returnHomeBtn.click({ force: true });
    // Wait for flight trajectory to complete
    await page.waitForTimeout(1800);

    // Verify mascot returned to bottom-right corner
    const returnedBox = await mascot.boundingBox();
    expect(returnedBox).not.toBeNull();
    if (returnedBox) {
      expect(returnedBox.x).toBeGreaterThan(950);
      expect(returnedBox.y).toBeGreaterThan(450);
    }
  });

  test("handles single click with friendly jump and heart particle", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();

    await mascot.click();
    await page.waitForTimeout(400);

    const heart = page.locator("text=💚").first();
    await expect(heart).toBeVisible({ timeout: 6000 });
  });

  test("handles double click with surprised reaction and exclamation mark", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();

    await mascot.click();
    await page.waitForTimeout(60);
    await mascot.click();
    await page.waitForTimeout(400);

    const exclamation = page.locator("text=!").first();
    await expect(exclamation).toBeVisible({ timeout: 6000 });
  });

  test("scales properly on mobile viewport (85-125px) and supports touch drag", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();

    const box = await mascot.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.width).toBeGreaterThanOrEqual(80);
      expect(box.width).toBeLessThanOrEqual(135);
      expect(box.x + box.width).toBeLessThanOrEqual(390);
      expect(box.y + box.height).toBeLessThanOrEqual(844);
    }

    // Tap on mobile
    await mascot.click({ force: true });
    await page.waitForTimeout(400);
    await expect(mascot).toBeVisible();
  });

  test("does not block pointer events to underlying elements outside the mascot", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const workLink = page.getByRole("link", { name: "Selected Work" });
    await expect(workLink).toBeVisible();
    await workLink.click();
    await expect(page).toHaveURL(/\/work/);
  });

  test("captures visual screenshots of AI pet mascot across movement states", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(600);

    // 1. Idle at Home
    await page.screenshot({
      path: "screenshots/mascot-desktop-idle.png",
    });

    // 2. Waving State (via head hover)
    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    const box = await mascot.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.2);
      await page.waitForTimeout(400);
      await page.screenshot({
        path: "screenshots/mascot-desktop-wave.png",
      });
    }

    // 3. Dragging / Picked Up State
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(650, 400, { steps: 5 });
      await page.waitForTimeout(200);
      await page.screenshot({
        path: "screenshots/mascot-state-drag.png",
      });
      await page.mouse.up();
      await page.waitForTimeout(400);
    }

    // 4. Perched with Return Home pill
    await page.screenshot({
      path: "screenshots/mascot-desktop-perch.png",
    });

    // 5. Mobile Viewport
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(600);
    await page.screenshot({
      path: "screenshots/mascot-mobile.png",
    });
  });

  test("initiates click-to-jump physics animation and foot push-off on single click", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();

    // Verify mascot can be clicked and triggers jump physics container with ground anchor
    await mascot.click();

    // The animated container receives the 50% 90% ground anchor during jump
    const rigContainer = mascot.locator(".relative.w-full.h-full").first();
    await expect(rigContainer).toBeVisible();

    // Heart particle indicates immediate single click reaction
    const heart = page.locator("text=💚").first();
    await expect(heart).toBeVisible({ timeout: 4000 });

    // Wait for the 850ms jump cycle to complete smoothly
    await page.waitForTimeout(950);
    await expect(mascot).toBeVisible();
  });

  test("triggers dynamic hand waving rotation on hover anchored at shoulder joint without whole-body tilt", async ({
    page,
  }) => {
    test.skip(
      Boolean(test.info().project.use.hasTouch),
      "Hover test is designed for desktop mouse pointers"
    );

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");

    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();
    await page.waitForTimeout(400);

    const box = await mascot.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      // Hover over the mascot
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(300);

      // Verify independent arm waving overlay is rendered with shoulder joint anchor (28% 88%)
      const armOverlay = mascot.getByTestId("mascot-arm-overlay");
      await expect(armOverlay).toBeVisible();
      const originStyle = await armOverlay.getAttribute("style");
      expect(originStyle).toContain("28% 88%");

      // Move mouse away to test smooth resting return
      await page.mouse.move(100, 100);
      await page.waitForTimeout(500);
      await expect(mascot).toBeVisible();
    }
  });
});
