"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { formatMailtoLink } from "@/lib/links";
import { portfolio } from "@/lib/portfolio";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback silently if clipboard permission unavailable
    }
  };

  const buildDraftBody = () =>
    `Hi Harsha,\n\n${message.trim()}\n\nBest,\n${name.trim()} (${email.trim()})`;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      setPreparedMailto(null);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      setPreparedMailto(null);
      return;
    }
    setError(null);
    const mailto = formatMailtoLink({
      to: portfolio.profile.email,
      subject: `Portfolio inquiry from ${name.trim()}`,
      body: buildDraftBody(),
    });
    setPreparedMailto(mailto);
  };

  const handleCopyMessage = async () => {
    if (!message.trim()) return;
    try {
      await navigator.clipboard.writeText(buildDraftBody());
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            06 · Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold text-[var(--text)] sm:text-4xl"
          >
            Get in Touch
          </h2>
          <p className="max-w-2xl text-sm text-[var(--text-muted)]">
            {portfolio.profile.availability}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct contact links */}
          <div className="space-y-4 lg:col-span-5">
            <div className="editorial-card rounded-2xl p-6 space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Email
                </span>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${portfolio.profile.email}`}
                    className="inline-flex items-center gap-2 break-all text-sm font-medium text-[var(--text)] hover:text-[var(--accent-cyan)] sm:text-base"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
                    <span>{portfolio.profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {portfolio.site.showPhone && (
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Phone
                  </span>
                  <div className="mt-1.5">
                    <a
                      href={portfolio.profile.phoneHref}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text)] hover:text-[var(--accent-cyan)] sm:text-base"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
                      <span>{portfolio.profile.phone}</span>
                    </a>
                  </div>
                </div>
              )}

              {portfolio.site.showLocation && (
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Location
                  </span>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{portfolio.profile.location}</span>
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
                <a
                  href={portfolio.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent-cyan)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={portfolio.profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent-cyan)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Client-side email app draft form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="editorial-card space-y-4 rounded-2xl p-6 lg:col-span-7"
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                Draft an Email
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                This portfolio does not run a paid email backend. Submitting validates your message and prepares an email app link or copyable draft — it does not send automatically.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-medium text-[var(--text-secondary)]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Recruiter"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-medium text-[var(--text-secondary)]">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-medium text-[var(--text-secondary)]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the internship role or project..."
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Prepare Email Draft</span>
              </button>
              <button
                type="button"
                onClick={handleCopyMessage}
                disabled={!message.trim()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] disabled:opacity-45"
              >
                {copiedMessage ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Draft Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>

            {preparedMailto && (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-[var(--text)]"
              >
                <p className="font-medium">
                  Draft ready — click below to open your email app (nothing has been sent automatically).
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={preparedMailto}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open email app</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text)]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy draft text</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
