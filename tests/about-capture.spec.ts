import { test, expect } from "@playwright/test";

test.describe("About Page — Redesigned Hero, Team Collaboration, Services & Footer", () => {
  test("renders all sections, verifies interactions and mascot, and captures desktop 1440x900", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);

    // 1. Navbar active state & global elements
    const nav = page.getByRole("navigation", { name: "Primary Navigation" });
    await expect(nav.getByRole("link", { name: "Home" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Selected Work" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Experience" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "About" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Contact" })).toBeVisible();

    // 2. Hero Section
    await expect(page.getByText("MADE THINGS")).toBeVisible();
    await expect(page.getByText("SWEAT THE DETAILS")).toBeVisible();
    await expect(page.getByText("~ my name is ~")).toBeVisible();
    await expect(page.getByRole("heading", { name: "SK RAKIB" })).toBeVisible();
    await expect(page.getByText("WEB-DEVELOPER & DESIGNER")).toBeVisible();
    await expect(page.getByText("THE RAKIB : 01")).toBeVisible();
    await expect(page.getByText("OPEN TO NEW WORK AND GOOD PRODUCTS")).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: /I DESIGN & ENGINEER SOFTWARE/i,
      })
    ).toBeVisible();

    const contactLink = page.getByRole("link", { name: /CONTACT ME/i });
    const resumeBtn = page.getByRole("button", { name: /DOWNLOAD RESUME/i });
    await expect(contactLink).toHaveAttribute("href", "/contact");
    await expect(resumeBtn).toBeVisible();

    // 3. Team Collaboration Section
    await expect(page.getByText("about me!")).toBeVisible();
    await expect(page.getByText("WHAT'S UP")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "TEAM COLLABORATION" })
    ).toBeVisible();
    await expect(
      page.getByText(/90 days, one amazing team, and more bugs than I can count/i)
    ).toBeVisible();
    await expect(page.getByText("3-month internship!")).toBeVisible();

    // 4. Services Section
    await expect(
      page.getByRole("heading", { name: "SERVICES", exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "01. FULL STACK WEB DEVELOPMENT" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "02. BACKEND & API DEVELOPMENT" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "03. SaaS & BUSINESS APPLICATIONS" })
    ).toBeVisible();

    // 5. Existing Footer ("Let's build something exceptional")
    const footerHeading = page.getByRole("heading", { name: /LET'S BUILD/i });
    await footerHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await expect(footerHeading).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Let's Talk", exact: true })
    ).toBeVisible();

    // 6. Mascot Companion
    const mascot = page.getByRole("button", {
      name: /SK RAKIB Portfolio Mascot Companion/i,
    });
    await expect(mascot).toBeVisible();

    // 7. Capture Desktop Full Page Screenshot
    await page.screenshot({
      path: "screenshots/about-desktop-1440.png",
      fullPage: true,
    });
  });

  test("captures tablet 768x1024 full page", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/about");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);

    await expect(page.getByRole("heading", { name: "SK RAKIB" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "TEAM COLLABORATION" })
    ).toBeVisible();
    const tabletFooter = page.getByRole("heading", { name: /LET'S BUILD/i });
    await tabletFooter.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await expect(tabletFooter).toBeVisible();

    await page.screenshot({
      path: "screenshots/about-tablet-768.png",
      fullPage: true,
    });
  });

  test("captures mobile 390x844 full page without horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/about");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);

    await expect(page.getByRole("heading", { name: "SK RAKIB" })).toBeVisible();
    const mobileFooter = page.getByRole("heading", { name: /LET'S BUILD/i });
    await mobileFooter.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await expect(mobileFooter).toBeVisible();

    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth
    );
    expect(scrollWidth).toBeLessThanOrEqual(390);

    await page.screenshot({
      path: "screenshots/about-mobile-390.png",
      fullPage: true,
    });
  });
});
