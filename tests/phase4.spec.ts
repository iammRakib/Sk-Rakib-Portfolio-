import { test, expect } from "@playwright/test";

test.describe("Phase 4: About, Lab, and Contact Polish", () => {
  test.describe("About Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/about");
    });

    test("displays verified profile and engineering background", async ({ page }) => {
      await expect(page.locator("h1")).toContainText("About SK RAKIB");
      await expect(page.getByText("Full-Stack Developer based in Kolkata / Howrah, India")).toBeVisible();
    });

    test("renders categorized technical skills matrix", async ({ page }) => {
      await expect(page.getByRole("heading", { name: "Technical Skills & Competencies" })).toBeVisible();
      await expect(page.getByText("Languages & Fundamentals")).toBeVisible();
      await expect(page.getByText("Frontend Architecture")).toBeVisible();
      await expect(page.getByText("Backend & Systems")).toBeVisible();
      await expect(page.getByText("Databases & Persistence")).toBeVisible();
      await expect(page.getByText("Engineering Tooling & QA")).toBeVisible();

      // Check specific verified skills
      await expect(page.getByText("TypeScript", { exact: true })).toBeVisible();
      await expect(page.getByText("Next.js (App Router)", { exact: true })).toBeVisible();
      await expect(page.getByText("Java (DSA & Algorithms)", { exact: true })).toBeVisible();
    });

    test("renders verified experience record with Star Performer award", async ({ page }) => {
      await expect(page.getByRole("heading", { name: "Experience Record" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Full Stack Developer Intern" })).toBeVisible();
      await expect(page.getByText("Kyptronix LLP · Kolkata, India (Onsite)")).toBeVisible();

      await expect(page.getByRole("heading", { name: "JavaScript Intern" })).toBeVisible();
      await expect(page.getByText("Zoblik International · Remote / Hybrid (Internship)")).toBeVisible();
      await expect(page.getByText("Star Performer Award").first()).toBeVisible();
    });

    test("renders verified education and certifications", async ({ page }) => {
      await expect(page.getByRole("heading", { name: "B.Tech in Computer Science & Engineering" })).toBeVisible();
      await expect(page.getByText("Seacom Engineering College (MAKAUT)")).toBeVisible();

      await expect(page.getByText("Meta Front-End Developer Professional Certificate")).toBeVisible();
      await expect(page.getByText("30 Days of Coding Program")).toBeVisible();
      await expect(page.getByText("Runner-Up — ByteBlitz 2.0")).toBeVisible();
    });
  });

  test.describe("Interactive Lab Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/lab");
    });

    test("displays all 3 sandbox experiments", async ({ page }) => {
      await expect(page.locator("h1")).toContainText("Interactive Lab");
      await expect(page.getByRole("heading", { name: "Binary Search State Machine" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Spring Physics Particle Force-Field" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "AES-256-GCM Token Encryption Visualizer" })).toBeVisible();
    });

    test("steps through binary search state machine", async ({ page }) => {
      const stepCounter = page.getByText(/Step \d+ of \d+/);
      await expect(stepCounter).toBeVisible();

      const nextButton = page.getByRole("button", { name: "Next Step" });
      await nextButton.click();
      await expect(page.getByText("Step 2 of")).toBeVisible();

      const resetButton = page.getByRole("button", { name: "Reset" }).first();
      await resetButton.click();
      await expect(page.getByText("Step 1 of")).toBeVisible();
    });

    test("interacts with spring canvas controls", async ({ page }) => {
      const canvas = page.locator("canvas");
      await expect(canvas).toBeVisible();

      const toggleButton = page.getByRole("button", { name: /Pause|Simulate/ });
      await expect(toggleButton).toBeVisible();
      await toggleButton.click();

      const resetGrid = page.getByRole("button", { name: "Reset Grid" });
      await expect(resetGrid).toBeVisible();
      await resetGrid.click();
    });

    test("interacts with cryptographic AES-256-GCM visualizer and tamper test", async ({ page }) => {
      // Check initial verified state
      await expect(page.getByText("Authentication Tag Verified — Data Integrity Confirmed")).toBeVisible();

      // Check tamper simulation checkbox
      const tamperCheckbox = page.getByLabel("Simulate 1-Bit Data Tampering");
      await tamperCheckbox.check();

      // Verify tamper rejection is displayed
      await expect(page.getByText("OperationError: MAC Verification Failed (Tamper Blocked)")).toBeVisible();

      // Uncheck and verify restoration
      await tamperCheckbox.uncheck();
      await expect(page.getByText("Authentication Tag Verified — Data Integrity Confirmed")).toBeVisible();

      // Preset selection
      await page.getByRole("button", { name: "API Secret" }).click();
      const tokenInput = page.getByLabel("Plaintext Secret to Encrypt at Rest");
      await expect(tokenInput).toHaveValue("mock_api_secret_placeholder_not_a_real_key");
    });
  });

  test.describe("Contact Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/contact");
    });

    test("displays primary contact dispatch and copy button", async ({ page }) => {
      await expect(page.locator("h1")).toContainText("Get in Touch");

      const emailLink = page.locator("main").getByRole("link", { name: "iamskrakib.2005@gmail.com" });
      await expect(emailLink).toHaveAttribute("href", "mailto:iamskrakib.2005@gmail.com");

      const copyButton = page.getByRole("button", { name: "Copy Email Address" });
      await expect(copyButton).toBeVisible();
    });

    test("displays pre-formatted inquiry shortcuts", async ({ page }) => {
      await expect(page.getByText("Pre-Formatted Inquiries")).toBeVisible();
      await expect(page.getByText("Full-Stack Software Engineering Role")).toBeVisible();
      await expect(page.getByText("Client Project / SaaS Development")).toBeVisible();
      await expect(page.getByText("Technical Architecture & Collaboration")).toBeVisible();
    });

    test("displays verified professional links and live IST time", async ({ page }) => {
      const linkedin = page.locator("main").getByRole("link", { name: "linkedin.com/in/skrakib007" });
      await expect(linkedin).toHaveAttribute("href", "https://www.linkedin.com/in/skrakib007");

      const github = page.locator("main").getByRole("link", { name: "github.com/iammRakib" });
      await expect(github).toHaveAttribute("href", "https://github.com/iammRakib");

      await expect(page.locator("main").getByText("Location: Kolkata / Howrah, India")).toBeVisible();
      await expect(page.getByText(/IST|India Standard Time/)).toBeVisible();
    });
  });
});
