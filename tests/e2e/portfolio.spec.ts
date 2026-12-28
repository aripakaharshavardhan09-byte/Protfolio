import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1440, 1920];

test.describe("AHV Robot Hero, Larger Skill Logos, PROJECTS Deck & Hide-on-Scroll Header (v9)", () => {
  test("hero robot centerpiece, HELLO tap lighting, cursor wave name, skills logos, PROJECTS deck, header hide/show", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(intro).toBeHidden({ timeout: 3000 });
    await page.waitForTimeout(600);

    // 1. Hero has NO profile image; replaced with large rotating 3D AI Robot
    await expect(page.locator("#home img")).toHaveCount(0);
    const robot = page.getByRole("button", { name: /Interactive AHV 3D AI Robot/i });
    await expect(robot).toBeVisible();

    // Tap 1 -> "HELLO !!"
    await robot.click();
    await expect(page.getByText("HELLO !!")).toBeVisible();

    // Desktop robot-head cursor size check (~42px) + hover over Hero name
    if (testInfo.project.name === "desktop") {
      await page.mouse.move(400, 300);
      await page.waitForTimeout(200);
      const cursor = page.getByTestId("robot-cursor-head");
      await expect(cursor).toBeVisible();
      const offsetW = await cursor.evaluate((el) => (el as HTMLElement).offsetWidth);
      expect(offsetW).toBeGreaterThanOrEqual(40);
      expect(offsetW).toBeLessThanOrEqual(46);
    }

    await page.screenshot({
      path: `test-results/v9-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // Tap 2 -> multi-tap cycles face lighting mood
    await robot.click();
    await page.waitForTimeout(200);

    // 2. TechMarquee completely removed
    await expect(page.locator("[aria-label='Verified technical skills marquee']")).toHaveCount(0);

    // 3. Scroll-hide header check starting cleanly from top: hides scrolling down, unhides scrolling up
    const header = page.locator("header").first();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.evaluate(() => window.scrollTo(0, 620));
    await page.waitForTimeout(450);
    expect(await header.getAttribute("class")).toContain("-translate-y-[120%]");

    await page.evaluate(() => window.scrollTo(0, 260));
    await page.waitForTimeout(450);
    expect(await header.getAttribute("class")).toContain("translate-y-0");

    // 4. Skills section larger logos & clean alignment
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    const skillSvgs = await page.locator("#skills ul li svg").count();
    expect(skillSvgs).toBeGreaterThanOrEqual(17);
    if (testInfo.project.name === "desktop") {
      await page.screenshot({ path: "test-results/v9-skills-desktop.png", fullPage: false });
    }

    // 5. Projects renamed to PROJECTS with glowing stacked deck cards
    await expect(page.locator("#projects-heading")).toHaveText("PROJECTS");
    expect(await page.locator("[data-stacked-card]").count()).toBe(5);
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
    if (testInfo.project.name === "desktop") {
      await page.screenshot({ path: "test-results/v9-projects-desktop.png", fullPage: false });
    }

    // 6. Footer has NO Photo link
    const footer = page.locator("footer");
    await expect(footer).toContainText("© 2026 Aripaka Harsha Vardhan");
    await expect(footer.getByRole("link", { name: "Photo" })).toHaveCount(0);

    // 7. Zero overflow across all 8 widths
    if (testInfo.project.name === "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      for (const width of VIEWPORTS) {
        await page.setViewportSize({ width, height: width < 640 ? 740 : 900 });
        await page.waitForTimeout(90);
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
