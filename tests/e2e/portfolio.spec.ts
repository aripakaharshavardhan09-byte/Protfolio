import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1440, 1920];

test.describe("AHV Advanced 3D Robot & Portfolio Upgrade (v8)", () => {
  test("intro enforces strict state machine (click blocked until ready)", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await expect(intro.locator("canvas")).toBeVisible();

    // Early click while animating should NOT prematurely dismiss the intro
    await page.waitForTimeout(450);
    await intro.click({ position: { x: 80, y: 80 }, force: true });
    await expect(intro).toBeVisible();
    expect(await intro.getAttribute("data-intro-phase")).not.toBe("entering");

    // Wait until phase becomes "ready" (~3.05s)
    await expect(intro).toHaveAttribute("data-intro-phase", "ready", { timeout: 6000 });
    await page.screenshot({
      path: `test-results/v8-intro-${testInfo.project.name}.png`,
      fullPage: false,
    });

    // Now clicking (or Escape) enters smoothly
    await page.keyboard.press("Enter");
    await expect(intro).toBeHidden({ timeout: 3000 });
  });

  test("3D robot, robot cursor, relocated verified marquee, tech logos, stacked projects, footer cleanup", async ({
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

    // 1. Live 3D robot companion visible in Hero + interactive reaction on click
    const robot = page.getByRole("button", { name: /Interactive AHV AI Robot Companion/i });
    await expect(robot).toBeVisible();
    await robot.click();

    // Move mouse on desktop to show robot-head cursor in screenshot
    if (testInfo.project.name === "desktop") {
      await page.mouse.move(680, 390);
      await page.waitForTimeout(220);
      await expect(page.getByTestId("robot-cursor-head")).toBeVisible();
    }

    await page.screenshot({
      path: `test-results/v8-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // 2. Relocated marquee is AFTER #experience and BEFORE #projects (NOT before #about)
    const orderOk = await page.evaluate(() => {
      const about = document.getElementById("about");
      const exp = document.getElementById("experience");
      const marquee = document.querySelector("[aria-label='Verified technical skills marquee']");
      const projects = document.getElementById("projects");
      if (!about || !exp || !marquee || !projects) return false;
      const beforeAbout = Boolean(marquee.compareDocumentPosition(about) & Node.DOCUMENT_POSITION_FOLLOWING);
      const afterExp = Boolean(exp.compareDocumentPosition(marquee) & Node.DOCUMENT_POSITION_FOLLOWING);
      const beforeProjects = Boolean(marquee.compareDocumentPosition(projects) & Node.DOCUMENT_POSITION_FOLLOWING);
      return !beforeAbout && afterExp && beforeProjects;
    });
    expect(orderOk).toBe(true);

    // 3. Marquee contains ONLY verified Technical Skills (NO Next.js / Three.js / FastAPI)
    const marqueeText = await page
      .getByLabel("Verified technical skills marquee")
      .innerText();
    expect(marqueeText).toContain("Python");
    expect(marqueeText).toContain("Socket.IO");
    expect(marqueeText).toContain("JWT");
    expect(marqueeText).not.toContain("Next.js");
    expect(marqueeText).not.toContain("Three.js");
    expect(marqueeText).not.toContain("FastAPI");

    // 4. Skills section renders tech logo SVGs beside skills
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const skillSvgs = await page.locator("#skills ul li svg").count();
    expect(skillSvgs).toBeGreaterThanOrEqual(15);
    if (testInfo.project.name === "desktop") {
      await page.screenshot({ path: "test-results/v8-skills-desktop.png", fullPage: false });
    }

    // 5. Scroll-based stacked project cards present for all 5 projects
    const stackedCount = await page.locator("[data-stacked-card]").count();
    expect(stackedCount).toBe(5);
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    if (testInfo.project.name === "desktop") {
      await page.screenshot({ path: "test-results/v8-projects-desktop.png", fullPage: false });
    }

    // 6. Footer has NO Photo upload link & exact copyright
    const footer = page.locator("footer");
    await expect(footer).toContainText("© 2026 Aripaka Harsha Vardhan");
    await expect(footer.getByRole("link", { name: "Photo" })).toHaveCount(0);

    // 7. Zero overflow across 8 representative widths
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
