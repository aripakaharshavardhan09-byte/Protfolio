import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

test.describe("AHV Upgraded Features Verification", () => {
  test("intro splash screenshot (desktop)", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Desktop intro screenshot only");
    await page.goto("/");
    const intro = page.getByRole("dialog", { name: "AHV Opening Introduction" });
    await expect(intro).toBeVisible();
    // Capture right after full AHV logo + name + subtitle + Enter Portfolio appear (~3.5s)
    await page.waitForTimeout(3500);
    await expect(intro).toBeVisible();
    await page.screenshot({ path: "test-results/v3-intro.png", fullPage: false });
  });

  test("intro splash, double-click AHV logo, compact 3D circle cursor, enlarged globe, portrait hub, and footer", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");

    // 1. Intro splash shows interconnected AHV + ARIPAKA HARSHA VARDHAN + AI & ML DEVELOPER
    const intro = page.getByRole("dialog", { name: "AHV Opening Introduction" });
    await expect(intro).toBeVisible();
    await expect(intro.getByLabel("ARIPAKA HARSHA VARDHAN")).toBeVisible();
    await expect(intro.getByText("AI & ML DEVELOPER")).toBeVisible();
    // Ensure no enclosing diamond/circle/square polygons exist in the AHV logo SVG
    const logoSvg = intro.getByLabel("AHV");
    await expect(logoSvg.locator("rect, circle, polygon")).toHaveCount(0);
    expect(await logoSvg.locator("path").count()).toBe(5);

    // Click Enter Portfolio right away (before 5.2s auto-dismiss)
    await intro.getByRole("button", { name: "Enter Portfolio" }).click();
    await expect(intro).toBeHidden();

    await page.waitForTimeout(700);
    await page.screenshot({
      path: `test-results/v3-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });

    // 2. Desktop cursor check: compact 36x36 orbital circle, NO square/diamond
    if (testInfo.project.name === "desktop") {
      await page.mouse.move(700, 400);
      await page.waitForTimeout(250);
      const cursorStats = await page.evaluate(() => {
        const rings = Array.from(document.querySelectorAll("div")).filter((el) =>
          el.className.includes("z-[90]"),
        );
        const squares = Array.from(document.querySelectorAll("div")).filter(
          (el) =>
            el.className.includes("rotate-45") &&
            (el.className.includes("z-[90]") ||
              el.className.includes("z-[91]") ||
              el.className.includes("z-[89]")),
        );
        return {
          ringCount: rings.length,
          ringOffsetWidth: (rings[0] as HTMLElement | undefined)?.offsetWidth ?? 0,
          squareCount: squares.length,
        };
      });
      expect(cursorStats.ringCount).toBe(1);
      expect(cursorStats.ringOffsetWidth).toBeLessThanOrEqual(40);
      expect(cursorStats.squareCount).toBe(0);
      await page.screenshot({ path: "test-results/v3-cursor-desktop.png", fullPage: false });
    }

    // 3. Clicking/tapping stationary portrait opens Quick Navigate Feature Hub (NO bubbles)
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

    await hub.getByRole("menuitem", { name: "Contact" }).click();
    await expect(hub).toBeHidden();

    // 4. Footer exact text & no Resume link
    const footer = page.locator("footer");
    await expect(footer).toContainText("© 2026 Aripaka Harsha Vardhan");
    await expect(footer.getByRole("link", { name: "Resume" })).toHaveCount(0);

    // 5. Double-clicking AHV logo reopens the cinematic intro screen
    if (testInfo.project.name === "desktop") {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(250);
      const logo = page.locator("header").getByRole("link", { name: /AHV/i });
      await logo.dblclick();
      await expect(intro).toBeVisible();
      await intro.getByRole("button", { name: "Enter Portfolio" }).click();
      await expect(intro).toBeHidden();
    }

    // 6. Horizontal overflow check
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);

    // 7. No visible Next.js dev indicator badge
    const devBadgeInfo = await page.evaluate(() => {
      const portal = document.querySelector("nextjs-portal");
      if (!portal || !portal.shadowRoot) return { found: false, visible: false, rect: null };
      const badge = portal.shadowRoot.querySelector("[data-next-badge]");
      if (!badge) return { found: false, visible: false, rect: null };
      const r = badge.getBoundingClientRect();
      return {
        found: true,
        visible: r.width > 0 && r.height > 0,
        rect: { w: r.width, h: r.height, text: badge.textContent },
      };
    });
    expect(devBadgeInfo.visible, JSON.stringify(devBadgeInfo)).toBe(false);

    expect(errors).toEqual([]);
  });

  test("intro automatically enters home after waiting 2 seconds post-completion", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Single auto-dismiss check on desktop");
    await page.goto("/");
    const intro = page.getByRole("dialog", { name: "AHV Opening Introduction" });
    await expect(intro).toBeVisible();
    // Should still be visible during the 2s post-completion hold (~3.8s)
    await page.waitForTimeout(3600);
    await expect(intro).toBeVisible();
    // Should auto-dismiss after ~5.2s + 0.62s exit animation (~6.2s total)
    await expect(intro).toBeHidden({ timeout: 4500 });
  });
});
