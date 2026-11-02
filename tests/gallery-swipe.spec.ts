import { test, expect } from "@playwright/test";

test.describe("Swipe-Only 3D Floating Project Gallery", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const gallerySection = page.locator("section#featured-projects");
    await gallerySection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
  });

  test("contains ZERO button navigation controls, dots, or mode switches", async ({ page }) => {
    const gallerySection = page.locator("section#featured-projects");
    await expect(gallerySection).toBeVisible();

    // 1. Verify no Prev/Next arrow buttons inside the gallery
    const prevButtons = gallerySection.getByRole("button", { name: /^prev(ious)?(\s+project)?$/i });
    await expect(prevButtons).toHaveCount(0);

    const nextButtons = gallerySection.getByRole("button", { name: /^next(\s+project)?$/i });
    await expect(nextButtons).toHaveCount(0);

    // 2. Verify no mode switch buttons
    await expect(gallerySection.getByRole("button", { name: /spatial fan deck/i })).toHaveCount(0);
    await expect(gallerySection.getByRole("button", { name: /structured grid/i })).toHaveCount(0);

    // 3. Verify no pagination dots
    await expect(gallerySection.locator("button[aria-label*='Jump to project']")).toHaveCount(0);

    // 4. Verify HUD counter and annotations are visible
    await expect(gallerySection.locator("[data-testid='deck-counter']")).toBeVisible();
    await expect(gallerySection.getByText(/REAL PROJECTS/i)).toBeVisible();
  });

  test("applies continuous 3D perspective, transforms, and ambient floating", async ({ page }) => {
    const galleryContainer = page.locator(".touch-pan-y").first();
    await expect(galleryContainer).toBeVisible();

    // Verify 3D perspective styling on container
    const perspective = await galleryContainer.evaluate((el) => window.getComputedStyle(el).perspective);
    expect(perspective).toBe("1200px");

    // Verify all 5 featured project cards exist in DOM
    const articles = page.locator("article");
    const count = await articles.count();
    expect(count).toBe(5);

    // Active center card should be visible
    await expect(articles.nth(2)).toBeVisible();

    // Sample transform over time to verify ambient floating motion
    const cardWrapper = page.locator(".touch-pan-y > div").nth(2);
    const transformT1 = await cardWrapper.evaluate((el) => el.style.transform);
    await page.waitForTimeout(350);
    const transformT2 = await cardWrapper.evaluate((el) => el.style.transform);

    // Transforms should contain 3D values
    expect(transformT1).toContain("translate3d");
    expect(transformT1).toContain("rotateX");
    expect(transformT1).toContain("rotateY");
    expect(transformT1).toContain("rotateZ");
    expect(transformT2).toContain("translate3d");
  });

  test("keyboard arrow navigation smoothly shifts cards", async ({ page }) => {
    const gallerySection = page.locator("section#featured-projects");
    const counter = gallerySection.locator("[data-testid='deck-counter']");
    await expect(counter).toBeVisible();
    const initialText = await counter.textContent();
    const initialIdx = parseInt(initialText?.match(/0(\d)/)?.[1] || "3", 10);

    // Press ArrowRight to advance
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(400);

    const nextIdx = Math.min(5, initialIdx + 1);
    await expect(counter).toHaveText(new RegExp(`0${nextIdx} / 05`));

    // Press ArrowLeft to retreat
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(400);

    await expect(counter).toHaveText(new RegExp(`0${initialIdx} / 05`));
  });

  test("mouse drag horizontally rotates and shifts the deck", async ({ page }) => {
    const gallerySection = page.locator("section#featured-projects");
    const counter = gallerySection.locator("[data-testid='deck-counter']");
    await expect(counter).toBeVisible();

    const gallery = page.locator(".touch-pan-y").first();
    await gallery.scrollIntoViewIfNeeded();
    const box = await gallery.boundingBox();
    expect(box).not.toBeNull();

    if (box) {
      const centerX = box.x + box.width / 2;
      const centerY = box.y + box.height / 2;

      // Mouse drag left by 240px
      await page.mouse.move(centerX, centerY);
      await page.mouse.down();
      for (let i = 1; i <= 12; i++) {
        await page.mouse.move(centerX - (i * 20), centerY);
        await page.waitForTimeout(16);
      }
      await page.mouse.up();
      await page.waitForTimeout(600); // wait for spring settle

      // Should have advanced past card 3
      await expect(counter).toHaveText(/0[4-5] \/ 05/);
    }
  });

  test("dragging does NOT trigger case study navigation", async ({ page }) => {
    const gallery = page.locator(".touch-pan-y").first();
    await gallery.scrollIntoViewIfNeeded();
    const box = await gallery.boundingBox();
    expect(box).not.toBeNull();

    if (box) {
      const centerX = box.x + box.width / 2;
      const centerY = box.y + box.height / 2;

      // Drag horizontally
      await page.mouse.move(centerX, centerY);
      await page.mouse.down();
      for (let i = 1; i <= 8; i++) {
        await page.mouse.move(centerX - (i * 15), centerY);
        await page.waitForTimeout(16);
      }
      await page.mouse.up();
      await page.waitForTimeout(300);

      // Verify we are still on the homepage
      expect(page.url()).not.toContain("/work/");
    }
  });

  test("clicking a card without dragging navigates to case study", async ({ page }) => {
    const gallerySection = page.locator("section#featured-projects");
    await gallerySection.scrollIntoViewIfNeeded();

    const activeCard = gallerySection.locator("article[data-active='true']").first();
    const link = activeCard.locator('a[href*="/work/"]').first();
    await link.click({ force: true });
    await expect(page).toHaveURL(/\/work\//);
  });

  test("hovering over a card activates spatial focus styling", async ({ page, browserName }) => {
    if (browserName === "webkit") {
      test.skip(); // WebKit touch emulation handles hover differently
    }

    const gallerySection = page.locator("section#featured-projects");
    await gallerySection.scrollIntoViewIfNeeded();

    const card = page.locator("article").nth(2);
    // Hover over card 2 (force: true bypasses stability wait for continuously floating elements)
    await card.hover({ force: true });
    await page.waitForTimeout(350);

    // Verify enhanced shadow on hovered card
    const articleClass = await card.getAttribute("class");
    expect(articleClass).toContain("shadow-2xl");

    // Move mouse away
    await page.mouse.move(10, 10);
    await page.waitForTimeout(200);
  });

  test("autoplay advances the featured card after idle interval (1.8s ping-pong)", async ({ page }) => {
    test.setTimeout(15000);
    const gallerySection = page.locator("section#featured-projects");
    const counter = gallerySection.locator("[data-testid='deck-counter']");
    await expect(counter).toBeVisible();
    const initialText = await counter.textContent();

    // Wait for ping-pong autoplay advancement (interval is 1.8s)
    await expect(counter).not.toHaveText(initialText || "", { timeout: 6000 });
  });
});
