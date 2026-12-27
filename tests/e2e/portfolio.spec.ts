import { expect, test } from "@playwright/test";

test.describe("AHV Final Portfolio Verification", () => {
  test("intro splash plays AHV + HARSHA VARDHAN ARIPAKA then transitions to Home", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");

    const intro = page.getByRole("dialog", { name: "AHV Opening Introduction" });
    await expect(intro).toBeVisible();
    await expect(intro.getByText(/HARSHA VARDHAN/i)).toBeVisible();
    await expect(intro.getByText(/ARIPAKA/i)).toBeVisible();

    if (testInfo.project.name === "desktop") {
      await page.waitForTimeout(1150);
      await page.screenshot({ path: "test-results/intro-splash-desktop.png", fullPage: false });
    }

    await intro.getByRole("button", { name: "Enter Portfolio" }).click();
    await expect(intro).toBeHidden();

    // Hero verification
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toContainText("ARIPAKA");
    await expect(h1).toContainText("HARSHA VARDHAN");

    const availBox = await page
      .locator("#home")
      .getByText("Open for AI/ML & Full-Stack Opportunities")
      .boundingBox();
    const locBox = await page
      .locator("#home")
      .getByText("Chodavaram, Visakhapatnam, Andhra Pradesh")
      .boundingBox();
    expect(availBox && locBox && availBox.y < locBox.y).toBeTruthy();

    // Verify no visible Next.js dev badge
    const devBadgeVisible = await page.evaluate(() => {
      const portal = document.querySelector("nextjs-portal");
      if (!portal || !portal.shadowRoot) return false;
      const badge = portal.shadowRoot.querySelector(
        "[data-nextjs-dev-tools-button], [data-next-badge]",
      );
      if (!badge) return false;
      const style = window.getComputedStyle(badge);
      return (
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        badge.getBoundingClientRect().width > 0
      );
    });
    expect(devBadgeVisible).toBe(false);

    // Portrait click bubble burst + cleanup
    const portraitBtn = page.getByRole("button", {
      name: /Portrait of Aripaka Harsha Vardhan/i,
    });
    await portraitBtn.scrollIntoViewIfNeeded();
    await portraitBtn.click({ position: { x: 180, y: 240 } });
    await expect(page.locator(".ahv-bubble").first()).toBeVisible();
    await page.waitForTimeout(1550);
    await expect(page.locator(".ahv-bubble")).toHaveCount(0);

    // Step-scroll page so lazy covers load
    const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= maxScroll; y += 600) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(100);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(350);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);

    await page.screenshot({
      path: `test-results/final-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });
    await page.screenshot({
      path: `test-results/final-${testInfo.project.name}-full.png`,
      fullPage: true,
    });

    // Reload within same session should NOT replay splash
    await page.reload();
    await page.waitForTimeout(400);
    await expect(intro).toHaveCount(0);

    expect(errors).toEqual([]);
  });

  test("laptop, tablet, and small mobile alignment have zero overflow", async ({
    page,
  }, testInfo) => {
    if (testInfo.project.name !== "desktop") return;
    await page.addInitScript(() => window.sessionStorage.setItem("ahv_intro_seen", "true"));

    for (const vp of [
      { width: 1280, height: 800 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 360, height: 800 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto("/");
      await page.waitForTimeout(200);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `Overflow at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(2);
      if (vp.width === 1280) {
        await page.screenshot({ path: "test-results/final-laptop-1280.png", fullPage: false });
      }
    }
  });
});
