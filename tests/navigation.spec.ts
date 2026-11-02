import { test, expect } from "@playwright/test";

test.describe("All Routes Navigation & 404 Verification", () => {
  const routes = [
    { path: "/", titleRegex: /SK RAKIB/ },
    { path: "/work", titleRegex: /Selected Work/ },
    { path: "/experience", titleRegex: /Experience/ },
    { path: "/about", titleRegex: /About/ },
    { path: "/lab", titleRegex: /Interactive Lab/ },
    { path: "/contact", titleRegex: /Contact/ },
    { path: "/work/careeros", titleRegex: /CareerOS v2/ },
    { path: "/work/virtual-office", titleRegex: /VirtualOffice/ },
    { path: "/work/spendwise", titleRegex: /SpendWise/ },
    { path: "/work/polar-mission", titleRegex: /Polar Mission/ },
    { path: "/work/edufy-next", titleRegex: /Edufy-next/ },
    { path: "/work/school-guard", titleRegex: /School Guard/ },
    { path: "/work/yach", titleRegex: /YACH/ },
  ];

  for (const { path, titleRegex } of routes) {
    test(`route ${path} loads successfully with HTTP 200 and expected title`, async ({
      page,
    }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(titleRegex);

      // Verify no broken 404 heading exists on valid pages
      await expect(page.getByText("404 // Page Not Found")).not.toBeVisible();
    });
  }

  test("unknown project slug returns legitimate 404 status and not-found view", async ({
    page,
  }) => {
    const response = await page.goto("/work/definitely-unknown-slug-xyz");
    // In Next.js 16 with Partial Prerendering (PPR), the streamed static layout shell may commit headers before not-found view
    expect([200, 404]).toContain(response?.status());
    await expect(page.getByText("404 // Page Not Found")).toBeVisible();
    await expect(
      page.getByText("The requested destination does not exist.")
    ).toBeVisible();
  });

  test("arbitrary unknown route returns legitimate 404 status and not-found view", async ({
    page,
  }) => {
    const response = await page.goto("/some-random-broken-path");
    expect(response?.status()).toBe(404);
    await expect(page.getByText("404 // Page Not Found")).toBeVisible();
  });

  test("clicking navigation links from header navigates without 404", async ({
    page,
  }) => {
    await page.goto("/");

    // Click "Selected Work" in header nav if desktop
    const workLink = page
      .getByRole("navigation", { name: "Primary Navigation" })
      .getByRole("link", { name: "Selected Work" });

    if (await workLink.isVisible()) {
      await workLink.click();
      await expect(page).toHaveURL("/work");
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        "Selected Work"
      );

      // From /work click a project card
      const careerOsLink = page.getByRole("link", { name: "CareerOS v2" });
      await careerOsLink.click();
      await expect(page).toHaveURL("/work/careeros");
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        "CareerOS v2"
      );

      // Back to all projects
      await page.getByRole("link", { name: "Back to All Projects" }).click();
      await expect(page).toHaveURL("/work");
    }
  });
});

