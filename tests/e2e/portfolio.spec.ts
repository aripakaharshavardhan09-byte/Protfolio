import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [360, 390, 430, 768, 1024, 1366, 1440, 1920];

test.describe("AHV Portfolio V5 — Approved Hero & Alternating Skills Timeline", () => {
  test("hero Reference 01, developer character cutout, social sidebar, Reference 02 skills timeline, PROJECTS", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(intro).toBeHidden({ timeout: 3000 });
    await page.waitForTimeout(550);

    // 1. Exact V5 Hero heading: ARIPAKA / HARSHA / VARDHAN
    const h1 = page.locator("#hero-heading");
    await expect(h1).toContainText("ARIPAKA");
    await expect(h1).toContainText("HARSHA");
    await expect(h1).toContainText("VARDHAN");

    // 2. Developer character cutout visible (NO 3D robot!)
    const charBtn = page.getByRole("button", { name: /waving developer character/i });
    await expect(charBtn).toBeVisible();
    await charBtn.click();
    await expect(page.getByText(/Hi!|Hello!|Welcome to my portfolio!/i)).toBeVisible();

    // 3. Exact Hero buttons: Explore Projects + Resume
    await expect(page.locator("#home").getByRole("link", { name: /Explore Projects/i })).toBeVisible();
    await expect(page.locator("#home").getByRole("link", { name: /^Resume$/i })).toBeVisible();

    // 4. Fixed left-side SocialSidebar visible on desktop
    if (testInfo.project.name === "desktop") {
      await expect(page.getByRole("complementary", { name: "Social links" })).toBeVisible();
    }

    await page.screenshot({
      path: `test-results/v10-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // 5. Scroll to Technical Skills -> Reference 02 alternating timeline (6 categories, zero boxes!)
    const skills = page.locator("#skills");
    await skills.scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
    await expect(skills.locator("#skills-heading")).toHaveText("Technical Skills");
    await expect(skills.getByText("Technologies I use to build intelligent systems.")).toBeVisible();
    for (const cat of [
      "Programming Languages",
      "Frontend Development",
      "Backend Development",
      "Databases",
      "AI / ML Basics",
      "Tools",
    ]) {
      await expect(skills.getByText(cat)).toBeVisible();
    }

    await page.screenshot({
      path: `test-results/v10-${testInfo.project.name}-skills.png`,
      fullPage: false,
    });

    // 6. Projects section heading & 5 glowing stacked deck cards
    await expect(page.locator("#projects-heading")).toHaveText("PROJECTS");
    expect(await page.locator("[data-stacked-card]").count()).toBe(5);

    // 7. Footer copyright & zero Photo upload pill
    const footer = page.locator("footer");
    await expect(footer).toContainText("© 2026 Aripaka Harsha Vardhan");
    await expect(footer.getByRole("link", { name: "Photo" })).toHaveCount(0);

    // 8. Responsive horizontal overflow check across 8 target viewports
    if (testInfo.project.name === "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      for (const width of VIEWPORTS) {
        await page.setViewportSize({ width, height: width < 640 ? 844 : 900 });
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
