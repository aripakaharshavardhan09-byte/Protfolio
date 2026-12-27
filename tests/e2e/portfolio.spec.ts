import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [320, 360, 375, 390, 414, 480, 768, 1024, 1280, 1440, 1920];

test.describe("AHV Cinematic & Responsive Verification (v4)", () => {
  test("intro screenshot (corrected AHV, dimensional name, NO subtitle, NO button, energy line)", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Desktop intro screenshot only");
    await page.goto("/");
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await expect(intro.getByText(/AI & ML DEVELOPER/i)).toHaveCount(0);
    await expect(intro.getByRole("button", { name: /Enter Portfolio/i })).toHaveCount(0);
    await expect(intro.getByLabel("ARIPAKA HARSHA VARDHAN")).toBeVisible();

    const logoSvg = intro.getByLabel("AHV");
    await expect(logoSvg.locator("rect, circle, polygon")).toHaveCount(0);
    // Verify corrected A-H separation: no path bridges x=36..44 at mid height
    const pathDs = await logoSvg.locator("path").evaluateAll((els) =>
      els.map((el) => el.getAttribute("d") || ""),
    );
    expect(pathDs.some((d) => d.includes("M14.2 27.5 L29.8 27.5"))).toBe(true);
    expect(pathDs.some((d) => d.includes("M44 25 L68 25"))).toBe(true);
    expect(pathDs.some((d) => d.includes("L66 23") || d.includes("L66 25") || d.includes("L68 26"))).toBe(false);

    // Wait for Stage 4 energy line to show (~3.25s)
    await page.waitForTimeout(3250);
    await expect(intro).toBeVisible();
    await page.screenshot({ path: "test-results/v4-intro.png", fullPage: false });

    // Click anywhere to enter immediately
    await intro.click({ position: { x: 100, y: 100 } });
    await expect(intro).toBeHidden();
  });

  test("intro auto-enters after 1.5s energy line hold", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Single auto-enter check on desktop");
    await page.goto("/");
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await page.waitForTimeout(3100);
    await expect(intro).toBeVisible();
    // Should dismiss after ~4.35s + 0.64s fade (~5.0s)
    await expect(intro).toBeHidden({ timeout: 3500 });
  });

  test("scroll-aware nav, portrait energy ripple, contact/footer, and 11 viewports", async ({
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

    // Hero screenshot
    await page.screenshot({
      path: `test-results/v4-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // Header visible at top
    const header = page.locator("header").first();
    await expect(header).toHaveCSS("opacity", "1");

    // Portrait energy ripple interaction (stationary portrait, custom ripple + particles)
    const portraitBtn = page.getByRole("button", {
      name: /Portrait of Aripaka Harsha Vardhan/i,
    });
    await portraitBtn.scrollIntoViewIfNeeded();
    await portraitBtn.click();
    await expect(page.locator(".ahv-energy-ripple").first()).toBeVisible();
    if (testInfo.project.name === "desktop") {
      await page.waitForTimeout(160);
      await page.screenshot({ path: "test-results/v4-portrait-ripple.png", fullPage: false });
    }

    // Scroll down smoothly -> header hides
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(450);
    const hiddenClass = await header.getAttribute("class");
    expect(hiddenClass).toContain("-translate-y-[115%]");

    // Scroll up -> header reappears
    await page.evaluate(() => window.scrollTo(0, 450));
    await page.waitForTimeout(450);
    const shownClass = await header.getAttribute("class");
    expect(shownClass).toContain("translate-y-0");

    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(400);
    const footer = page.locator("footer");
    await expect(footer).toContainText("© 2026 Aripaka Harsha Vardhan");
    await expect(footer.getByRole("link", { name: "Resume" })).toHaveCount(0);
    await page.screenshot({
      path: `test-results/v4-${testInfo.project.name}-footer.png`,
      fullPage: false,
    });

    // 11-viewport horizontal overflow sweep (run once on desktop project)
    if (testInfo.project.name === "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      for (const width of VIEWPORTS) {
        await page.setViewportSize({ width, height: width < 640 ? 740 : 900 });
        await page.waitForTimeout(120);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `Horizontal overflow at width ${width}px`).toBeLessThanOrEqual(2);
        if (width === 320) {
          await page.screenshot({ path: "test-results/v4-mobile-320.png", fullPage: false });
        }
      }
      await page.setViewportSize({ width: 1440, height: 900 });
    }

    expect(errors).toEqual([]);
  });
});
