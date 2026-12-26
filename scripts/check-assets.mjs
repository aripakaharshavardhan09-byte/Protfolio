import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PORTFOLIO_JSON = path.join(ROOT, "src", "data", "portfolio.json");
const PUBLIC_DIR = path.join(ROOT, "public");

let warnings = 0;
let errors = 0;

function check(condition, level, message) {
  if (condition) {
    console.log(`  [OK]   ${message}`);
  } else if (level === "error") {
    errors += 1;
    console.error(`  [ERR]  ${message}`);
  } else {
    warnings += 1;
    console.warn(`  [WARN] ${message}`);
  }
}

function main() {
  console.log("Checking portfolio assets...");
  if (!fs.existsSync(PORTFOLIO_JSON)) {
    console.error("[ERR] Missing src/data/portfolio.json");
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(PORTFOLIO_JSON, "utf8"));

  // Check resume PDF
  const resumeFull = path.join(PUBLIC_DIR, data.profile.resumePath.replace(/^\//, ""));
  check(
    fs.existsSync(resumeFull) && fs.statSync(resumeFull).size > 1000,
    "error",
    `Resume PDF exists at public${data.profile.resumePath}`,
  );

  // Check profile photo
  if (data.profile.photo.src) {
    const photoFull = path.join(PUBLIC_DIR, data.profile.photo.src.replace(/^\//, ""));
    check(
      fs.existsSync(photoFull) && fs.statSync(photoFull).size > 500,
      "error",
      `Profile photo exists at public${data.profile.photo.src}`,
    );
  } else {
    check(true, "warn", "Profile photo not set (will display AHV initials placeholder).");
  }

  // Check project images if configured
  for (const project of data.projects) {
    if (project.coverImage) {
      const coverFull = path.join(PUBLIC_DIR, project.coverImage.replace(/^\//, ""));
      check(
        fs.existsSync(coverFull),
        "error",
        `${project.slug} cover image exists at public${project.coverImage}`,
      );
    } else {
      console.log(`  [INFO] ${project.slug}: no coverImage set (using original procedural illustration).`);
    }

    for (const shot of project.screenshots ?? []) {
      const shotFull = path.join(PUBLIC_DIR, shot.replace(/^\//, ""));
      check(fs.existsSync(shotFull), "error", `${project.slug} screenshot exists at public${shot}`);
    }
  }

  console.log(`\nAsset check finished: ${errors} error(s), ${warnings} warning(s).`);
  if (errors > 0) process.exit(1);
}

main();
