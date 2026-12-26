import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PORTFOLIO_JSON = path.join(ROOT, "src", "data", "portfolio.json");
const TIMEOUT_MS = 12000;

async function checkUrl(label, url) {
  if (!url) {
    console.log(`  [SKIP] ${label}: not configured`);
    return { ok: true, skipped: true };
  }
  if (!url.startsWith("https://")) {
    console.log(`  [ERR]  ${label}: non-HTTPS URL (${url})`);
    return { ok: false, skipped: false };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    let response = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "HarshaPortfolioLinkCheck/1.0" },
    });
    if (response.status === 405 || response.status === 403) {
      response = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "User-Agent": "HarshaPortfolioLinkCheck/1.0" },
      });
    }
    const ok = response.status >= 200 && response.status < 400;
    console.log(
      `  [${ok ? "OK  " : "WARN"}] ${label}: HTTP ${response.status} (${response.url})`,
    );
    return { ok, skipped: false, status: response.status };
  } catch (error) {
    console.log(
      `  [WARN] ${label}: unreachable/timed out (${error instanceof Error ? error.message : String(error)})`,
    );
    return { ok: false, skipped: false };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const data = JSON.parse(fs.readFileSync(PORTFOLIO_JSON, "utf8"));
  const targets = [
    ["Profile GitHub", data.profile.github],
    ["Profile LinkedIn", data.profile.linkedIn],
  ];

  for (const project of data.projects) {
    targets.push([`${project.name} GitHub`, project.githubUrl]);
    targets.push([`${project.name} Live`, project.liveUrl]);
  }

  console.log("Checking configured public HTTPS links (non-destructive)...");
  for (const [label, url] of targets) {
    await checkUrl(label, url);
  }
  console.log(
    "\nNote: Some hosts (such as LinkedIn or sleeping Render services) may rate-limit automated checks. External warnings do not block local builds.",
  );
}

main();
