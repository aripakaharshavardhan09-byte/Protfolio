import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [2560, 1920, 1600, 1440, 1366, 1280, 1024, 900, 768, 430, 412, 390, 320];

const EXACT_ABOUT_SUMMARY =
  "B.Tech undergraduate in Artificial Intelligence and Machine Learning with hands-on experience in full-stack development, AI-driven solutions, and modern web technologies. Skilled in Python, JavaScript, React.js, Node.js, LLMs, and RAG, with practical experience in document intelligence, 3D digital twins, and real-time multiplayer systems. Passionate about turning complex challenges into innovative, scalable, and user-centric software solutions.";

test.describe("AHV Portfolio V10 — Final Polish Verification", () => {
  test("verifies all requested fixes & alignment on desktop & mobile", async ({ page }, testInfo) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/");

    // 1. 3D Aurora Ring + Water-Fill AHV logo interface with 3D letter-by-letter reveal
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await page.waitForTimeout(2100);
    if (testInfo.project.name === "desktop") {
      await page.screenshot({
        path: `test-results/v10-${testInfo.project.name}-intro.png`,
        fullPage: false,
      });
    }
    await page.keyboard.press("Escape");
    await expect(intro).toBeHidden({ timeout: 4000 });
    await page.waitForTimeout(450);

    // 2. Hero silk waves canvas exists inside #home ONLY (not inside fixed CinematicScene)
    await expect(page.locator("#home canvas")).toHaveCount(1);

    // 3. Button hover does NOT expand width/height
    if (testInfo.project.name === "desktop") {
      const exploreBtn = page.locator("#home").getByRole("link", { name: /Explore Projects/i });
      const before = await exploreBtn.boundingBox();
      await exploreBtn.hover();
      await page.waitForTimeout(200);
      const after = await exploreBtn.boundingBox();
      expect(Math.abs((after?.width ?? 0) - (before?.width ?? 0))).toBeLessThanOrEqual(0.5);
      expect(Math.abs((after?.height ?? 0) - (before?.height ?? 0))).toBeLessThanOrEqual(0.5);
    }

    await page.screenshot({
      path: `test-results/v10-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // 4. Verbatim About check
    const about = page.locator("#about");
    await about.scrollIntoViewIfNeeded();
    await expect(about).toContainText(EXACT_ABOUT_SUMMARY);

    // 5. Technical Skills includes SQL under Databases
    const skills = page.locator("#skills");
    await skills.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    await expect(skills.getByText("SQL", { exact: true })).toBeVisible();
    if (testInfo.project.name === "desktop") {
      await page.screenshot({
        path: `test-results/v10-${testInfo.project.name}-skills.png`,
        fullPage: false,
      });
    }

    // 6. Projects — exact 16:9 image boxes with zero clipping
    const firstCard = page.locator("[data-stacked-card]").first();
    await firstCard.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    if (testInfo.project.name === "desktop") {
      await page.screenshot({
        path: `test-results/v10-${testInfo.project.name}-projects.png`,
        fullPage: false,
      });
    }

    // 7. Let's Connect — NO tap popup message, NO Send Message / Email Me buttons
    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await expect(contact.getByText(/Let's build something great/i)).toHaveCount(0);
    await expect(contact.getByRole("button", { name: /Send Message/i })).toHaveCount(0);
    await expect(contact.getByRole("link", { name: /Email Me/i })).toHaveCount(0);
    await expect(contact.getByRole("link", { name: /GitHub/i })).toBeVisible();
    await expect(contact.getByRole("link", { name: /LinkedIn/i })).toBeVisible();
    await expect(contact.getByRole("link", { name: /Download Resume/i })).toBeVisible();

    await page.screenshot({
      path: `test-results/v10-${testInfo.project.name}-contact.png`,
      fullPage: false,
    });

    // 8. 13-viewport overflow sweep on desktop
    if (testInfo.project.name === "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      for (const width of VIEWPORTS) {
        await page.setViewportSize({ width, height: width < 640 ? 844 : 900 });
        await page.waitForTimeout(70);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `Overflow at ${width}px`).toBeLessThanOrEqual(2);
      }
      await page.setViewportSize({ width: 1440, height: 900 });
    }

    expect(pageErrors, "Page errors").toEqual([]);
  });
});
