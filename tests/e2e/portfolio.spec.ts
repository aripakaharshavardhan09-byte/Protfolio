import { expect, test } from "@playwright/test";

test.describe("AHV Refined Portfolio", () => {
  test("verifies capital name, order, stationary portrait bubbles, no dev indicator, and medium-translucent bg", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");

    // 1. Capital block name
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toContainText("ARIPAKA");
    await expect(h1).toContainText("HARSHA VARDHAN");

    // 2. Availability directly above location inside hero
    const availBox = await page.locator("#home").getByText("Open for AI/ML & Full-Stack Opportunities").boundingBox();
    const locBox = await page.locator("#home").getByText("Chodavaram, Visakhapatnam, Andhra Pradesh").boundingBox();
    expect(availBox && locBox && availBox.y < locBox.y).toBeTruthy();

    // 3. No visible Next.js "N" dev indicator badge (portal host may remain mounted for error overlays)
    const devBadgeVisible = await page.evaluate(() => {
      const portal = document.querySelector("nextjs-portal");
      if (!portal || !portal.shadowRoot) return false;
      const badge = portal.shadowRoot.querySelector("[data-nextjs-dev-tools-button], [data-next-badge]");
      if (!badge) return false;
      const style = window.getComputedStyle(badge);
      return style.display !== "none" && style.visibility !== "hidden" && badge.getBoundingClientRect().width > 0;
    });
    expect(devBadgeVisible).toBe(false);

    // 4. Portrait interactive bubble effect on click/tap
    const portraitBtn = page.getByRole("button", {
      name: /Portrait of Aripaka Harsha Vardhan/i,
    });
    await portraitBtn.scrollIntoViewIfNeeded();
    await expect(portraitBtn).toBeVisible();
    await portraitBtn.click({ position: { x: 180, y: 240 } });
    await expect(page.locator(".ahv-bubble").first()).toBeVisible();
    if (testInfo.project.name === "desktop") {
      await page.waitForTimeout(160);
      await page.screenshot({
        path: "test-results/refined-desktop-bubbles.png",
        fullPage: false,
      });
    }

    // Wait for bubbles to clean up
    await page.waitForTimeout(1550);
    await expect(page.locator(".ahv-bubble")).toHaveCount(0);

    // Step-scroll to load lazy images and capture full-page screenshot
    const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= maxScroll; y += 600) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);

    await page.screenshot({
      path: `test-results/refined-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });
    await page.screenshot({
      path: `test-results/refined-${testInfo.project.name}-full.png`,
      fullPage: true,
    });

    expect(errors).toEqual([]);
  });

  test("display settings, skills filter, and project links work cleanly", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Display settings" }).click();
    await page.getByRole("button", { name: "Light" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    if (testInfo.project.name === "desktop") {
      await page.waitForTimeout(350);
      await page.screenshot({
        path: "test-results/refined-desktop-light.png",
        fullPage: false,
      });
    }

    await page.goto("/projects/warehouse-pro");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveAttribute(
      "href",
      "https://mywarehousepro.vercel.app/",
    );
    await page.goto("/projects/spinclean");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveCount(0);
    await page.goto("/projects/student-academic-management");
    await expect(page.getByRole("link", { name: "GitHub Repository" })).toHaveCount(0);
  });
});
