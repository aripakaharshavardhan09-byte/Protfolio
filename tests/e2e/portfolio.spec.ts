import { expect, test } from "@playwright/test";

const FORBIDDEN_VISIBLE_STRINGS = [
  "Beyond the Code",
  "Skills Universe",
  "Ask Portfolio",
  "Portfolio Assistant",
  "Built with Next.js",
  "Draft an Email",
  "link not verified",
  "Source available",
  "Additional Project-Specific Technologies",
];

test.describe("Liquid-glass portfolio", () => {
  test("renders hero, portrait, all 5 projects, 6 skill cards, and clean copy", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "ARIPAKA HARSHA VARDHAN", level: 1 }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technical Skills" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Selected Projects" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Let's connect" })).toBeVisible();

    // Ensure forbidden legacy strings are absent
    const bodyText = (await page.locator("body").innerText()).toLowerCase();
    for (const forbidden of FORBIDDEN_VISIBLE_STRINGS) {
      expect(bodyText, `Unexpected legacy text: ${forbidden}`).not.toContain(
        forbidden.toLowerCase(),
      );
    }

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

    // Scroll images into view so lazy-loaded covers actually fetch
    const imgCount = await page.locator("img").count();
    expect(imgCount).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < imgCount; i++) {
      const img = page.locator("img").nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(async () => img.evaluate((el) => (el instanceof HTMLImageElement ? el.naturalWidth : 0)))
        .toBeGreaterThan(0);
    }
    await page.evaluate(() => window.scrollTo(0, 0));

    // Horizontal overflow check
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);

    await page.waitForTimeout(700);
    await page.screenshot({
      path: `test-results/lg-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });
    await page.screenshot({
      path: `test-results/lg-${testInfo.project.name}-full.png`,
      fullPage: true,
    });

    expect(errors).toEqual([]);
  });

  test("conditional Live Demo and GitHub links match verified dataset", async ({ page }) => {
    await page.goto("/projects/warehouse-pro");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveAttribute(
      "href",
      "https://mywarehousepro.vercel.app/",
    );
    await expect(page.getByRole("link", { name: "GitHub Repository" })).toHaveAttribute(
      "href",
      "https://github.com/aripakaharshavardhan09-byte/WareHouse-pro",
    );

    await page.goto("/projects/spinclean");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "GitHub Repository" })).toHaveAttribute(
      "href",
      "https://github.com/aripakaharshavardhan09-byte/LAUNDRY",
    );

    await page.goto("/projects/neon-rush-arena");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveAttribute(
      "href",
      "https://neon-rush-car-racing.onrender.com",
    );

    await page.goto("/projects/student-academic-management");
    await expect(page.getByRole("link", { name: "Live Demo" })).toHaveAttribute(
      "href",
      "https://c4gt-team-08-frontend.onrender.com/",
    );
    await expect(page.getByRole("link", { name: "GitHub Repository" })).toHaveCount(0);

    // Back link works
    await page.getByRole("link", { name: /Back to Selected Projects/i }).click();
    await expect(page).toHaveURL(/\/#projects/);
  });

  test("display settings toggles light mode and recruiter mode", async ({ page }, testInfo) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Display settings" }).click();
    await page.getByRole("button", { name: "Light" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    if (testInfo.project.name === "desktop") {
      await page.waitForTimeout(300);
      await page.screenshot({ path: "test-results/lg-desktop-light.png", fullPage: false });
    }
    await page.getByRole("button", { name: /Recruiter/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "recruiter");
  });

  test("no overflow across additional requested viewports", async ({ page }, testInfo) => {
    if (testInfo.project.name !== "desktop") return;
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
  });

  test("recruiter page and dev owner photo editor load cleanly", async ({ page }, testInfo) => {
    await page.goto("/recruiter");
    await expect(page.getByRole("heading", { name: "ARIPAKA HARSHA VARDHAN", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute(
      "href",
      "/resume/Aripaka_Harsha_Vardhan_Resume.pdf",
    );

    if (testInfo.project.name === "desktop") {
      await page.goto("/owner/photo");
      await expect(page.getByRole("heading", { name: "Local Profile Photo Editor" })).toBeVisible();
    }
  });
});
