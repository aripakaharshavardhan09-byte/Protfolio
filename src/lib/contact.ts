import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company / organization must be 120 characters or fewer.")
    .optional()
    .default(""),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject (at least 3 characters).")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message (at least 10 characters).")
    .max(4000, "Message must be 4,000 characters or fewer."),
  // Honeypot field — bots typically fill it, real users leave it empty.
  website: z.string().max(200).optional().default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function buildContactEmail(payload: ContactPayload, timestampIso: string) {
  const safeName = escapeHtml(payload.fullName);
  const safeEmail = escapeHtml(payload.email);
  const safeCompany = payload.company ? escapeHtml(payload.company) : "Not provided";
  const safeSubject = escapeHtml(payload.subject);
  const safeMessageHtml = escapeHtml(payload.message).replaceAll("\n", "<br />");

  const emailSubject = `Portfolio Inquiry — ${payload.subject}`;

  const text = [
    `New message from AHV Portfolio`,
    ``,
    `From: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Company / Organization: ${payload.company || "Not provided"}`,
    `Subject: ${payload.subject}`,
    `Received: ${timestampIso}`,
    ``,
    `Message:`,
    payload.message,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#070b18;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f4f7ff;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#0c1224;border:1px solid #263159;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:linear-gradient(95deg,#168bff,#9238f7);color:#ffffff;">
          <strong style="font-size:16px;letter-spacing:0.04em;">AHV PORTFOLIO INQUIRY</strong>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;line-height:1.6;">
          <p style="margin:0 0 8px;"><strong>From:</strong> ${safeName}</p>
          <p style="margin:0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin:0 0 8px;"><strong>Company / Organization:</strong> ${safeCompany}</p>
          <p style="margin:0 0 8px;"><strong>Subject:</strong> ${safeSubject}</p>
          <p style="margin:0 0 18px;color:#b7c3da;font-size:12px;"><strong>Timestamp:</strong> ${escapeHtml(timestampIso)}</p>
          <div style="padding:16px;background:#070b18;border:1px solid #1e2948;border-radius:10px;color:#dfe7f5;font-size:14px;">
            ${safeMessageHtml}
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject: emailSubject, text, html };
}
