import { test, expect } from "@playwright/test";

test.describe("Contact Page Phase 2 Motion & Interaction Verification", () => {
  test("verifies hero entrance, sculpture hover, form interactions, and scroll reveals", async ({
    page,
  }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");

    // Hide Next.js dev toast
    await page.addStyleTag({
      content: "nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important; }",
    });

    // 1. Verify Hero Elements Exist and are Visible
    const heroRegion = page.getByRole("region", { name: "Contact Hero" });
    const contactHeading = heroRegion.getByText("CONTACT", { exact: true });
    await expect(contactHeading).toBeVisible();

    const reachOutToday = page.getByAltText("Reach Out Today");
    await expect(reachOutToday).toBeVisible();

    const sculpture = page.getByAltText("Abstract 3D Polished Chrome Fluid Sculpture");
    await expect(sculpture).toBeVisible();

    // 2. Test Sculpture Pointer Movement (Parallax)
    await page.mouse.move(300, 300);
    await page.waitForTimeout(200);
    await page.mouse.move(700, 500);
    await page.waitForTimeout(200);

    // 3. Test Form Focus Interactions
    const nameInput = page.getByPlaceholder("Your Name");
    await expect(nameInput).toBeVisible();
    await nameInput.focus();
    await page.waitForTimeout(150);

    // Verify focus state applied
    const nameFieldWrapper = page.locator("form div").filter({ has: nameInput });
    await expect(nameFieldWrapper).toHaveClass(/ring-2/);

    const emailInput = page.getByPlaceholder("Your Email");
    await emailInput.focus();
    await page.waitForTimeout(150);

    const messageInput = page.getByPlaceholder("Tell me about your project...");
    await messageInput.focus();
    await page.waitForTimeout(150);

    // 4. Test Form Validation
    const submitBtn = page.getByRole("button", { name: "Send Message" });
    await expect(submitBtn).toBeVisible();
    await submitBtn.click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();

    // 5. Test Opportunity Cards Hover and Navigation (using force: true for elements with continuous float)
    const projectCard = page.getByRole("link", { name: /Project\s+Collaboration/i });
    await page.evaluate(() => window.scrollBy(0, 600));
    await page.waitForTimeout(300);
    await expect(projectCard).toBeVisible();
    await projectCard.hover({ force: true });
    await page.waitForTimeout(200);

    // 6. Test Other Ways to Connect
    await page.evaluate(() => window.scrollBy(0, 400));
    await page.waitForTimeout(300);
    const otherWaysSection = page.getByRole("region", { name: "Alternative Contact Methods" });
    await expect(otherWaysSection).toBeVisible();

    // 7. Test Footer CTA Section & Underline
    await page.evaluate(() => window.scrollBy(0, 500));
    await page.waitForTimeout(300);
    const footerSection = page.getByRole("region", { name: "Let's Work Together" });
    await expect(footerSection).toBeVisible();
    await expect(page.getByRole("heading", { name: /LET'S WORK\s*TOGETHER/i })).toBeVisible();

    // Social icon hover
    const githubIcon = page.getByLabel("github.com/iammRakib");
    await expect(githubIcon).toBeVisible();
    await githubIcon.hover({ force: true });
    await page.waitForTimeout(200);
  });

  test("captures Phase 2 screenshots for desktop, tablet reference, and mobile", async ({ page }, testInfo) => {
    test.setTimeout(60000);

    if (testInfo.project.name === "Desktop Chrome") {
      // 1. Reference Viewport: 1024 x 1536
      await page.setViewportSize({ width: 1024, height: 1536 });
      await page.goto("/contact");
      await page.waitForLoadState("networkidle");
      await page.addStyleTag({
        content: "nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important; }",
      });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: "screenshots/contact-phase2-1024x1536.png", fullPage: true });

      // 2. Desktop: 1440 x 900
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/contact");
      await page.waitForLoadState("networkidle");
      await page.addStyleTag({
        content: "nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important; }",
      });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: "screenshots/contact-phase2-desktop-1440-full.png", fullPage: true });

      // Update base screenshots
      await page.screenshot({ path: "screenshots/contact-1024x1536.png", fullPage: true });
      await page.screenshot({ path: "screenshots/contact-desktop-1440.png", fullPage: false });
      await page.screenshot({ path: "screenshots/contact-desktop-1440-full.png", fullPage: true });
    } else if (testInfo.project.name === "Mobile Chrome") {
      // 3. Mobile Viewport: 390 x 844
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/contact");
      await page.waitForLoadState("networkidle");
      await page.addStyleTag({
        content: "nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important; }",
      });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: "screenshots/contact-phase2-mobile-390.png", fullPage: true });
      await page.screenshot({ path: "screenshots/contact-mobile-390.png", fullPage: true });
    }
  });
});
