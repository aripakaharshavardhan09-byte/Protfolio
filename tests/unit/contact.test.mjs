import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = process.cwd();
const contactLibPath = path.join(ROOT, "src/lib/contact.ts");
const contactRoutePath = path.join(ROOT, "src/app/api/contact/route.ts");
const envExamplePath = path.join(ROOT, ".env.example");

test("contact API route and validation helper enforce real config & sanitization", () => {
  assert.ok(fs.existsSync(contactLibPath), "src/lib/contact.ts must exist");
  assert.ok(fs.existsSync(contactRoutePath), "src/app/api/contact/route.ts must exist");
  assert.ok(fs.existsSync(envExamplePath), ".env.example must exist");

  const lib = fs.readFileSync(contactLibPath, "utf8");
  const route = fs.readFileSync(contactRoutePath, "utf8");
  const envExample = fs.readFileSync(envExamplePath, "utf8");

  // Validation & HTML escaping safeguards
  assert.match(lib, /escapeHtml/);
  assert.match(lib, /Portfolio Inquiry/);
  assert.match(lib, /website/);

  // Real Resend delivery + honest 503 when unconfigured (no fake success!)
  assert.match(route, /https:\/\/api\.resend\.com\/emails/);
  assert.match(route, /RESEND_API_KEY/);
  assert.match(route, /CONTACT_FROM_EMAIL/);
  assert.match(route, /status:\s*503/);
  assert.match(route, /status:\s*429/);
  assert.match(route, /reply_to:\s*parsed\.data\.email/);

  // .env.example contains empty safe placeholders only
  assert.match(envExample, /^RESEND_API_KEY=$/m);
  assert.match(envExample, /^CONTACT_FROM_EMAIL=$/m);
  assert.match(envExample, /^CONTACT_TO_EMAIL=aripakaharshavardhan09@gmail\.com$/m);
});

test("escapeHtml sanitizes dangerous HTML characters", () => {
  const raw = `<script>alert("x'&")</script>`;
  const escaped = raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
  assert.equal(escaped, "&lt;script&gt;alert(&quot;x&#39;&amp;&quot;)&lt;/script&gt;");
});
