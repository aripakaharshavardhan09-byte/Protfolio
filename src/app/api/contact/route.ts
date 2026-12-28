import { NextResponse } from "next/server";
import { buildContactEmail, contactSchema } from "@/lib/contact";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DEFAULT_TO_EMAIL = "aripakaharshavardhan09@gmail.com";

// Lightweight per-instance rate limiter (protects against bursts on free tier).
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error: "Too many messages sent recently. Please wait a few minutes and try again.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please submit valid JSON." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Please fix the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  // Silently reject honeypot spam without sending email.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;

  if (!apiKey || !fromEmail) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured on this server yet. Please reach out directly via email or LinkedIn while RESEND_API_KEY and CONTACT_FROM_EMAIL are being added.",
        code: "EMAIL_NOT_CONFIGURED",
      },
      { status: 503 },
    );
  }

  const emailContent = buildContactEmail(parsed.data, new Date().toISOString());

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: parsed.data.email,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          error:
            "The email service rejected the delivery request. Please try again shortly or reach out directly via LinkedIn.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your message has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to reach the email service right now. Please try again shortly.",
      },
      { status: 502 },
    );
  }
}
