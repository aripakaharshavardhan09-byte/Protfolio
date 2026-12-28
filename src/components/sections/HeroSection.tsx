"use client";

import { useState } from "react";
import { ArrowDownRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { GlassButton } from "@/components/ui/GlassButton";
import { InteractivePortrait } from "@/components/ui/InteractivePortrait";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

function MagneticNameLine({
  text,
  accent = false,
  enabled = true,
  baseDelay = 0,
}: {
  text: string;
  accent?: boolean;
  enabled?: boolean;
  baseDelay?: number;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <motion.span
      initial={enabled ? { y: "100%", opacity: 0 } : false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.68, delay: baseDelay, ease: [0.22, 1, 0.36, 1] }}
      onMouseLeave={() => setHoveredIdx(null)}
      className="flex flex-wrap sm:whitespace-nowrap"
    >
      {text.split("").map((char, idx) => {
        const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
        const lift = dist === 0 ? -10 : dist === 1 ? -5 : dist === 2 ? -2 : 0;
        const scale = dist === 0 ? 1.14 : dist === 1 ? 1.06 : 1;

        return (
          <motion.span
            key={`${char}-${idx}`}
            onMouseEnter={() => enabled && setHoveredIdx(idx)}
            animate={
              enabled
                ? {
                    y: lift,
                    scale,
                    filter:
                      dist === 0
                        ? "drop-shadow(0 0 18px rgba(34,211,238,0.85))"
                        : dist === 1
                          ? "drop-shadow(0 0 10px rgba(139,92,246,0.55))"
                          : "none",
                  }
                : undefined
            }
            transition={{ type: "spring", stiffness: 460, damping: 18 }}
            className={`inline-block cursor-default select-none ${
              accent ? "gradient-accent-text" : "text-[var(--text)]"
            }`}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        );
      })}
    </motion.span>
  );
}

export function HeroSection() {
  const { motionEnabled } = usePreferences();
  const fullNameUpper = portfolio.profile.name.toUpperCase();
  const nameParts = fullNameUpper.split(" ");
  const line1 = nameParts[0] ?? fullNameUpper;
  const line2 = nameParts.slice(1).join(" ");

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100dvh-80px)] scroll-mt-24 items-center overflow-x-clip py-8 sm:py-14 lg:py-8"
    >
      <SectionBackdrop variant="home" />
      <LayoutContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column — interactive cursor-reactive magnetic name */}
          <div className="z-10 flex flex-col gap-4 sm:gap-5 lg:col-span-7">
            <h1
              id="hero-heading"
              aria-label={fullNameUpper}
              className="font-name text-[clamp(2rem,4.9vw,4.55rem)] font-bold uppercase leading-[1.06] tracking-[-0.02em]"
            >
              <span className="block overflow-hidden pb-1">
                <MagneticNameLine text={line1} enabled={motionEnabled} baseDelay={0} />
              </span>
              {line2 && (
                <span className="block overflow-hidden pb-2">
                  <MagneticNameLine
                    text={line2}
                    accent
                    enabled={motionEnabled}
                    baseDelay={0.1}
                  />
                </span>
              )}
            </h1>

            {/* Designation */}
            <motion.p
              initial={motionEnabled ? { y: 14, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="font-heading text-base font-medium text-[var(--metallic-light)] sm:text-xl"
            >
              {portfolio.profile.headline}
            </motion.p>

            {/* Professional introduction */}
            <motion.p
              initial={motionEnabled ? { y: 14, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-[17px]"
            >
              {portfolio.profile.heroIntro ??
                "Skilled in Python, JavaScript, React.js, Node.js, LLMs, and RAG — building document intelligence, 3D digital twins, and real-time multiplayer systems."}
            </motion.p>

            {/* Location */}
            {portfolio.site.showLocation && portfolio.profile.location && (
              <motion.p
                initial={motionEnabled ? { y: 10, opacity: 0 } : false}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.34 }}
                className="inline-flex w-fit items-center gap-2 pt-1 text-xs text-[var(--muted)] sm:text-sm"
              >
                <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute h-4 w-4 animate-ping rounded-full bg-[var(--violet)]/35"
                  />
                  <MapPin className="relative h-4 w-4 text-[var(--violet)]" aria-hidden="true" />
                </span>
                <span>{portfolio.profile.location}</span>
              </motion.p>
            )}

            {/* Primary action button */}
            <motion.div
              initial={motionEnabled ? { y: 12, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center"
            >
              {portfolio.projects.length > 0 && (
                <GlassButton
                  href="#projects"
                  variant="primary"
                  className="w-full justify-center px-6 py-3 sm:w-auto"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </GlassButton>
              )}
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={motionEnabled ? { y: 10, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.48 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1"
            >
              {portfolio.profile.github && (
                <AnimatedLink href={portfolio.profile.github} external>
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </AnimatedLink>
              )}
              {portfolio.profile.linkedIn && (
                <AnimatedLink href={portfolio.profile.linkedIn} external>
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </AnimatedLink>
              )}
              <AnimatedLink href="/recruiter">
                <span>Recruiter Summary</span>
              </AnimatedLink>
            </motion.div>
          </div>

          {/* Right column — Large rotating 3D AI Robot centered inside the wireframe globe */}
          <div className="relative flex min-h-[360px] items-center justify-center sm:min-h-[460px] lg:col-span-5 lg:min-h-[540px]">
            <InteractivePortrait />
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
