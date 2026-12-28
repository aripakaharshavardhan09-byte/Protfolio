import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [320, 360, 375, 390, 414, 480, 768, 1024, 1280, 1440, 1920];

test.describe("AHV 3D Diamond-Cut Opening & Portfolio Verification (v5)", () => {
  test("real 3D extruded AHV intro screenshot + assertions", async ({ page }, testInfo) => {
    await page.goto("/");
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await expect(intro.locator("canvas")).toBeVisible();
    await expect(intro.getByLabel("ARIPAKA HARSHAVARDHAN")).toBeVisible();
    await expect(intro.getByText(/AI & ML DEVELOPER/i)).toHaveCount(0);
    await expect(intro.getByRole("button", { name: /Enter Portfolio/i })).toHaveCount(0);

    // Capture live Obsidian Chrome 3D sculpture + liquid-metal ribbons + Michroma name (~2.7s)
    await page.waitForTimeout(2700);
    await expect(intro).toBeVisible();
    await page.screenshot({
      path: `test-results/v6-intro-${testInfo.project.name}.png`,
      fullPage: false,
    });
    // Wait gracefully for auto-enter or dismiss via Escape without racing click stability
    await page.keyboard.press("Escape");
    await expect(intro).toBeHidden();
  });

  test("intro auto-enters after 1.5s energy line hold", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Single auto-enter check on desktop");
    await page.goto("/");
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await page.waitForTimeout(3100);
    await expect(intro).toBeVisible();
    await expect(intro).toBeHidden({ timeout: 3500 });
  });

  test("diamond-cut AHV SVG, scroll-aware nav, portrait ripple, footer, and 11 viewports", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await intro.click({ position: { x: 80, y: 80 } });
    await expect(intro).toBeHidden();
    await page.waitForTimeout(550);

    // Verify navbar diamond-cut AHV SVG (A without crossbar, H internal bar only, V dropping below baseline)
    const navLogo = page.locator("header").getByLabel("AHV", { exact: true });
    const polyPoints = await navLogo
      .locator("polygon")
      .evaluateAll((els) => els.map((e) => e.getAttribute("points") || ""));
    // A has 6 vertices (no crossbar)
    expect(polyPoints).toContain("8,45 16.5,45 32,16.5 47.5,45 56,45 32,4");
    // H internal bar strictly inside H (65.5..85.5)
    expect(polyPoints).toContain("65.5,24.2 85.5,24.2 85.5,31.4 65.5,31.4");
    // V plunges sharply below baseline (y=52)
    expect(polyPoints).toContain("94,11 102.5,11 112,39.5 128.5,11 137,11 112,52");

    await page.screenshot({
      path: `test-results/v5-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // Verify availability line and Hero Download Resume button are removed
    await expect(page.getByText(/Seeking internship opportunities/i)).toHaveCount(0);
    await expect(page.locator("#home").getByRole("link", { name: /Download Resume/i })).toHaveCount(0);

    // Verify new resume content is rendered cleanly + kinetic TechMarquee is visible
    await expect(page.getByLabel("Technology showcase ticker")).toBeVisible();
    await expect(page.locator("#skills").getByText("Socket.IO")).toBeVisible();
    await expect(page.locator("#skills").getByText("JWT")).toBeVisible();
    await expect(page.locator("#skills").getByText("AI/ML Basics")).toBeVisible();
    await expect(page.locator("#experience").getByText("C4GT-HUB (KIET)")).toBeVisible();

    if (testInfo.project.name === "desktop") {
      await page.screenshot({ path: "test-results/v7-hero-desktop.png", fullPage: false });
      await page.locator("#skills").scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await page.screenshot({ path: "test-results/v7-skills-desktop.png", fullPage: false });
    }

    // Portrait energy ripple check
    const portraitBtn = page.getByRole("button", {
      name: /Portrait of Aripaka Harsha Vardhan/i,
    });
    await portraitBtn.scrollIntoViewIfNeeded();
    await portraitBtn.click();
    await expect(page.locator(".ahv-energy-ripple").first()).toBeVisible();

    // Scroll-aware header hide & reveal
    const header = page.locator("header").first();
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(450);
    expect(await header.getAttribute("class")).toContain("-translate-y-[115%]");
    await page.evaluate(() => window.scrollTo(0, 450));
    await page.waitForTimeout(450);
    expect(await header.getAttribute("class")).toContain("translate-y-0");

    // 11-viewport zero-overflow check (on desktop runner)
    if (testInfo.project.name === "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      for (const width of VIEWPORTS) {
        await page.setViewportSize({ width, height: width < 640 ? 740 : 900 });
        await page.waitForTimeout(100);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `Overflow at ${width}px`).toBeLessThanOrEqual(2);
      }
      await page.setViewportSize({ width: 1440, height: 900 });
    }

    expect(errors).toEqual([]);
  });
});
