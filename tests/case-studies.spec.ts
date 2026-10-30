import { test, expect } from "@playwright/test";

test.describe("Phase 3: Work Archive & Case Studies", () => {
  test("work archive renders all projects and supports category filtering", async ({
    page,
  }) => {
    await page.goto("/work");
    await expect(page).toHaveTitle(/Selected Work/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Selected Work"
    );

    // Initial count: all 7 projects visible
    const cards = page.locator("article");
    await expect(cards).toHaveCount(7);

    // Filter by 'Agentic Systems' -> only CareerOS
    const agenticFilter = page.getByRole("button", {
      name: /Agentic Systems/i,
    });
    await agenticFilter.click();
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator("article")).toContainText("CareerOS v2");

    // Filter by 'Enterprise SaaS' -> only VirtualOffice
    const saasFilter = page.getByRole("button", { name: /Enterprise SaaS/i });
    await saasFilter.click();
    await expect(page.locator("article")).toHaveCount(1);
    await expect(page.locator("article")).toContainText("VirtualOffice");

    // Reset to 'All' -> 7 projects
    const allFilter = page.getByRole("button", { name: /^All/i });
    await allFilter.click();
    await expect(page.locator("article")).toHaveCount(7);
  });

  test("CareerOS v2 case study accurately displays In Progress status and no public repo", async ({
    page,
  }) => {
    await page.goto("/work/careeros");
    await expect(page).toHaveTitle(/CareerOS v2/);

    // In Progress badge
    await expect(page.getByText("In Progress").first()).toBeVisible();

    // Private repository tag
    await expect(page.getByText("Private Repository")).toBeVisible();

    // Verify absence of public source code link in project header
    const headerRepoLink = page.getByRole("link", {
      name: "GitHub",
      exact: true,
    });
    await expect(headerRepoLink).toHaveCount(0);

    // Implementation Status matrix present
    await expect(page.getByText("VERIFIED IMPLEMENTED")).toBeVisible();
    await expect(page.getByText("MOCKED OR IN PROGRESS")).toBeVisible();
    await expect(
      page.getByText("192 passing unit/integration tests")
    ).toBeVisible();

    // Monorepo architecture layers
    await expect(page.getByText("Client (apps/web)")).toBeVisible();
    await expect(page.getByText("API Gateway (apps/api)")).toBeVisible();
    await expect(page.getByText("Persistence & Crypto (packages/database)")).toBeVisible();
  });

  test("VirtualOffice case study accurately delineates contributions and renders screenshots", async ({
    page,
  }) => {
    await page.goto("/work/virtual-office");
    await expect(page).toHaveTitle(/VirtualOffice/);

    // Contribution attribution section
    await expect(page.getByText("Verified Contribution Boundaries")).toBeVisible();
    await expect(
      page.getByText("Engineered client-facing features, module workflows, and integrated backend APIs")
    ).toBeVisible();

    // Verified screenshots
    const images = page.locator("figure img");
    await expect(images.first()).toBeVisible();
    await expect(page.getByText("Fig. 1")).toBeVisible();
    await expect(page.getByText("Fig. 2")).toBeVisible();
  });

  test("Polar Mission case study includes approved public link and design fidelity context", async ({
    page,
  }) => {
    await page.goto("/work/polar-mission");
    await expect(page).toHaveTitle(/Polar Mission/);

    // Approved live link
    const liveLink = page.getByRole("link", { name: "Live Site" });
    await expect(liveLink).toBeVisible();
    await expect(liveLink).toHaveAttribute("href", "https://polarmission.io");
    await expect(liveLink).toHaveAttribute("target", "_blank");

    // Figma fidelity context
    await expect(
      page.getByText("High-fidelity frontend engineering translating complex Figma design systems")
    ).toBeVisible();
  });

  test("SpendWise case study verifies full-stack personal product and GitHub link", async ({
    page,
  }) => {
    await page.goto("/work/spendwise");
    await expect(page).toHaveTitle(/SpendWise/);

    // GitHub repository link
    const repoLink = page.getByRole("link", { name: "GitHub", exact: true });
    await expect(repoLink).toBeVisible();
    await expect(repoLink).toHaveAttribute(
      "href",
      "https://github.com/iammRakib/SpendWise-Expense-Tracker-"
    );

    // JWT and MongoDB isolation details
    await expect(page.getByText("Stateless JWT Auth Flow")).toBeVisible();
    await expect(page.getByText("MongoDB Aggregation Analytics")).toBeVisible();
  });

  test("case study pagination navigates sequentially across projects", async ({
    page,
  }) => {
    await page.goto("/work/careeros");

    // Next project link should lead to VirtualOffice
    const nextLink = page
      .getByRole("navigation", { name: "Case Study Pagination" })
      .getByRole("link", { name: /NEXT PROJECT/i });
    await expect(nextLink).toBeVisible();
    await nextLink.click();

    await expect(page).toHaveURL("/work/virtual-office");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "VirtualOffice"
    );

    // Previous project link should lead back to CareerOS
    const prevLink = page
      .getByRole("navigation", { name: "Case Study Pagination" })
      .getByRole("link", { name: /PREVIOUS PROJECT/i });
    await expect(prevLink).toBeVisible();
    await prevLink.click();

    await expect(page).toHaveURL("/work/careeros");
  });
});
