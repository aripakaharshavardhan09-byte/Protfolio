import { expect, test } from "@playwright/test";

test.describe("HARSHA portfolio", () => {
  test("renders hero, sections, portrait, and has no horizontal overflow", async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { name: "ARIPAKA HARSHA VARDHAN", level: 1 })).toBeVisible();
    await expect(page.locator("#skills-heading")).toBeVisible();
    await expect(page.locator("#experience-heading")).toBeVisible();
    await expect(page.locator("#projects-heading")).toBeVisible();
    await expect(page.locator("#education-heading")).toBeVisible();
    await expect(page.locator("#contact-heading")).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);

    // Check portrait image loaded
    const portrait = page.locator('img[alt="Portrait of Aripaka Harsha Vardhan"]').first();
    await expect(portrait).toBeVisible();
    const naturalWidth = await portrait.evaluate((img) =>
      img instanceof HTMLImageElement ? img.naturalWidth : 0,
    );
    expect(naturalWidth).toBeGreaterThan(0);

    // Wait briefly for 3D canvas / entrance reveal and capture screenshots
    await page.waitForTimeout(800);
    await page.screenshot({
      path: `test-results/home-${testInfo.project.name}-hero.png`,
      fullPage: false,
    });
    await page.screenshot({
      path: `test-results/home-${testInfo.project.name}-full.png`,
      fullPage: true,
    });

    expect(errors).toEqual([]);
  });

  test("project category filter and case study routes work", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "3D/Real-Time" }).click();
    await expect(page.getByRole("link", { name: "NEON RUSH ARENA" })).toBeVisible();
    await expect(page.getByRole("link", { name: "SpinClean" })).toBeHidden();

    await page.getByRole("link", { name: "View Case Study" }).click();
    await expect(page).toHaveURL(/\/projects\/neon-rush-arena/);
    await expect(page.getByRole("heading", { name: "NEON RUSH ARENA" })).toBeVisible();

    // Check SpinClean interactive 10-stage tracker
    await page.goto("/projects/spinclean");
    await expect(page.getByText("STAGE 1 OF 10")).toBeVisible();
    await page.getByRole("button", { name: "Next Stage" }).click();
    await expect(page.getByText("STAGE 2 OF 10")).toBeVisible();

    // Check CHATBOT+ RAG simulation
    await page.goto("/projects/chatbot-plus");
    await expect(page.getByRole("link", { name: /Open Deployed App/i })).toHaveAttribute(
      "href",
      "https://chatbot-0-1akf.onrender.com/",
    );
    await page.getByRole("tab", { name: "Semantic Search" }).click();
    await expect(page.getByText(/4\. pgvector Retrieval/)).toBeVisible();

    // Check Academic Management synthetic filter
    await page.goto("/projects/student-academic-management");
    await expect(page.getByText("Sample visualization — not real student data")).toBeVisible();
    await page.getByRole("button", { name: "CSE" }).click();
    await expect(page.getByText("Sample Student C")).toBeVisible();
    await expect(page.getByText("Sample Student A")).toBeHidden();
  });

  test("assistant answers grounded questions and refuses unknown CGPA", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open portfolio assistant" }).click();
    const input = page.getByLabel(/Ask a question about Harsha/i);

    await input.fill("What is his RAG project?");
    await input.press("Enter");
    await expect(page.getByText(/CHATBOT\+ \(AI Document Intelligence Platform\)/i)).toBeVisible();

    await input.fill("What is his CGPA?");
    await input.press("Enter");
    await expect(page.getByText(/I don't have that information in this portfolio/i)).toBeVisible();
  });

  test("interactive terminal handles commands and rejects unknown ones", async ({ page }) => {
    await page.goto("/");
    if (await page.getByRole("button", { name: "Open interactive terminal" }).isVisible()) {
      await page.getByRole("button", { name: "Open interactive terminal" }).click();
    } else {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.getByRole("button", { name: "Interactive Terminal" }).click();
    }
    const input = page.getByLabel("Terminal command");
    await input.fill("help");
    await input.press("Enter");
    await expect(page.getByText("List supported commands")).toBeVisible();

    await input.fill("project neon-rush-arena");
    await input.press("Enter");
    const terminalDialog = page.getByRole("dialog", { name: "Interactive portfolio terminal" });
    await expect(terminalDialog.getByText("NEON RUSH ARENA — Multiplayer 3D Racing Game")).toBeVisible();

    await input.fill("rm -rf /");
    await input.press("Enter");
    await expect(page.getByText(/no shell execution is performed/i)).toBeVisible();
  });

  test("recruiter page, owner photo editor, and contact draft validation work", async ({ page }, testInfo) => {
    await page.goto("/recruiter");
    await expect(page.getByRole("heading", { name: "ARIPAKA HARSHA VARDHAN", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute(
      "href",
      "/resume/Aripaka_Harsha_Vardhan_Resume.pdf",
    );

    if (testInfo.project.name === "desktop") {
      await page.goto("/owner/photo");
      await expect(page.getByRole("heading", { name: "Local Profile Photo Editor" })).toBeVisible();
      await page.screenshot({ path: "test-results/owner-photo-desktop.png", fullPage: false });
    }

    await page.goto("/#contact");
    await page.getByRole("button", { name: "Prepare Email Draft" }).click();
    await expect(page.getByText("Please fill in your name, email, and message.")).toBeVisible();

    await page.getByLabel("Your Name").fill("Alex Recruiter");
    await page.getByLabel("Your Email").fill("alex@example.com");
    await page.getByLabel("Message").fill("We would love to interview you for an AI/ML internship.");
    await page.getByRole("button", { name: "Prepare Email Draft" }).click();
    await expect(page.getByRole("link", { name: "Open email app" })).toBeVisible();
  });
});
