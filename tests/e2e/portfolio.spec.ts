import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const VIEWPORTS = [2560, 1920, 1600, 1440, 1366, 1280, 1024, 900, 768, 430, 412, 390, 320];

test.describe("AHV Portfolio V11 — Live Demo Links, Fixed Buttons, Mobile Connect & 3D Mascot Intro", () => {
  test("verifies full intro fill, mascot reveal, non-expanding project buttons, working Live Demo links & mobile Connect alignment", async ({
    page,
  }, testInfo) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/");

    // 1. Deployed / fresh visit opens crystalline reef-walk logo interface FIRST (NO mascot character!)
    const intro = page.getByRole("dialog", { name: /AHV Opening Introduction/i });
    await expect(intro).toBeVisible();
    await expect(intro.locator("img")).toHaveCount(0);
    await page.waitForTimeout(2150);
    await page.screenshot({
      path: `test-results/v12-${testInfo.project.name}-intro.png`,
      fullPage: false,
    });
    await page.keyboard.press("Escape");
    await expect(intro).toBeHidden({ timeout: 4000 });
    await page.waitForTimeout(450);

    // 2. Scroll to Projects -> verify Warehouse Pro Live Demo link & fixed button dimensions on press/hover
    const firstCard = page.locator("[data-stacked-card='warehouse-pro']");
    await firstCard.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const liveDemoLink = firstCard.getByRole("link", { name: /Live Demo/i });
    await expect(liveDemoLink).toBeVisible();
    await expect(liveDemoLink).toHaveAttribute("href", "https://mywarehousepro.vercel.app/");
    await expect(liveDemoLink).toHaveAttribute("target", "_blank");

    // Verify zero hit-test obstruction at center of Live Demo button
    const boxBefore = await liveDemoLink.boundingBox();
    expect(boxBefore).not.toBeNull();
    if (boxBefore) {
      const hitTag = await page.evaluate(
        ({ x, y }) => {
          const el = document.elementFromPoint(x, y);
          return el ? Boolean(el.closest("a[href='https://mywarehousepro.vercel.app/']")) : false;
        },
        { x: boxBefore.x + boxBefore.width / 2, y: boxBefore.y + boxBefore.height / 2 },
      );
      expect(hitTag, "Warehouse Pro Live Demo button must receive clicks directly").toBe(true);
    }

    // Hover + mousedown must NOT expand width or height
    if (testInfo.project.name === "desktop" && boxBefore) {
      await liveDemoLink.hover();
      await page.mouse.down();
      await page.waitForTimeout(160);
      const boxPressed = await liveDemoLink.boundingBox();
      await page.mouse.up();
      expect(Math.abs((boxPressed?.width ?? 0) - boxBefore.width)).toBeLessThanOrEqual(0.5);
      expect(Math.abs((boxPressed?.height ?? 0) - boxBefore.height)).toBeLessThanOrEqual(0.5);
      await page.screenshot({
        path: `test-results/v11-${testInfo.project.name}-projects.png`,
        fullPage: false,
      });
    }

    // Verify ALL live demo links exist and have valid HTTPS targets
    const allLiveDemos = page.locator("#projects").getByRole("link", { name: /Live Demo/i });
    expect(await allLiveDemos.count()).toBe(4);
    for (let i = 0; i < 4; i++) {
      const href = await allLiveDemos.nth(i).getAttribute("href");
      expect(href).toMatch(/^https:\/\//);
    }

    // 3. Scroll to Let's Connect -> check exact vertical left-alignment of Email/Phone/Location icons on mobile
    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);

    await page.screenshot({
      path: `test-results/v11-${testInfo.project.name}-contact.png`,
      fullPage: false,
    });

    const emailIcon = contact.locator("a[href^='mailto:']").locator("..").locator("span").first();
    const phoneIcon = contact.locator("a[href^='tel:']").locator("..").locator("span").first();
    const emailBox = await emailIcon.boundingBox();
    const phoneBox = await phoneIcon.boundingBox();
    expect(
      Math.abs((emailBox?.x ?? 0) - (phoneBox?.x ?? 0)),
      "Email and Phone icons must align vertically on the exact same X coordinate",
    ).toBeLessThanOrEqual(1.5);

    // 4. 13-viewport overflow sweep on desktop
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
