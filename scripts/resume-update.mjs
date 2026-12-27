#!/usr/bin/env node
/**
 * Project-level Resume-Driven Portfolio Generator
 * - Reads active PDF, DOCX, or TXT resume from resume/config.json (or --file <path>)
 * - Extracts structured fields locally using free open-source libraries (pdf-parse, mammoth)
 * - Deep-merges manual overrides from resume/overrides.json (never loses curated data!)
 * - Validates output before writing src/data/portfolio.json
 * - Preserves the last valid portfolio.json on extraction or validation failure
 * - Copies active resume to public/resume/ ONLY when publishResume === true
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = process.cwd();

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const fileFlagIdx = args.indexOf("--file");
const customFile = fileFlagIdx !== -1 ? args[fileFlagIdx + 1] : null;

const configPath = path.join(root, "resume", "config.json");
if (!fs.existsSync(configPath)) {
  console.error("[resume:update] Missing resume/config.json");
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
const outputPath = path.join(root, config.outputPath || "src/data/portfolio.json");
const overridesPath = path.join(root, config.overridesPath || "resume/overrides.json");
const sourcePath = customFile
  ? path.resolve(root, customFile)
  : path.join(root, "resume", config.activeResume);

if (!fs.existsSync(sourcePath)) {
  console.error(`[resume:update] Active resume not found: ${sourcePath}`);
  console.error("[resume:update] Keeping existing portfolio data untouched.");
  process.exit(1);
}

async function extractText(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const buffer = fs.readFileSync(filePath);

  if (ext === ".txt") {
    return buffer.toString("utf8");
  }

  if (ext === ".docx") {
    const mammoth = require("mammoth");
    const result = await mammoth.extractRawText({ buffer });
    return result.value || "";
  }

  if (ext === ".pdf") {
    const { PDFParse } = require("pdf-parse");
    const parser = new PDFParse({ data: buffer });
    try {
      const result = await parser.getText();
      return result.text || "";
    } finally {
      if (typeof parser.destroy === "function") {
        await parser.destroy();
      }
    }
  }

  throw new Error(`Unsupported resume format "${ext}". Supported: .pdf, .docx, .txt`);
}

function normalizeText(raw) {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function splitSections(text) {
  const headings = [
    { key: "summary", re: /^(summary|professional summary|profile|objective|about)$/i },
    { key: "skills", re: /^(skills|technical skills|core competencies|technologies)$/i },
    { key: "experience", re: /^(experience|work experience|internship|internships|employment)$/i },
    { key: "projects", re: /^(projects|selected projects|academic projects|key projects)$/i },
    { key: "education", re: /^(education|academic background|academics)$/i },
    { key: "certifications", re: /^(certifications|certificates|licenses)$/i },
    { key: "achievements", re: /^(achievements|awards|honors|accomplishments)$/i },
  ];

  const lines = text.split("\n").map((l) => l.trim());
  const sections = { header: [] };
  let current = "header";

  for (const line of lines) {
    if (!line) continue;
    const cleaned = line.replace(/[:\-–—]+$/, "").trim();
    const match = headings.find((h) => h.re.test(cleaned));
    if (match) {
      current = match.key;
      if (!sections[current]) sections[current] = [];
      continue;
    }
    if (!sections[current]) sections[current] = [];
    sections[current].push(line);
  }
  return sections;
}

function extractContacts(text) {
  const email = text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)?.[0] ?? null;
  const phoneMatch = text.match(/(\+?\d{1,3}[\s-]?\d{5}[\s-]?\d{5}|\+?\d{1,3}[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4})/);
  const phone = phoneMatch ? phoneMatch[0].trim() : null;
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : null;

  const githubMatch = text.match(/https?:\/\/(?:www\.)?github\.com\/[A-Za-z0-9_-]+/i);
  const linkedInMatch = text.match(/https?:\/\/(?:www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+/i);
  const urls = [...text.matchAll(/https?:\/\/[^\s),;]+/gi)].map((m) => m[0]);
  const website =
    urls.find(
      (u) =>
        !/github\.com|linkedin\.com|mailto:/i.test(u) &&
        /^https:\/\//i.test(u),
    ) ?? null;

  return {
    email,
    phone,
    phoneHref,
    github: githubMatch ? githubMatch[0].replace(/^http:/i, "https:") : null,
    linkedIn: linkedInMatch ? linkedInMatch[0].replace(/^http:/i, "https:") : null,
    website,
  };
}

function parseBulletLines(lines = []) {
  return lines
    .map((l) => l.replace(/^[•\-*▪●]\s*/, "").trim())
    .filter((l) => l.length > 0);
}

function parseSkills(lines = []) {
  const groups = [];
  for (const line of lines) {
    const colonIdx = line.indexOf(":");
    if (colonIdx > 0 && colonIdx < 40) {
      const category = line.slice(0, colonIdx).replace(/^[•\-*]\s*/, "").trim();
      const rawItems = line
        .slice(colonIdx + 1)
        .split(/[,|/]/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (category && rawItems.length > 0) {
        groups.push({
          category,
          items: rawItems.map((name) => ({ name })),
        });
      }
    }
  }
  return groups;
}

function parseSimpleList(lines = []) {
  return parseBulletLines(lines).map((line) => {
    const parts = line.split(/[|—–-]/).map((p) => p.trim()).filter(Boolean);
    return {
      title: parts[0] || line,
      issuer: parts[1] || "",
      date: parts[2] || "",
    };
  });
}

function deepMerge(base, override) {
  if (!override || typeof override !== "object" || Array.isArray(override)) {
    return override !== undefined ? override : base;
  }
  const out = { ...(base || {}) };
  for (const [k, v] of Object.entries(override)) {
    if (k.startsWith("_")) continue;
    if (v && typeof v === "object" && !Array.isArray(v) && base?.[k] && typeof base[k] === "object") {
      out[k] = deepMerge(base[k], v);
    } else if (v !== undefined) {
      out[k] = v;
    }
  }
  return out;
}

async function main() {
  console.log(`[resume:update] Reading active resume: ${path.relative(root, sourcePath)}`);
  const existing = fs.existsSync(outputPath)
    ? JSON.parse(fs.readFileSync(outputPath, "utf8"))
    : {};
  const overrides = fs.existsSync(overridesPath)
    ? JSON.parse(fs.readFileSync(overridesPath, "utf8"))
    : {};

  let rawText = "";
  try {
    rawText = normalizeText(await extractText(sourcePath));
  } catch (err) {
    console.error("[resume:update] Extraction failed:", err.message);
    console.error("[resume:update] Last valid portfolio.json preserved.");
    process.exit(1);
  }

  if (!rawText || rawText.length < 40) {
    console.error("[resume:update] Extracted text is empty or too short (scanned PDF?).");
    console.error("[resume:update] Tip: Use a selectable-text PDF, DOCX, or TXT resume.");
    console.error("[resume:update] Last valid portfolio.json preserved.");
    process.exit(1);
  }

  const sections = splitSections(rawText);
  const contacts = extractContacts(rawText);
  const warnings = [];

  const candidateName =
    sections.header[0]?.replace(/[|].*$/, "").trim() || existing.profile?.name || "";
  if (!candidateName) warnings.push("Could not detect full name from resume header.");
  if (!contacts.email) warnings.push("Could not detect email address; keeping previous value.");
  if (!contacts.github) warnings.push("Could not detect GitHub URL; keeping previous value.");
  if (!contacts.linkedIn) warnings.push("Could not detect LinkedIn URL; keeping previous value.");

  const extractedSummary = (sections.summary || []).join(" ").trim();
  const extractedSkills = parseSkills(sections.skills || []);
  const extractedCerts = parseSimpleList(sections.certifications || []);
  const extractedAchievements = parseSimpleList(sections.achievements || []).map((a) => ({
    title: a.title,
    detail: a.issuer,
    date: a.date,
  }));

  if (extractedSkills.length === 0) {
    warnings.push("No structured 'Category: item, item' skill lines found; keeping existing skills.");
  }

  // Merge strictly: NEVER wipe curated existing projects/experience/education unless explicitly overridden
  const merged = {
    ...existing,
    schemaVersion: existing.schemaVersion || 2,
    brand: config.brand || existing.brand || { initials: "AHV", name: candidateName },
    site: {
      ...(existing.site || {}),
    },
    profile: {
      ...(existing.profile || {}),
      name: existing.profile?.name || candidateName,
      email: contacts.email || existing.profile?.email || "",
      phone: contacts.phone || existing.profile?.phone || "",
      phoneHref: contacts.phoneHref || existing.profile?.phoneHref || "tel:",
      github: contacts.github || existing.profile?.github || "",
      linkedIn: contacts.linkedIn || existing.profile?.linkedIn || "",
      website: contacts.website ?? existing.profile?.website ?? null,
      summary: existing.profile?.summary || extractedSummary || "",
      resumePath:
        config.publishResume && config.publicResumePath
          ? config.publicResumePath
          : existing.profile?.resumePath || "",
    },
    skills: existing.skills?.length ? existing.skills : extractedSkills,
    education: existing.education || [],
    experience: existing.experience || [],
    projects: existing.projects || [],
    certifications:
      extractedCerts.length > 0 ? extractedCerts : existing.certifications || [],
    achievements:
      extractedAchievements.length > 0
        ? extractedAchievements
        : existing.achievements || [],
  };

  // Preserve manual corrections from resume/overrides.json
  const finalData = deepMerge(merged, overrides);

  // Validate required public fields before writing
  const requiredErrors = [];
  if (!finalData.profile?.name) requiredErrors.push("profile.name is empty");
  if (!finalData.profile?.email || !finalData.profile.email.includes("@")) {
    requiredErrors.push("profile.email is missing or invalid");
  }
  if (!finalData.profile?.headline) requiredErrors.push("profile.headline is empty");

  if (requiredErrors.length > 0) {
    console.error("[resume:update] Validation failed:", requiredErrors.join("; "));
    console.error("[resume:update] Last valid portfolio.json preserved.");
    process.exit(1);
  }

  console.log(`[resume:update] Extracted ${rawText.length} characters across ${Object.keys(sections).length} section(s).`);
  if (warnings.length > 0) {
    console.warn("[resume:update] Warnings:");
    warnings.forEach((w) => console.warn(`  - ${w}`));
  }

  if (dryRun) {
    console.log("[resume:update] Dry run complete. No files written.");
    return;
  }

  // Backup previous valid data before updating
  const backupPath = path.join(root, "src", "data", "portfolio.backup.json");
  if (fs.existsSync(outputPath)) {
    fs.copyFileSync(outputPath, backupPath);
  }

  fs.writeFileSync(outputPath, `${JSON.stringify(finalData, null, 2)}\n`, "utf8");
  console.log(`[resume:update] Updated ${path.relative(root, outputPath)} (backup saved to src/data/portfolio.backup.json)`);

  // Publish downloadable PDF/DOCX/TXT only if explicitly enabled
  if (config.publishResume && config.publicResumePath) {
    const dest = path.join(root, "public", config.publicResumePath.replace(/^\/+/, ""));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(sourcePath, dest);
    console.log(`[resume:update] Published public resume to ${path.relative(root, dest)}`);
  } else {
    console.log("[resume:update] publishResume=false — source resume kept private inside resume/.");
  }
}

main().catch((err) => {
  console.error("[resume:update] Unexpected error:", err);
  process.exit(1);
});
