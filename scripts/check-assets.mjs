import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PORTFOLIO_JSON = path.join(ROOT, "src", "data", "portfolio.json");
const PUBLIC_DIR = path.join(ROOT, "public");

let errors = 0;

function check(condition, message) {
  if (condition) {
    console.log(`  [OK]   ${message}`);
  } else {
    errors += 1;
    console.error(`  [ERR]  ${message}`);
  }
}

function main() {
  console.log("Checking portfolio assets...");
  const data = JSON.parse(fs.readFileSync(PORTFOLIO_JSON, "utf8"));

  const resumeFull = path.join(PUBLIC_DIR, data.profile.resumePath.replace(/^\//, ""));
  check(
    fs.existsSync(resumeFull) && fs.statSync(resumeFull).size > 1000,
    `Resume PDF exists at public${data.profile.resumePath}`,
  );

  if (data.profile.photo.src) {
    const photoFull = path.join(PUBLIC_DIR, data.profile.photo.src.replace(/^\//, ""));
    check(
      fs.existsSync(photoFull) && fs.statSync(photoFull).size > 500,
      `Profile photo exists at public${data.profile.photo.src}`,
    );
  }

  for (const project of data.projects) {
    const coverFull = path.join(PUBLIC_DIR, project.coverImage.replace(/^\//, ""));
    check(
      fs.existsSync(coverFull) && fs.statSync(coverFull).size > 1000,
      `${project.slug} cover image exists at public${project.coverImage}`,
    );
    for (const shot of project.screenshots ?? []) {
      const shotPath = typeof shot === "string" ? shot : shot.src;
      const shotFull = path.join(PUBLIC_DIR, shotPath.replace(/^\//, ""));
      check(
        fs.existsSync(shotFull),
        `${project.slug} screenshot exists at public${shotPath}`,
      );
    }
  }

  console.log(`\nAsset check finished: ${errors} error(s).`);
  if (errors > 0) process.exit(1);
}

main();
