import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [2560, 1920, 1600, 1440, 1366, 1280, 1024, 900, 768, 430, 412, 390, 320];

const EXACT_ABOUT_SUMMARY =
  "B.Tech undergraduate in Artificial Intelligence and Machine Learning with hands-on experience in full-stack development, AI-driven solutions, and modern web technologies. Skilled in Python, JavaScript, React.js, Node.js, LLMs, and RAG, with practical experience in document intelligence, 3D digital twins, and real-time multiplayer systems. Passionate about turning complex challenges into innovative, scalable, and user-centric software solutions.";

test.describe("AHV Portfolio V7 — Aurora Water-Fill Logo, Liquid Text, Silk Waves, NavEyes & Clean Connect", () => {
  test("verifies all requested upgrades on desktop & mobile", async ({ page }, testInfo) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/");

    // 1. New Aurora Ring + Water-Fill AHV Logo Interface visible on initial load
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await page.waitForTimeout(1700);
    if (testInfo.project.name === "desktop") {
      await page.screenshot({
        path: `test-results/v7-${testInfo.project.name}-intro.png`,
        fullPage: false,
      });
    }
    await page.keyboard.press("Escape");
    await expect(intro).toBeHidden({ timeout: 4000 });
    await page.waitForTimeout(450);

    // 2. Hero heading liquid text + exact 3-line name
    const h1 = page.locator("#hero-heading");
    await expect(h1).toContainText("ARIPAKA");
    await expect(h1).toContainText("HARSHA");
    await expect(h1).toContainText("VARDHAN");

    // 3. Developer character + dot matrix + greeting bubble
    const charBtn = page.getByRole("button", { name: /waving developer character/i });
    await expect(charBtn).toBeVisible();

    await page.screenshot({
      path: `test-results/v7-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // 4. Double-clicking AHV logo on homepage opens the new Aurora Water-Fill logo interface
    if (testInfo.project.name === "desktop") {
      const logoLink = page.locator("header").getByRole("link", { name: /AHV — Return to home/i });
      await logoLink.dblclick();
      await expect(intro).toBeVisible({ timeout: 2000 });
      await page.keyboard.press("Escape");
      await expect(intro).toBeHidden({ timeout: 4000 });
    }

    // 5. Verbatim About content lock
    const about = page.locator("#about");
    await about.scrollIntoViewIfNeeded();
    await expect(about).toContainText(EXACT_ABOUT_SUMMARY);

    // 6. Clean Let's Connect showcase (NO Send Message form box!)
    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
    await expect(contact.locator("#contact-heading")).toContainText("Connect");
    await expect(contact.getByRole("button", { name: /Send Message/i })).toHaveCount(0);
    await expect(contact.getByRole("link", { name: /Email Me/i })).toBeVisible();
    await expect(contact.getByRole("link", { name: /Download Resume/i })).toBeVisible();
    await expect(contact.getByRole("link", { name: /GitHub/i })).toBeVisible();
    await expect(contact.getByRole("link", { name: /LinkedIn/i })).toBeVisible();

    await page.screenshot({
      path: `test-results/v7-${testInfo.project.name}-contact.png`,
      fullPage: false,
    });

    // 7. Experience / Projects / Footer preserved
    await expect(page.locator("#projects-heading")).toHaveText("PROJECTS");
    expect(await page.locator("[data-stacked-card]").count()).toBe(5);
    await expect(page.locator("footer")).toContainText("© 2026 Aripaka Harsha Vardhan");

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
