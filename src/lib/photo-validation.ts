export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

export function parseObjectPosition(value: unknown): string {
  if (typeof value !== "string") return "50% 20%";
  const match = value.trim().match(/^(\d{1,3})%\s+(\d{1,3})%$/);
  if (!match) return "50% 20%";
  const x = Math.min(100, Math.max(0, Number(match[1])));
  const y = Math.min(100, Math.max(0, Number(match[2])));
  return `${x}% ${y}%`;
}

export function isLoopbackHost(hostHeader: string | null): boolean {
  if (!hostHeader) return false;
  const hostname = hostHeader.split(":")[0].toLowerCase().trim();
  return (
    hostname === "127.0.0.1" ||
    hostname === "localhost" ||
    hostname === "[::1]" ||
    hostname === "::1"
  );
}

export function isAllowedOrigin(
  originHeader: string | null,
  hostHeader: string | null,
): boolean {
  if (!originHeader) return true; // non-browser CLI or same-origin navigation without Origin
  try {
    const origin = new URL(originHeader);
    if (!isLoopbackHost(origin.host)) return false;
    if (hostHeader && origin.host !== hostHeader) return false;
    return true;
  } catch {
    return false;
  }
}
