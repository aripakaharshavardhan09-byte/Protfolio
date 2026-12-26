import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PORTFOLIO_JSON_PATH = path.join(ROOT, "src", "data", "portfolio.json");
const TARGET_PHOTO_PATH = path.join(ROOT, "public", "images", "profile.webp");
const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function atomicWrite(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.tmp-${process.pid}-${Date.now()}`;
  await fs.writeFile(tempPath, data);
  await fs.rename(tempPath, filePath);
}

function parseObjectPosition(raw) {
  if (!raw) return "50% 20%";
  const match = String(raw).trim().match(/^(\d{1,3})%\s+(\d{1,3})%$/);
  if (!match) {
    throw new Error("Position must use format '<x>% <y>%' (e.g. '50% 20%').");
  }
  const x = Math.min(100, Math.max(0, Number(match[1])));
  const y = Math.min(100, Math.max(0, Number(match[2])));
  return `${x}% ${y}%`;
}

async function resetPhoto() {
  const raw = await fs.readFile(PORTFOLIO_JSON_PATH, "utf8");
  const data = JSON.parse(raw);
  data.profile.photo.src = null;
  await atomicWrite(PORTFOLIO_JSON_PATH, `${JSON.stringify(data, null, 2)}\n`);
  await fs.rm(TARGET_PHOTO_PATH, { force: true });
  console.log("Reset profile photo to AHV initials placeholder.");
}

async function updatePhoto(inputPath, positionArg) {
  const resolved = path.resolve(inputPath);
  const ext = path.extname(resolved).toLowerCase();
  if (!ALLOWED_EXT.has(ext)) {
    throw new Error("Unsupported file type. Use JPEG (.jpg/.jpeg), PNG (.png), or WebP (.webp).");
  }

  const stat = await fs.stat(resolved);
  if (!stat.isFile()) {
    throw new Error("Input path is not a regular file.");
  }
  if (stat.size > MAX_BYTES) {
    throw new Error(`File exceeds 5 MB limit (${(stat.size / (1024 * 1024)).toFixed(2)} MB).`);
  }

  const inputBuffer = await fs.readFile(resolved);
  const meta = await sharp(inputBuffer).metadata();
  if (!meta.format || !["jpeg", "png", "webp"].includes(meta.format)) {
    throw new Error("Decoded image format is not JPEG, PNG, or WebP.");
  }

  // Auto-orient, resize within 1200x1200 without upscaling, strip EXIF/metadata, encode WebP
  const webpBuffer = await sharp(inputBuffer)
    .rotate()
    .resize({
      width: 1200,
      height: 1200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 86, effort: 4 })
    .toBuffer();

  const outMeta = await sharp(webpBuffer).metadata();
  await atomicWrite(TARGET_PHOTO_PATH, webpBuffer);

  const rawJson = await fs.readFile(PORTFOLIO_JSON_PATH, "utf8");
  const data = JSON.parse(rawJson);
  data.profile.photo.src = "/images/profile.webp";
  if (positionArg) {
    data.profile.photo.objectPosition = parseObjectPosition(positionArg);
  }
  await atomicWrite(PORTFOLIO_JSON_PATH, `${JSON.stringify(data, null, 2)}\n`);

  console.log(
    `Updated profile photo -> public/images/profile.webp (${outMeta.width}x${outMeta.height}, ${(webpBuffer.length / 1024).toFixed(1)} KB, metadata stripped).`,
  );
  console.log(`Updated src/data/portfolio.json -> objectPosition: "${data.profile.photo.objectPosition}"`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    console.log("Usage:");
    console.log('  npm run profile:photo -- "/absolute/path/to/photo.jpg" [--position "50% 20%"]');
    console.log("  npm run profile:photo -- --reset");
    process.exit(0);
  }

  if (args[0] === "--reset") {
    await resetPhoto();
    return;
  }

  const posIndex = args.indexOf("--position");
  const positionArg = posIndex !== -1 ? args[posIndex + 1] : undefined;
  await updatePhoto(args[0], positionArg);
}

main().catch((error) => {
  console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
