import { expect, test } from "@playwright/test";

test.describe("AHV Cinematic 3D Portfolio", () => {
  test("renders standalone AHV logo, two-line name, frameless cutout, all 5 projects, and clean copy", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.getByRole("link", { name: "AHV — Home" }).first()).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Aripaka\s*Harsha Vardhan/i, level: 1 }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technical Skills" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Experience & Education" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Selected Projects" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Let's connect" })).toBeVisible();

    // Verify no "AHV Harsha" navbar branding
    const headerText = await page.locator("header").innerText();
    expect(headerText).not.toContain("AHV Harsha");

    // Verify all 5 project names visible
    for (const name of [
      "Warehouse Pro",
      "CHATBOT+",
      "SpinClean",
      "NEON RUSH ARENA",
      "Student Academic Management System",
    ]) {
      await expect(page.getByRole("link", { name }).first()).toBeVisible();
    }

    // Step-scroll page so lazy-loaded covers load naturally (avoid waiting on floating portrait stability)
    const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= maxScroll; y += 600) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(120);
    }
    const imgCount = await page.locator("img").count();
    expect(imgCount).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < imgCount; i++) {
      const img = page.locator("img").nth(i);
      await expect
        .poll(async () =>
          img.evaluate((el) => (el instanceof HTMLImageElement ? el.naturalWidth : 0)),
        )
        .toBeGreaterThan(0);
    }
    await page.evaluate(() => window.scrollTo(0, 0));

    // Check horizontal overflow
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);

    await page.waitForTimeout(1000);
    await page.screenshot({
      path: `test-results/ahv-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });
    await page.screenshot({
      path: `test-results/ahv-${testInfo.project.name}-full.png`,
      fullPage: true,
    });

    expect(errors).toEqual([]);
  });

  test("display settings supports dark, light, auto, and low perf mode", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Display settings" }).click();
    await page.getByRole("button", { name: "Light" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    if (testInfo.project.name === "desktop") {
      await page.waitForTimeout(450);
      await page.screenshot({
        path: "test-results/ahv-desktop-light.png",
        fullPage: false,
      });
    }
    await page.getByRole("button", { name: /Low Perf/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "lite");
  });

  test("skills filter, project links, recruiter page, and responsive viewports", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    await page.getByRole("button", { name: "AI / ML" }).click();
    await expect(page.getByText("Large Language Models (LLMs)")).toBeVisible();

    await page.goto("/projects/warehouse-pro");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveAttribute(
      "href",
      "https://mywarehousepro.vercel.app/",
    );
    await page.goto("/projects/spinclean");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveCount(0);
    await page.goto("/projects/student-academic-management");
    await expect(page.getByRole("link", { name: "GitHub Repository" })).toHaveCount(0);

    await page.goto("/recruiter");
    await expect(
      page.getByRole("heading", { name: "Aripaka Harsha Vardhan", level: 1 }),
    ).toBeVisible();

    if (testInfo.project.name === "desktop") {
      for (const vp of [
        { width: 1024, height: 768 },
        { width: 768, height: 1024 },
        { width: 360, height: 800 },
      ]) {
        await page.setViewportSize(vp);
        await page.goto("/");
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `Overflow at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(2);
      }
    }
  });
});
