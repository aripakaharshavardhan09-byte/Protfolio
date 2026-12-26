import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import sharp from "sharp";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  isAllowedOrigin,
  isLoopbackHost,
  MAX_PHOTO_BYTES,
  parseObjectPosition,
} from "@/lib/photo-validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PORTFOLIO_JSON_PATH = path.join(process.cwd(), "src", "data", "portfolio.json");
const TARGET_PHOTO_PATH = path.join(process.cwd(), "public", "images", "profile.webp");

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

export async function GET(request: NextRequest) {
  const blocked = guardDevLoopback(request);
  if (blocked) return blocked;

  const raw = await fs.readFile(PORTFOLIO_JSON_PATH, "utf8");
  const data = JSON.parse(raw);
  return NextResponse.json({
    src: data.profile.photo.src,
    objectPosition: data.profile.photo.objectPosition,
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
        .webp({ quality: 86, effort: 4 })
        .toBuffer();

      const outMeta = await sharp(webpBuffer).metadata();
      await atomicWrite(TARGET_PHOTO_PATH, webpBuffer);
      savedSrc = "/images/profile.webp";
      summaryMessage = `Saved public/images/profile.webp (${outMeta.width}x${outMeta.height}, ${(webpBuffer.length / 1024).toFixed(1)} KB, metadata stripped).`;
    }

    const rawJson = await fs.readFile(PORTFOLIO_JSON_PATH, "utf8");
    const data = JSON.parse(rawJson);
    if (savedSrc) {
      data.profile.photo.src = savedSrc;
    }
    data.profile.photo.objectPosition = objectPosition;
    await atomicWrite(PORTFOLIO_JSON_PATH, `${JSON.stringify(data, null, 2)}\n`);

    return NextResponse.json({
      ok: true,
      src: data.profile.photo.src,
      objectPosition: data.profile.photo.objectPosition,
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
  await atomicWrite(PORTFOLIO_JSON_PATH, `${JSON.stringify(data, null, 2)}\n`);
  await fs.rm(TARGET_PHOTO_PATH, { force: true });

  return NextResponse.json({
    ok: true,
    src: null,
    message: "Reset profile photo to AHV initials placeholder.",
  });
}
