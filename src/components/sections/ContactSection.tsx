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

interface SparkleDot {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

const COSMIC_DOTS: SparkleDot[] = [
  { x: 14, y: 24, r: 2.2, phase: 0.2, speed: 2.8, color: "#32e5ff" },
  { x: 24, y: 16, r: 1.6, phase: 1.1, speed: 3.4, color: "#ab4dff" },
  { x: 32, y: 38, r: 2.4, phase: 2.3, speed: 2.5, color: "#f4f7ff" },
  { x: 18, y: 58, r: 1.8, phase: 0.9, speed: 3.9, color: "#32e5ff" },
  { x: 40, y: 28, r: 1.4, phase: 3.1, speed: 3.2, color: "#168bff" },
  { x: 64, y: 18, r: 1.9, phase: 1.8, speed: 2.9, color: "#ab4dff" },
  { x: 78, y: 28, r: 2.1, phase: 0.5, speed: 3.6, color: "#32e5ff" },
  { x: 86, y: 46, r: 1.7, phase: 2.7, speed: 3.1, color: "#f4f7ff" },
  { x: 74, y: 62, r: 2.0, phase: 1.4, speed: 2.7, color: "#8655ff" },
  { x: 90, y: 22, r: 1.5, phase: 3.6, speed: 4.1, color: "#32e5ff" },
];

/**
 * Creative Let's Connect showcase matching the supplied holographic-envelope character reference.
 * Send Mail / Send Message form feature removed as requested.
 * Fully aligned and responsive across laptop & mobile screens.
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
      <LayoutContainer className="max-w-[1160px] lg:pl-20 xl:pl-24">
        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 26 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glow-box-border relative overflow-hidden rounded-[32px] pb-10 sm:pb-12 lg:pb-14"
        >
          {/* Top full-bleed interactive character holding floating holographic envelope (zero inner seams!) */}
          <div
            onPointerMove={handleCharacterMove}
            onPointerLeave={() => setParallax({ x: 0, y: 0 })}
            className="relative mx-auto w-full overflow-hidden rounded-t-[31px] bg-[#070b1a]"
          >
            {/* Floating twinkling cosmic particles around character & envelope */}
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
                          y: [0, -8, 0],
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

            {/* Subtle envelope aura pulse */}
            <motion.span
              aria-hidden="true"
              animate={
                motionEnabled
                  ? { opacity: [0.35, 0.72, 0.35], scale: [0.92, 1.08, 0.92] }
                  : undefined
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-[18%] top-[24%] z-10 h-32 w-32 rounded-full blur-[46px] sm:h-40 sm:w-40"
              style={{
                background:
                  "radial-gradient(circle, rgba(50,229,255,0.5) 0%, rgba(171,77,255,0.45) 58%, transparent 100%)",
              }}
            />

            {/* Clickable greeting bubble on tap */}
            <AnimatePresence>
              {greeting && (
                <motion.span
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  className="glow-box-border pointer-events-none absolute right-4 top-4 z-30 rounded-full px-4 py-1.5 font-heading text-xs font-semibold text-white sm:right-10 sm:top-6 sm:text-sm"
                >
                  Let&apos;s build something great! ✨
                </motion.span>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={handleCharacterTap}
              aria-label="Developer character holding a floating holographic envelope — click or tap to say hi"
              className="relative mx-auto block aspect-[1374/620] w-full max-w-[920px] cursor-pointer overflow-hidden border-0 bg-transparent p-0 outline-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#32e5ff]"
            >
              <motion.div
                animate={
                  motionEnabled
                    ? {
                        x: parallax.x * 8,
                        y: parallax.y * 5,
                        scale: greeting ? 1.03 : 1,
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
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 920px"
                  className="pointer-events-none object-cover object-center"
                />
              </motion.div>
              {/* Soft seamless bottom fade blending hoodie into contact details */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 58%, rgba(10,16,36,0.75) 84%, rgba(10,16,36,1) 100%), linear-gradient(to right, rgba(7,11,26,0.85) 0%, transparent 10%, transparent 90%, rgba(7,11,26,0.85) 100%)",
                }}
              />
            </button>
          </div>

          <div className="relative z-10 -mt-6 px-5 sm:-mt-10 sm:px-10 lg:-mt-12 lg:px-14">
            {/* Heading */}
            <div className="text-center">
            <h2
              id="contact-heading"
              className="font-heading text-[clamp(2.15rem,4.4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
            >
              Let&apos;s <span className="gradient-accent-text">Connect</span>
            </h2>
          </div>

          {/* Clean aligned contact details matching uploaded reference */}
          <div className="relative z-10 mx-auto mt-6 flex w-full max-w-[660px] flex-col gap-3.5 text-sm text-white sm:mt-7 sm:text-[17px]">
            {/* Email row with glowing icon Copy button */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:justify-start sm:gap-3">
              <Mail
                className="h-[18px] w-[18px] shrink-0 text-[#32e5ff] drop-shadow-[0_0_8px_rgba(50,229,255,0.6)] sm:h-[22px] sm:w-[22px]"
                aria-hidden="true"
              />
              <a
                href={`mailto:${portfolio.profile.email}`}
                className="truncate text-[13px] font-medium text-[#f4f7ff] transition-colors hover:text-[#32e5ff] sm:text-[17px]"
              >
                {portfolio.profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? "Email copied" : "Copy email address"}
                title={copied ? "Copied!" : "Copy email"}
                className="btn-liquid inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#8655ff]/55 bg-[#0c1224]/90 text-[#dfe7f5] transition-all hover:scale-105 hover:text-white sm:h-9 sm:w-9"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              {copied && (
                <span className="font-tech text-xs font-medium text-[var(--success)]">
                  Copied!
                </span>
              )}
            </div>

            {/* Phone row */}
            {portfolio.site.showPhone && portfolio.profile.phone && (
              <div className="flex items-center justify-center gap-3 sm:justify-start">
                <Phone
                  className="h-5 w-5 shrink-0 text-[#32e5ff] drop-shadow-[0_0_8px_rgba(50,229,255,0.6)] sm:h-[22px] sm:w-[22px]"
                  aria-hidden="true"
                />
                <a
                  href={portfolio.profile.phoneHref}
                  className="font-medium text-[#f4f7ff] transition-colors hover:text-[#32e5ff]"
                >
                  {portfolio.profile.phone}
                </a>
              </div>
            )}

            {/* Location row */}
            {portfolio.site.showLocation && portfolio.profile.location && (
              <div className="flex items-start justify-center gap-3 text-center sm:justify-start sm:text-left">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#ab4dff] drop-shadow-[0_0_8px_rgba(171,77,255,0.65)] sm:h-[22px] sm:w-[22px]"
                  aria-hidden="true"
                />
                <span className="font-medium text-[#f4f7ff]">
                  {portfolio.profile.location}
                </span>
              </div>
            )}
          </div>

          {/* Exact 3 liquid-fill pill buttons matching uploaded reference (NO Send Mail button!) */}
          <div className="relative z-10 mx-auto mt-8 flex w-full max-w-[680px] flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            {portfolio.profile.github && (
              <a
                href={portfolio.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dual-border btn-liquid inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] sm:text-[15px]"
              >
                <GitHubIcon className="h-[18px] w-[18px]" />
                <span>GitHub</span>
              </a>
            )}
            {portfolio.profile.linkedIn && (
              <a
                href={portfolio.profile.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dual-border btn-liquid inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] sm:text-[15px]"
              >
                <LinkedInIcon className="h-[18px] w-[18px]" />
                <span>LinkedIn</span>
              </a>
            )}
            {portfolio.profile.resumePath && (
              <a
                href={portfolio.profile.resumePath}
                download
                className="btn-dual-border btn-liquid inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] sm:text-[15px]"
              >
                <Download className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            )}
          </div>
          </div>
        </motion.div>
      </LayoutContainer>
    </section>
  );
}
