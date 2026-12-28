import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [2560, 1920, 1600, 1440, 1366, 1280, 1024, 900, 768, 430, 412, 390, 320];

const EXACT_ABOUT_SUMMARY =
  "B.Tech undergraduate in Artificial Intelligence and Machine Learning with hands-on experience in full-stack development, AI-driven solutions, and modern web technologies. Skilled in Python, JavaScript, React.js, Node.js, LLMs, and RAG, with practical experience in document intelligence, 3D digital twins, and real-time multiplayer systems. Passionate about turning complex challenges into innovative, scalable, and user-centric software solutions.";

test.describe("AHV Portfolio V6 — Full Upgrade Verification", () => {
  test("Hero, 3 greeting states, no Display button, AHV logo nav, verbatim About, Contact form & 13-viewport sweep", async ({
    page,
  }, testInfo) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];

    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/");

    // Dismiss intro cleanly if shown (also verifies IntroScene mounts with ZERO R3F errors!)
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    if (await intro.isVisible().catch(() => false)) {
      await page.keyboard.press("Escape");
      await expect(intro).toBeHidden({ timeout: 4000 });
    }
    await page.waitForTimeout(550);

    // 1. Display button MUST NOT exist anywhere
    await expect(page.getByRole("button", { name: /Display/i })).toHaveCount(0);

    // 2. Exact V6 Hero heading: ARIPAKA / HARSHA / VARDHAN
    const h1 = page.locator("#hero-heading");
    await expect(h1).toContainText("ARIPAKA");
    await expect(h1).toContainText("HARSHA");
    await expect(h1).toContainText("VARDHAN");

    // 3. Exact Hero buttons
    await expect(page.locator("#home").getByRole("link", { name: /Explore Projects/i })).toBeVisible();
    await expect(page.locator("#home").getByRole("link", { name: /^Resume$/i })).toBeVisible();

    // 4. Desktop fixed left-side SocialSidebar
    if (testInfo.project.name === "desktop") {
      await expect(page.getByRole("complementary", { name: "Social links" })).toBeVisible();
    }

    await page.screenshot({
      path: `test-results/v6-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // 5. Developer character 3 distinct greeting states + glass bubble
    const charBtn = page.getByRole("button", { name: /waving developer character/i });
    await expect(charBtn).toBeVisible();

    await charBtn.click();
    await expect(page.locator('[data-greeting-bubble="hi"]')).toBeVisible();
    await page.waitForTimeout(380);
    if (testInfo.project.name === "desktop") {
      await page.screenshot({
        path: `test-results/v6-${testInfo.project.name}-hero-greeting.png`,
        fullPage: false,
      });
    }

    await charBtn.click();
    await expect(page.locator('[data-greeting-bubble="hello"]')).toBeVisible();

    await charBtn.click();
    await expect(page.locator('[data-greeting-bubble="welcome"]')).toBeVisible();

    // 6. About Section — VERBATIM content lock check!
    const about = page.locator("#about");
    await about.scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
    await expect(about.locator("#about-heading")).toHaveText("About");
    await expect(about).toContainText(EXACT_ABOUT_SUMMARY);
    await expect(about).toContainText("focus: AI/ML · Full-Stack · 3D Web");
    await expect(about).toContainText("AI & Machine Learning");
    await expect(about).toContainText("Full-Stack Engineering");
    await expect(about).toContainText("Interactive 3D Systems");

    await page.screenshot({
      path: `test-results/v6-${testInfo.project.name}-about.png`,
      fullPage: false,
    });

    // 7. Technical Skills alternating timeline preserved
    const skills = page.locator("#skills");
    await skills.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    await expect(skills.locator("#skills-heading")).toHaveText("Technical Skills");
    if (testInfo.project.name === "desktop") {
      await page.screenshot({
        path: `test-results/v6-${testInfo.project.name}-skills.png`,
        fullPage: false,
      });
    }

    // 8. Projects stacked deck preserved
    await expect(page.locator("#projects-heading")).toHaveText("PROJECTS");
    expect(await page.locator("[data-stacked-card]").count()).toBe(5);

    // 9. Contact Section redesign — NO Email Me button, real form validation + honest feedback
    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
    await expect(contact.locator("#contact-heading")).toContainText("Connect");
    await expect(contact.getByRole("link", { name: /Email Me/i })).toHaveCount(0);
    await expect(contact.getByLabel(/Full Name/i)).toBeVisible();
    await expect(contact.getByLabel(/Email Address/i)).toBeVisible();
    await expect(contact.getByLabel(/Company \/ Organization/i)).toBeVisible();
    await expect(contact.getByLabel(/Subject/i)).toBeVisible();
    await expect(contact.getByRole("textbox", { name: /^Message/i })).toBeVisible();

    await page.screenshot({
      path: `test-results/v6-${testInfo.project.name}-contact.png`,
      fullPage: false,
    });

    // Test client validation error state
    await contact.getByRole("button", { name: /Send Message/i }).click();
    await expect(contact.getByText(/Please enter your full name/i)).toBeVisible();

    // 10. AHV logo click from Contact smoothly returns to top / #home with ZERO errors!
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);
    const logoLink = page.locator("header").getByRole("link", { name: /AHV — Return to home/i });
    await expect(logoLink).toBeVisible();
    await logoLink.click();
    await page.waitForTimeout(700);
    const scrollAfterLogo = await page.evaluate(() => window.scrollY);
    expect(scrollAfterLogo).toBeLessThan(120);

    // 11. Footer copyright & zero Photo upload pill
    const footer = page.locator("footer");
    await expect(footer).toContainText("© 2026 Aripaka Harsha Vardhan");
    await expect(footer.getByRole("link", { name: "Photo" })).toHaveCount(0);

    // 12. 13-viewport overflow sweep on desktop project
    if (testInfo.project.name === "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      for (const width of VIEWPORTS) {
        await page.setViewportSize({ width, height: width < 640 ? 844 : 900 });
        await page.waitForTimeout(80);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `Horizontal overflow at ${width}px`).toBeLessThanOrEqual(2);
      }
      await page.setViewportSize({ width: 1440, height: 900 });
    }

    // 13. Zero R3F / page errors!
    expect(pageErrors, "Page errors").toEqual([]);
    const r3fErrors = consoleErrors.filter((e) => e.includes("R3F:"));
    expect(r3fErrors, "R3F errors").toEqual([]);
  });
});
