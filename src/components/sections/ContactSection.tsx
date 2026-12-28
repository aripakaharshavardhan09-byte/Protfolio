"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FormState {
  fullName: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  company: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactSection() {
  const { motionEnabled } = usePreferences();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Please enter a short subject.";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please enter at least 10 characters.";
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before sending.");
      return;
    }

    setStatus("submitting");
    setFeedback("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Unable to send your message right now. Please try again later.",
        );
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Your message has been sent successfully.");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your message. Please try again.");
    }
  };

  const inputBase =
    "w-full rounded-xl border border-[#c8d5ee]/16 bg-[#070b18]/85 px-4 py-3 text-sm text-white placeholder-[#7f90ae] transition-all focus:border-[#32e5ff] focus:bg-[#0b1226] focus:outline-none focus:ring-2 focus:ring-[#32e5ff]/25";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-x-clip pb-12 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20"
    >
      <SectionBackdrop variant="contact" />
      <LayoutContainer className="max-w-[1440px] lg:pl-20 xl:pl-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Heading + verified contact details + Download Resume & Social links */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 22 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-7 lg:col-span-5"
          >
            <div className="space-y-4">
              <h2
                id="contact-heading"
                className="font-heading text-[clamp(2.5rem,4.8vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
              >
                Let&apos;s <span className="gradient-accent-text">Connect</span>
              </h2>
              <p className="max-w-md text-[15px] leading-relaxed text-[var(--secondary)] sm:text-base">
                Send a message directly for AI/ML, full-stack development, 3D web projects, or collaboration opportunities.
              </p>
            </div>

            <div className="space-y-4 text-sm text-[var(--secondary)] sm:text-[15px]">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${portfolio.profile.email}`}
                  className="inline-flex min-w-0 max-w-full items-center gap-3 font-medium text-white transition-colors hover:text-[var(--cyan)]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c8d5ee]/14 bg-[#0c1224] text-[var(--violet)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="break-all sm:break-normal">{portfolio.profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-[#c8d5ee]/18 bg-[#0c1224] px-3 py-1 font-tech text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--cyan)] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--success)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {portfolio.site.showPhone && portfolio.profile.phone && (
                <a
                  href={portfolio.profile.phoneHref}
                  className="inline-flex w-fit items-center gap-3 font-medium text-white transition-colors hover:text-[var(--cyan)]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c8d5ee]/14 bg-[#0c1224] text-[var(--cyan)]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{portfolio.profile.phone}</span>
                </a>
              )}

              {portfolio.site.showLocation && portfolio.profile.location && (
                <p className="inline-flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c8d5ee]/14 bg-[#0c1224] text-[#ab4dff]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{portfolio.profile.location}</span>
                </p>
              )}
            </div>

            {/* Verified secondary actions — old Email Me button removed */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {portfolio.profile.github && (
                <a
                  href={portfolio.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c8d5ee]/18 bg-[#0c1224]/85 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#32e5ff]/60 hover:text-[#32e5ff]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
              {portfolio.profile.linkedIn && (
                <a
                  href={portfolio.profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c8d5ee]/18 bg-[#0c1224]/85 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#8655ff]/65 hover:text-[#d8c2ff]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
              {portfolio.profile.resumePath && (
                <a
                  href={portfolio.profile.resumePath}
                  download
                  className="btn-dual-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right column: Dark translucent glass contact form backed by POST /api/contact */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 24 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Send a message"
              className="contact-glass-frame rounded-[26px] p-6 sm:p-8 lg:p-9"
            >
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField("website", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-fullName"
                    className="block text-sm font-medium text-[var(--secondary)]"
                  >
                    Full Name <span className="text-[var(--cyan)]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    className={`${inputBase} ${fieldErrors.fullName ? "border-[var(--error)]" : ""}`}
                  />
                  {fieldErrors.fullName && (
                    <p className="text-xs text-[var(--error)]">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--secondary)]"
                  >
                    Email Address <span className="text-[var(--cyan)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`${inputBase} ${fieldErrors.email ? "border-[var(--error)]" : ""}`}
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-[var(--error)]">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-company"
                    className="block text-sm font-medium text-[var(--secondary)]"
                  >
                    Company / Organization{" "}
                    <span className="text-xs font-normal text-[var(--subtle)]">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company or team name"
                    value={form.company}
                    onChange={(e) => updateField("company", e.target.value)}
                    className={inputBase}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[var(--secondary)]"
                  >
                    Subject <span className="text-[var(--cyan)]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Project, internship, or inquiry"
                    value={form.subject}
                    onChange={(e) => updateField("subject", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className={`${inputBase} ${fieldErrors.subject ? "border-[var(--error)]" : ""}`}
                  />
                  {fieldErrors.subject && (
                    <p className="text-xs text-[var(--error)]">{fieldErrors.subject}</p>
                  )}
                </div>
              </div>

              <div className="mt-5 space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--secondary)]"
                >
                  Message <span className="text-[var(--cyan)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Share details about what you'd like to build or discuss..."
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className={`${inputBase} resize-y ${fieldErrors.message ? "border-[var(--error)]" : ""}`}
                />
                {fieldErrors.message && (
                  <p className="text-xs text-[var(--error)]">{fieldErrors.message}</p>
                )}
              </div>

              {/* Status feedback */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-[var(--success)]/45 bg-[var(--success)]/10 text-[var(--success)]"
                      : "border-[var(--error)]/45 bg-[var(--error)]/10 text-[var(--error)]"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                <p className="font-tech text-[11px] text-[var(--subtle)]">
                  Delivered securely via server-side API.
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[image:var(--btn-primary-bg)] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8655ff]/30 transition-all hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </LayoutContainer>
    </section>
  );
}
