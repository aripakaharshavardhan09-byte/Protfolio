"use client";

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
          {/* Left column — staggered kinetic entrance */}
          <div className="z-10 flex flex-col gap-4 sm:gap-5 lg:col-span-7">
            {/* 1. Capital block name in Space Grotesk Bold */}
            <h1
              id="hero-heading"
              className="font-name text-[clamp(2rem,4.9vw,4.55rem)] font-bold uppercase tracking-[-0.025em] leading-[1.03] text-[var(--text)]"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={motionEnabled ? { y: "100%", opacity: 0 } : false}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line1}
                </motion.span>
              </span>
              {line2 && (
                <span className="block overflow-hidden">
                  <motion.span
                    className="gradient-accent-text block sm:whitespace-nowrap"
                    initial={motionEnabled ? { y: "100%", opacity: 0 } : false}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line2}
                  </motion.span>
                </span>
              )}
            </h1>

            {/* 2. Designation */}
            <motion.p
              initial={motionEnabled ? { y: 14, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="font-heading text-base font-medium text-[var(--metallic-light)] sm:text-xl"
            >
              {portfolio.profile.headline}
            </motion.p>

            {/* 3. Professional introduction */}
            <motion.p
              initial={motionEnabled ? { y: 14, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-[17px]"
            >
              {portfolio.profile.heroIntro ??
                "Skilled in Python, JavaScript, React.js, Node.js, LLMs, and RAG — building document intelligence, 3D digital twins, and real-time multiplayer systems."}
            </motion.p>

            {/* 4. Location */}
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

            {/* 5. Primary action button */}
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

            {/* 6. GitHub and LinkedIn links */}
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

          {/* Right column — Completely stationary frameless portrait */}
          <div className="relative flex min-h-[340px] items-end justify-center sm:min-h-[480px] lg:col-span-5 lg:min-h-[580px]">
            <InteractivePortrait />
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
