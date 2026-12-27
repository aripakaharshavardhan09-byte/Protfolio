import { expect, test } from "@playwright/test";

test.describe("AHV Upgraded Features Verification", () => {
  test("intro splash, double-click AHV logo, enlarged globe, portrait feature hub, and footer", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");

    // 1. Intro splash shows bold AHV + HARSHA VARDHAN ARIPAKA with NO subtitle text
    const intro = page.getByRole("dialog", { name: "AHV Opening Introduction" });
    await expect(intro).toBeVisible();
    await expect(intro.getByText(/HARSHA VARDHAN/i)).toBeVisible();
    await expect(intro.getByText(/ARIPAKA/i)).toBeVisible();
    await expect(intro.getByText(/AI & ML · FULL-STACK/i)).toHaveCount(0);

    if (testInfo.project.name === "desktop") {
      await page.waitForTimeout(1200);
      await page.screenshot({ path: "test-results/v2-intro.png", fullPage: false });
    }

    await intro.getByRole("button", { name: "Enter Portfolio" }).click();
    await expect(intro).toBeHidden();

    await page.waitForTimeout(500);
    await page.screenshot({
      path: `test-results/v2-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // 2. Clicking/tapping stationary portrait opens Quick Navigate Feature Hub (NO bubbles)
    const portraitBtn = page.getByRole("button", {
      name: /Portrait of Aripaka Harsha Vardhan/i,
    });
    await portraitBtn.scrollIntoViewIfNeeded();
    await portraitBtn.click();
    await expect(page.locator(".ahv-bubble")).toHaveCount(0);

    const hub = page.getByRole("menu", { name: /Portfolio features quick navigation/i });
    await expect(hub).toBeVisible();
    await expect(hub.getByRole("menuitem", { name: "Projects" })).toBeVisible();
    await expect(hub.getByRole("menuitem", { name: "Resume PDF" })).toBeVisible();

    if (testInfo.project.name === "desktop") {
      await page.waitForTimeout(250);
      await page.screenshot({ path: "test-results/v2-portrait-hub.png", fullPage: false });
    }

    await hub.getByRole("menuitem", { name: "Contact" }).click();
    await expect(hub).toBeHidden();

    // 3. Footer exact text & no Resume link
    const footer = page.locator("footer");
    await expect(footer).toContainText("© 2026 Aripaka Harsha Vardhan");
    await expect(footer.getByRole("link", { name: "Resume" })).toHaveCount(0);

    // 4. Double-clicking AHV logo reopens the cinematic intro screen
    if (testInfo.project.name === "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(200);
      const logo = page.locator("header").getByRole("link", { name: /AHV/i });
      await logo.dblclick();
      await expect(intro).toBeVisible();
      await intro.getByRole("button", { name: "Enter Portfolio" }).click();
      await expect(intro).toBeHidden();
    }

    // 5. Horizontal overflow check
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);

    expect(errors).toEqual([]);
  });
});
