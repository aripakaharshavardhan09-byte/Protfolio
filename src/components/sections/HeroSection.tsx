"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { GlassButton } from "@/components/ui/GlassButton";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { Portrait } from "@/components/ui/Portrait";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

const LiquidRibbonScene = dynamic(
  () =>
    import("@/components/scenes/LiquidRibbonScene").then(
      (m) => m.LiquidRibbonScene,
    ),
  { ssr: false },
);

export function HeroSection() {
  const { motionEnabled } = usePreferences();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative py-16 sm:py-20 lg:py-24"
    >
      <LayoutContainer>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 55% — editorial intro */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.h1
              id="hero-heading"
              initial={motionEnabled ? { opacity: 0, y: 18 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="display-hero font-display text-[var(--text)]"
            >
              {portfolio.profile.name}
            </motion.h1>

            <motion.p
              initial={motionEnabled ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-lg font-medium text-[var(--violet)] sm:text-xl lg:text-2xl"
            >
              {portfolio.profile.headline}
            </motion.p>

            <motion.p
              initial={motionEnabled ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-[17px]"
            >
              {portfolio.profile.summary}
            </motion.p>

            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-2 text-sm text-[var(--subtle)]"
            >
              <p className="inline-flex items-center gap-2 text-[var(--teal)]">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--teal)]"
                  aria-hidden="true"
                />
                <span>{portfolio.profile.availability}</span>
              </p>
              {portfolio.site.showLocation && (
                <p className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{portfolio.profile.location}</span>
                </p>
              )}
            </motion.div>

            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <GlassButton href="#projects" variant="primary" className="px-6 py-3">
                <span>View Projects</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </GlassButton>
              <GlassButton
                href={portfolio.profile.resumePath}
                download
                variant="secondary"
                className="px-6 py-3"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </GlassButton>
            </motion.div>

            <motion.div
              initial={motionEnabled ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.32 }}
              className="flex flex-wrap items-center gap-6 pt-2"
            >
              <AnimatedLink href={portfolio.profile.github} external>
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </AnimatedLink>
              <AnimatedLink href={portfolio.profile.linkedIn} external>
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </AnimatedLink>
            </motion.div>
          </div>

          {/* Right 45% — portrait in glass frame with floating 3D liquid-glass ribbon behind */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, scale: 0.96, y: 14 } : false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:col-span-5"
          >
            <div className="relative flex h-[400px] w-full max-w-[440px] items-center justify-center sm:h-[460px] lg:h-[520px]">
              {/* Soft liquid-glass sculptural ribbon layer behind portrait */}
              <div
                className="liquid-glass absolute inset-0 rounded-[30px]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, rgba(165,151,248,0.16), transparent 55%), radial-gradient(circle at 82% 80%, rgba(86,215,190,0.14), transparent 55%)",
                }}
              >
                <LiquidRibbonScene />
              </div>

              {/* Real portrait cleanly centered, unobstructed */}
              <div className="relative z-10 h-[82%] w-[72%] overflow-hidden rounded-[24px] p-1.5 shadow-2xl liquid-glass-strong">
                <Portrait
                  priority
                  sizes="(max-width: 768px) 260px, 340px"
                  className="h-full w-full rounded-[19px] border-0"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </LayoutContainer>
    </section>
  );
}
