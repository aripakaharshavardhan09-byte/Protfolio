import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { NextResponse, type NextRequest } from "next/server";
import sharp from "sharp";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  isAllowedOrigin,
  isLoopbackHost,
  MAX_PHOTO_BYTES,
  parseObjectPosition,
} from "@/lib/photo-validation";

const execFileAsync = promisify(execFile);

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PORTFOLIO_JSON_PATH = path.join(process.cwd(), "src", "data", "portfolio.json");
const TARGET_PHOTO_PATH = path.join(process.cwd(), "public", "images", "profile.webp");
const TARGET_CUTOUT_PATH = path.join(process.cwd(), "public", "images", "profile-cutout.webp");

const VISION_SCRIPT = `
import Foundation
import Vision
import CoreImage
import AppKit

let args = CommandLine.arguments
guard args.count >= 3 else { exit(1) }
guard let inputImage = CIImage(contentsOf: URL(fileURLWithPath: args[1])) else { exit(1) }
let handler = VNImageRequestHandler(ciImage: inputImage, options: [:])
let request = VNGenerateForegroundInstanceMaskRequest()
do {
    try handler.perform([request])
    guard let result = request.results?.first else { exit(1) }
    let masked = try result.generateMaskedImage(ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: true)
    let outCI = CIImage(cvPixelBuffer: masked)
    let ctx = CIContext()
    guard let cg = ctx.createCGImage(outCI, from: outCI.extent) else { exit(1) }
    guard let data = NSBitmapImageRep(cgImage: cg).representation(using: .png, properties: [:]) else { exit(1) }
    try data.write(to: URL(fileURLWithPath: args[2]))
} catch {
    exit(1)
}
`;

function guardDevLoopback(request: NextRequest): NextResponse | null {
  if (process.env.NODE_ENV !== "development") {
    return new NextResponse("Not found", { status: 404 });
  }
  const host = request.headers.get("host");
  if (!isLoopbackHost(host)) {
    return NextResponse.json(
      { error: "Owner photo editor is only accessible from loopback (127.0.0.1 / localhost)." },
      { status: 403 },
    );
  }
  const origin = request.headers.get("origin");
  if (!isAllowedOrigin(origin, host)) {
    return NextResponse.json(
      { error: "Cross-origin requests are not allowed." },
      { status: 403 },
    );
  }
  return null;
}

async function atomicWrite(filePath: string, data: Buffer | string) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.tmp-${process.pid}-${Date.now()}`;
  await fs.writeFile(tempPath, data);
  await fs.rename(tempPath, filePath);
}

async function tryGenerateCutout(sourceWebpBuffer: Buffer): Promise<boolean> {
  if (process.platform !== "darwin") return false;
  const stamp = `${process.pid}-${Date.now()}`;
  const tmpDir = os.tmpdir();
  const swiftPath = path.join(tmpDir, `ahv-bg-${stamp}.swift`);
  const inPath = path.join(tmpDir, `ahv-in-${stamp}.png`);
  const outPngPath = path.join(tmpDir, `ahv-out-${stamp}.png`);
  try {
    await fs.writeFile(swiftPath, VISION_SCRIPT, "utf8");
    const pngBuf = await sharp(sourceWebpBuffer).png().toBuffer();
    await fs.writeFile(inPath, pngBuf);
    await execFileAsync("swift", [swiftPath, inPath, outPngPath], { timeout: 25000 });
    const cutoutWebp = await sharp(outPngPath)
      .resize({ width: 960, height: 1200, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 92, alphaQuality: 95, effort: 4 })
      .toBuffer();
    await atomicWrite(TARGET_CUTOUT_PATH, cutoutWebp);
    return true;
  } catch {
    return false;
  } finally {
    await Promise.all([
      fs.rm(swiftPath, { force: true }),
      fs.rm(inPath, { force: true }),
      fs.rm(outPngPath, { force: true }),
    ]);
  }
}

export async function GET(request: NextRequest) {
  const blocked = guardDevLoopback(request);
  if (blocked) return blocked;

  const raw = await fs.readFile(PORTFOLIO_JSON_PATH, "utf8");
  const data = JSON.parse(raw);
  return NextResponse.json({
    src: data.profile.photo.src,
    cutoutSrc: data.profile.photo.cutoutSrc ?? null,
    objectPosition: data.profile.photo.objectPosition,
    updatedAt: data.profile.photo.updatedAt ?? null,
  });
}

export async function POST(request: NextRequest) {
  const blocked = guardDevLoopback(request);
  if (blocked) return blocked;

  try {
    const formData = await request.formData();
    const photoEntry = formData.get("photo");
    const objectPosition = parseObjectPosition(formData.get("objectPosition"));

    let summaryMessage = "Updated portrait focal position.";
    let savedSrc: string | null = null;
    let savedCutoutSrc: string | null = null;

    if (photoEntry instanceof File && photoEntry.size > 0) {
      if (!ALLOWED_IMAGE_MIME_TYPES.has(photoEntry.type)) {
        return NextResponse.json(
          { error: "Unsupported format. Upload JPEG, PNG, or WebP (no SVG)." },
          { status: 400 },
        );
      }
      if (photoEntry.size > MAX_PHOTO_BYTES) {
        return NextResponse.json(
          { error: "Image exceeds 5 MB limit." },
          { status: 400 },
        );
      }

      const buffer = Buffer.from(await photoEntry.arrayBuffer());
      const meta = await sharp(buffer).metadata();
      if (!meta.format || !["jpeg", "png", "webp"].includes(meta.format)) {
        return NextResponse.json(
          { error: "Invalid or corrupted image file." },
          { status: 400 },
        );
      }

      const webpBuffer = await sharp(buffer)
        .rotate()
        .resize({
          width: 1200,
          height: 1200,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: 88, effort: 4 })
        .toBuffer();

      const outMeta = await sharp(webpBuffer).metadata();
      await atomicWrite(TARGET_PHOTO_PATH, webpBuffer);
      savedSrc = "/images/profile.webp";

      const cutoutOk = await tryGenerateCutout(webpBuffer);
      savedCutoutSrc = cutoutOk ? "/images/profile-cutout.webp" : "/images/profile.webp";
      summaryMessage = cutoutOk
        ? `Saved profile.webp (${outMeta.width}x${outMeta.height}) and updated transparent cutout profile-cutout.webp.`
        : `Saved profile.webp (${outMeta.width}x${outMeta.height}, metadata stripped). Hero updated directly.`;
    }

    const rawJson = await fs.readFile(PORTFOLIO_JSON_PATH, "utf8");
    const data = JSON.parse(rawJson);
    if (savedSrc) {
      data.profile.photo.src = savedSrc;
      data.profile.photo.cutoutSrc = savedCutoutSrc;
      data.profile.photo.updatedAt = Date.now();
    }
    data.profile.photo.objectPosition = objectPosition;
    await atomicWrite(PORTFOLIO_JSON_PATH, `${JSON.stringify(data, null, 2)}\n`);

    return NextResponse.json({
      ok: true,
      src: data.profile.photo.src,
      cutoutSrc: data.profile.photo.cutoutSrc,
      objectPosition: data.profile.photo.objectPosition,
      updatedAt: data.profile.photo.updatedAt ?? null,
      message: summaryMessage,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed." },
      { status: 400 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  const blocked = guardDevLoopback(request);
  if (blocked) return blocked;

  const rawJson = await fs.readFile(PORTFOLIO_JSON_PATH, "utf8");
  const data = JSON.parse(rawJson);
  data.profile.photo.src = null;
  data.profile.photo.cutoutSrc = null;
  data.profile.photo.updatedAt = Date.now();
  await atomicWrite(PORTFOLIO_JSON_PATH, `${JSON.stringify(data, null, 2)}\n`);
  await Promise.all([
    fs.rm(TARGET_PHOTO_PATH, { force: true }),
    fs.rm(TARGET_CUTOUT_PATH, { force: true }),
  ]);

  return NextResponse.json({
    ok: true,
    src: null,
    cutoutSrc: null,
    message: "Reset profile photo to AHV initials placeholder.",
  });
}
