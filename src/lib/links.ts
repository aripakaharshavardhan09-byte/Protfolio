export function isSafeExternalUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function formatMailtoLink(params: {
  to: string;
  subject?: string;
  body?: string;
}): string {
  const query = new URLSearchParams();
  if (params.subject) query.set("subject", params.subject);
  if (params.body) query.set("body", params.body);
  const qs = query.toString();
  return qs ? `mailto:${params.to}?${qs}` : `mailto:${params.to}`;
}
