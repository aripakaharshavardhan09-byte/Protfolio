"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Check, Copy, Download, Mail, MapPin, Phone } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

const COSMIC_DOTS = [
  { x: 10, y: 20, r: 2.0, phase: 0.2, speed: 2.8, color: "#32e5ff" },
  { x: 22, y: 12, r: 1.5, phase: 1.1, speed: 3.4, color: "#ab4dff" },
  { x: 36, y: 28, r: 2.2, phase: 2.3, speed: 2.5, color: "#f4f7ff" },
  { x: 16, y: 66, r: 1.8, phase: 0.9, speed: 3.9, color: "#32e5ff" },
  { x: 66, y: 14, r: 1.9, phase: 1.8, speed: 2.9, color: "#ab4dff" },
  { x: 82, y: 26, r: 2.1, phase: 0.5, speed: 3.6, color: "#32e5ff" },
  { x: 88, y: 54, r: 1.7, phase: 2.7, speed: 3.1, color: "#f4f7ff" },
  { x: 76, y: 74, r: 1.9, phase: 1.4, speed: 2.7, color: "#8655ff" },
];

/**
 * Balanced two-column creative Let's Connect showcase:
 * - Desktop: Left column holds cleanly aligned heading, contact rows & liquid-fill buttons;
 *            Right column showcases the holographic-envelope developer character seamlessly edge-to-edge.
 * - Mobile:  Character stacks cleanly on top with zero horizontal seams, details & buttons aligned below.
 * - Send mail / Send Message form feature removed as requested.
 */
export function ContactSection() {
  const { motionEnabled } = usePreferences();
  const [copied, setCopied] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [greeting, setGreeting] = useState(false);
  const greetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (greetTimerRef.current) window.clearTimeout(greetTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleCharacterMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    setParallax({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handleCharacterTap = () => {
    if (greetTimerRef.current) window.clearTimeout(greetTimerRef.current);
    setGreeting(true);
    greetTimerRef.current = window.setTimeout(() => setGreeting(false), 2400);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-x-clip pb-16 pt-14 sm:pb-20 sm:pt-18 lg:pb-24 lg:pt-20"
    >
      <SectionBackdrop variant="contact" />
      <LayoutContainer className="max-w-[1380px] lg:pl-20 xl:pl-24">
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 26 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glow-box-border relative overflow-hidden rounded-[30px]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Character column — first on mobile, flush right on desktop with zero seams */}
            <div
              onPointerMove={handleCharacterMove}
              onPointerLeave={() => setParallax({ x: 0, y: 0 })}
              className="relative order-1 overflow-hidden bg-[#070a1c] lg:order-2 lg:col-span-6 xl:col-span-7"
            >
              {/* Soft twinkling cosmic particles */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                {COSMIC_DOTS.map((dot, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0.25, scale: 0.7 }}
                    animate={
                      motionEnabled
                        ? {
                            opacity: [0.2, 0.95, 0.2],
                            scale: [0.7, 1.35, 0.7],
                            y: [0, -7, 0],
                          }
                        : undefined
                    }
                    transition={{
                      duration: dot.speed,
                      repeat: Infinity,
                      delay: dot.phase,
                      ease: "easeInOut",
                    }}
                    style={{
                      left: `${dot.x}%`,
                      top: `${dot.y}%`,
                      width: `${dot.r * 2}px`,
                      height: `${dot.r * 2}px`,
                      backgroundColor: dot.color,
                      boxShadow: `0 0 12px ${dot.color}`,
                    }}
                    className="absolute rounded-full"
                  />
                ))}
              </div>

              {/* Pulsing holographic aura behind envelope */}
              <motion.span
                aria-hidden="true"
                animate={
                  motionEnabled
                    ? { opacity: [0.28, 0.65, 0.28], scale: [0.92, 1.08, 0.92] }
                    : undefined
                }
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-[18%] top-[28%] z-10 h-32 w-32 rounded-full blur-[44px] sm:h-44 sm:w-44"
                style={{
                  background:
                    "radial-gradient(circle, rgba(50,229,255,0.48) 0%, rgba(171,77,255,0.45) 58%, transparent 100%)",
                }}
              />

              {/* Greeting bubble on tap */}
              <AnimatePresence>
                {greeting && (
                  <motion.span
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.92 }}
                    transition={{ duration: 0.24 }}
                    className="glow-box-border pointer-events-none absolute right-4 top-4 z-30 rounded-full px-4 py-1.5 font-heading text-xs font-semibold text-white sm:right-6 sm:top-6 sm:text-sm"
                  >
                    Let&apos;s build something great! ✨
                  </motion.span>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={handleCharacterTap}
                aria-label="Developer character holding a floating holographic envelope — click or tap to say hi"
                className="relative block h-full min-h-[250px] w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 outline-none sm:min-h-[340px] lg:min-h-[430px] [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#32e5ff]"
              >
                <motion.div
                  animate={
                    motionEnabled
                      ? {
                          x: parallax.x * 8,
                          y: parallax.y * 5,
                          scale: greeting ? 1.035 : 1.01,
                        }
                      : undefined
                  }
                  transition={{ type: "spring", stiffness: 200, damping: 22 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/contact-character.webp"
                    alt="Smiling developer character holding a glowing floating holographic envelope"
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="pointer-events-none object-cover object-[54%_22%]"
                  />
                </motion.div>

                {/* Seamless directional blend into the left info column (desktop) & bottom edge (mobile) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1126] via-[#0b1126]/20 to-transparent lg:bg-gradient-to-r lg:from-[#0b1126] lg:via-transparent lg:to-transparent"
                />
              </button>
            </div>

            {/* Info column — cleanly aligned left on desktop, centered on mobile */}
            <div className="relative z-10 order-2 flex flex-col justify-center gap-7 bg-[#0b1126]/95 px-6 pb-9 pt-6 sm:px-10 sm:pb-11 sm:pt-8 lg:order-1 lg:col-span-6 lg:px-12 lg:py-12 xl:col-span-5">
              <div className="space-y-3 text-center lg:text-left">
                <h2
                  id="contact-heading"
                  className="font-heading text-[clamp(2.35rem,4.5vw,3.55rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white"
                >
                  Let&apos;s <span className="gradient-accent-text">Connect</span>
                </h2>
                <p className="mx-auto max-w-md text-[15px] leading-relaxed text-[var(--secondary)] sm:text-base lg:mx-0">
                  Open to collaborating on AI/ML solutions, full-stack applications, 3D digital twins, and real-time systems.
                </p>
              </div>

              {/* Clean verified contact details */}
              <div className="flex flex-col gap-4 text-sm text-[#f4f7ff] sm:text-base">
                {/* Email row with Copy button */}
                <div className="flex items-center justify-center gap-2.5 lg:justify-start">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#32e5ff]/35 bg-[#32e5ff]/10 text-[#32e5ff]">
                    <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <a
                    href={`mailto:${portfolio.profile.email}`}
                    className="min-w-0 break-all text-[12.5px] font-medium transition-colors hover:text-[#32e5ff] sm:break-normal sm:text-[15px]"
                    title={portfolio.profile.email}
                  >
                    {portfolio.profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    title={copied ? "Copied!" : "Copy email"}
                    className="btn-liquid inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#8655ff]/55 bg-[#0e152c] text-[#dfe7f5] transition-all hover:scale-105 hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Phone row */}
                {portfolio.site.showPhone && portfolio.profile.phone && (
                  <div className="flex items-center justify-center gap-2.5 lg:justify-start">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#168bff]/38 bg-[#168bff]/12 text-[#32e5ff]">
                      <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <a
                      href={portfolio.profile.phoneHref}
                      className="text-sm font-medium transition-colors hover:text-[#32e5ff] sm:text-[15px]"
                    >
                      {portfolio.profile.phone}
                    </a>
                  </div>
                )}

                {/* Location row */}
                {portfolio.site.showLocation && portfolio.profile.location && (
                  <div className="flex items-center justify-center gap-2.5 text-left lg:justify-start">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ab4dff]/38 bg-[#ab4dff]/12 text-[#ab4dff]">
                      <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium leading-snug sm:text-[15px]">
                      {portfolio.profile.location}
                    </span>
                  </div>
                )}
              </div>

              {/* Liquid-fill action buttons (NO send mail button!) */}
              <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                {portfolio.profile.github && (
                  <a
                    href={portfolio.profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dual-border btn-liquid inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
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
                    className="btn-dual-border btn-liquid inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {portfolio.profile.resumePath && (
                  <a
                    href={portfolio.profile.resumePath}
                    download
                    className="btn-dual-border btn-liquid inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </LayoutContainer>
    </section>
  );
}
