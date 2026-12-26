import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const DATA_PATH = path.join(ROOT, "src", "data", "portfolio.json");
const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));

describe("Portfolio data integrity", () => {
  it("contains authoritative personal info", () => {
    assert.equal(data.profile.name, "ARIPAKA HARSHA VARDHAN");
    assert.equal(data.profile.email, "aripakaharshavardhan09@gmail.com");
    assert.ok(data.profile.github.startsWith("https://github.com/"));
    assert.ok(data.profile.linkedIn.startsWith("https://linkedin.com/"));
  });

  it("includes all four required projects with truthful URLs", () => {
    const slugs = data.projects.map((p) => p.slug);
    assert.deepEqual(slugs, [
      "chatbot-plus",
      "spinclean",
      "neon-rush-arena",
      "student-academic-management",
    ]);

    const chatbot = data.projects.find((p) => p.slug === "chatbot-plus");
    assert.equal(chatbot.liveUrl, "https://chatbot-0-1akf.onrender.com/");
    assert.equal(chatbot.githubUrl, "https://github.com/aripakaharshavardhan09-byte/CHATBOT-0");

    const spinclean = data.projects.find((p) => p.slug === "spinclean");
    assert.equal(spinclean.liveUrl, null);
    assert.equal(spinclean.orderStages.length, 10);

    const neon = data.projects.find((p) => p.slug === "neon-rush-arena");
    assert.equal(neon.liveUrl, null);
    assert.ok(Array.isArray(neon.localSetup) && neon.localSetup.length > 0);

    const academic = data.projects.find((p) => p.slug === "student-academic-management");
    assert.equal(academic.githubUrl, null);
    assert.equal(academic.liveUrl, null);
  });

  it("does not invent internship dates", () => {
    const exp = data.experience[0];
    assert.equal(exp.startDate, null);
    assert.equal(exp.endDate, null);
    assert.equal(exp.bullets.length, 4);
  });

  it("references existing resume PDF and valid profile photo when configured", () => {
    const resumeFile = path.join(ROOT, "public", data.profile.resumePath.replace(/^\//, ""));
    assert.ok(fs.existsSync(resumeFile), "resume PDF should exist");

    if (data.profile.photo.src) {
      const photoFile = path.join(ROOT, "public", data.profile.photo.src.replace(/^\//, ""));
      assert.ok(fs.existsSync(photoFile), "profile photo should exist");
    }
    assert.match(data.profile.photo.objectPosition, /^\d{1,3}% \d{1,3}%$/);
  });

  it("uses HTTPS for all non-null external URLs", () => {
    const urls = [
      data.site.canonicalUrl,
      data.profile.github,
      data.profile.linkedIn,
      ...data.projects.flatMap((p) => [p.githubUrl, p.sourceUrl, p.liveUrl]),
    ].filter(Boolean);

    for (const url of urls) {
      assert.ok(url.startsWith("https://"), `Expected HTTPS URL, got: ${url}`);
    }
  });
});
