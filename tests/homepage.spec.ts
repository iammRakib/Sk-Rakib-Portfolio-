import { test, expect } from "@playwright/test";

test.describe("Shared Shell & Homepage E2E", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders homepage hero with SK RAKIB branding and title", async ({
    page,
  }) => {
    await expect(page).toHaveTitle(/SK RAKIB/);
    const heroHeading = page.locator("h1");
    await expect(heroHeading).toBeVisible();
    await expect(heroHeading).toContainText("Engineering resilient full-stack systems");

    // Location detail verified in hero
    await expect(page.locator("main").getByText("Kolkata / Howrah, India", { exact: true })).toBeVisible();
  });

  test("renders shared header and verified internal navigation links", async ({
    page,
  }) => {
    const header = page.locator("header");
    await expect(header).toBeVisible();
    await expect(header.getByText("SK RAKIB")).toBeVisible();

    // Verify nav links presence in header
    const nav = header.getByRole("navigation", { name: "Primary Navigation" });
    if (await nav.isVisible()) {
      await expect(nav.getByRole("link", { name: "Home" })).toBeVisible();
      await expect(nav.getByRole("link", { name: "Selected Work" })).toBeVisible();
      await expect(nav.getByRole("link", { name: "Experience" })).toBeVisible();
      await expect(nav.getByRole("link", { name: "About" })).toBeVisible();
      await expect(nav.getByRole("link", { name: "Contact" })).toBeVisible();
    }
  });

  test("renders featured project trio with accurate status tags", async ({
    page,
  }) => {
    // CareerOS v2 is marked IN PROGRESS
    const careerOs = page.locator("article").filter({ hasText: "CareerOS v2" });
    await expect(careerOs).toBeVisible();
    await expect(careerOs.getByText("In Progress")).toBeVisible();
    await expect(careerOs.getByText("Private Repository")).toBeVisible();

    // VirtualOffice has client attribution and individual contributions
    const vo = page.locator("article").filter({ hasText: "VirtualOffice" });
    await expect(vo).toBeVisible();
    await expect(vo.getByText("Personal Module Contributions:")).toBeVisible();

    // SpendWise has verified stack
    const spendwise = page.locator("article").filter({ hasText: "SpendWise" });
    await expect(spendwise).toBeVisible();
    await expect(spendwise.getByText("Full-Stack Personal Financial Management Platform")).toBeVisible();

    // Polar Mission callout
    const polar = page.locator("article").filter({ hasText: "Polar Mission" });
    await expect(polar).toBeVisible();
    await expect(polar.getByRole("link", { name: /Visit polarmission\.io/i })).toBeVisible();
  });

  test("renders experience snapshot with verified dates and recognition on about page", async ({
    page,
  }) => {
    // Professional Trajectory section removed from home page
    await expect(page.getByText("Professional Trajectory")).toHaveCount(0);

    // Verified on about page
    await page.goto("/about#experience");
    const experienceSection = page.locator("#experience");
    await expect(experienceSection).toBeVisible();

    // Kyptronix verified date
    await expect(experienceSection.getByText(/August 3, 2026/)).toBeVisible();
    await expect(experienceSection.getByText("Kyptronix LLP")).toBeVisible();

    // Zoblik verified date & Star Performer
    await expect(
      experienceSection.getByText(/September 2025 – January\/February 2026/)
    ).toBeVisible();
    await expect(experienceSection.getByText("Star Performer Award", { exact: true })).toBeVisible();
  });

  test("renders contact section and verifies footer is removed", async ({
    page,
  }) => {
    // Contact CTA
    const contactSection = page.locator("section").filter({
      hasText: "Professional Inquiries",
    });
    await expect(contactSection).toBeVisible();
    const mailLink = contactSection.getByRole("link", {
      name: "iamskrakib.2005@gmail.com",
    });
    await expect(mailLink).toHaveAttribute("href", "mailto:iamskrakib.2005@gmail.com");

    // Verified GitHub and LinkedIn links in Contact CTA
    const githubLink = contactSection.getByRole("link", { name: /GitHub/i });
    await expect(githubLink).toHaveAttribute("href", "https://github.com/iammRakib");
    await expect(githubLink).toHaveAttribute("target", "_blank");

    const linkedinLink = contactSection.getByRole("link", { name: /LinkedIn/i });
    await expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/skrakib007"
    );
    await expect(linkedinLink).toHaveAttribute("target", "_blank");

    // Global footer removed across all pages
    const footer = page.locator("footer");
    await expect(footer).toHaveCount(0);
  });

  test("mobile navigation operates with correct open/close and escape behavior", async ({
    page,
  }) => {
    // Only test mobile menu when trigger is visible (narrow viewports)
    const menuButton = page.getByRole("button", {
      name: "Open mobile navigation menu",
    });

    if (await menuButton.isVisible()) {
      await menuButton.click();
      const dialog = page.getByRole("dialog", { name: "Site Navigation" });
      await expect(dialog).toBeVisible();

      // Verify internal links inside drawer
      await expect(dialog.getByRole("link", { name: "Home" })).toBeVisible();
      await expect(
        dialog.getByRole("link", { name: "Selected Work" })
      ).toBeVisible();

      // Test closing via close button
      const closeButton = page.getByRole("button", {
        name: "Close mobile navigation menu",
      });
      await closeButton.click();
      await expect(dialog).not.toBeVisible();

      // Test closing via Escape key
      await menuButton.click();
      await expect(dialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).not.toBeVisible();
    }
  });
});

