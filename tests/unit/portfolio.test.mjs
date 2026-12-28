import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const DATA_PATH = path.join(ROOT, "src", "data", "portfolio.json");
const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));

describe("Liquid-glass portfolio data integrity", () => {
  it("preserves authoritative identity and existing profile photo", () => {
    assert.equal(data.profile.name, "Aripaka Harsha Vardhan");
    assert.equal(data.profile.email, "aripakaharshavardhan09@gmail.com");
    assert.equal(data.profile.photo.src, "/images/profile.webp");
    assert.equal(data.profile.photo.cutoutSrc, "/images/profile-cutout.webp");
    assert.equal(data.profile.photo.objectPosition, "50% 20%");
    const photoFile = path.join(ROOT, "public", data.profile.photo.src.replace(/^\//, ""));
    const cutoutFile = path.join(ROOT, "public", data.profile.photo.cutoutSrc.replace(/^\//, ""));
    assert.ok(fs.existsSync(photoFile), "profile.webp must exist");
    assert.ok(fs.existsSync(cutoutFile), "profile-cutout.webp must exist");
  });

  it("contains exactly six primary skill groups with no duplicate Project Technologies group", () => {
    assert.equal(data.skills.length, 6);
    assert.deepEqual(
      data.skills.map((s) => s.category),
      [
        "Programming Languages",
        "Frontend Development",
        "Backend Development",
        "Databases",
        "AI/ML Basics",
        "Tools",
      ],
    );
    const backend = data.skills.find((s) => s.category === "Backend Development");
    assert.ok(backend.items.some((i) => i.name === "Socket.IO"));
    assert.ok(backend.items.some((i) => i.name === "JWT"));
    const databases = data.skills.find((s) => s.category === "Databases");
    assert.ok(databases.items.some((i) => i.name === "SQL"));
    assert.equal(data.experience[0].organization, "C4GT-HUB (KIET)");
    assert.equal(data.additionalProjectTech, undefined);
  });

  it("contains all five projects in required order with exact URLs", () => {
    assert.deepEqual(
      data.projects.map((p) => p.slug),
      [
        "warehouse-pro",
        "chatbot-plus",
        "spinclean",
        "neon-rush-arena",
        "student-academic-management",
      ],
    );

    const bySlug = Object.fromEntries(data.projects.map((p) => [p.slug, p]));
    assert.equal(bySlug["warehouse-pro"].liveUrl, "https://mywarehousepro.vercel.app/");
    assert.equal(bySlug["warehouse-pro"].githubUrl, "https://github.com/aripakaharshavardhan09-byte/WareHouse-pro");

    assert.equal(bySlug["chatbot-plus"].liveUrl, "https://chatbot-0-1akf.onrender.com/");
    assert.equal(bySlug["spinclean"].liveUrl, null);

    assert.equal(bySlug["neon-rush-arena"].liveUrl, "https://neon-rush-car-racing.onrender.com");
    assert.equal(bySlug["student-academic-management"].liveUrl, "https://c4gt-team-08-frontend.onrender.com/");
    assert.equal(bySlug["student-academic-management"].githubUrl, null);
  });

  it("has all five local project cover images and resume PDF", () => {
    const resumeFile = path.join(ROOT, "public", data.profile.resumePath.replace(/^\//, ""));
    assert.ok(fs.existsSync(resumeFile), "resume PDF must exist");

    for (const project of data.projects) {
      const cover = path.join(ROOT, "public", project.coverImage.replace(/^\//, ""));
      assert.ok(fs.existsSync(cover), `missing cover image: ${project.coverImage}`);
    }
  });

  it("does not invent internship dates or use insecure URLs", () => {
    assert.equal(data.experience[0].startDate, null);
    assert.equal(data.experience[0].endDate, null);
    assert.equal(data.experience[0].bullets.length, 4);

    const urls = [
      data.profile.github,
      data.profile.linkedIn,
      ...data.projects.flatMap((p) => [p.githubUrl, p.liveUrl]),
    ].filter(Boolean);
    for (const url of urls) {
      assert.ok(url.startsWith("https://"), `Expected HTTPS: ${url}`);
    }
  });
});
