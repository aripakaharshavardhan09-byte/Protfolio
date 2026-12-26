"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { motion } from "motion/react";
import { PortraitAvatar } from "@/components/layout/PortraitAvatar";
import { SceneFallback } from "@/components/scenes/SceneFallback";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

const NeuralCore = dynamic(
  () => import("@/components/scenes/NeuralCore").then((m) => m.NeuralCore),
  {
    ssr: false,
    loading: () => (
      <SceneFallback label="Loading interactive neural core" variant="neural" />
    ),
  },
);

export function HeroSection() {
  const { prefersReducedMotion } = usePreferences();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="surface-grid relative overflow-hidden border-b border-[var(--border)]"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#3b82f6]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-[#6ee7f9]/8 blur-[100px]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left editorial column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col gap-6 lg:col-span-7"
        >
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-medium tracking-wide text-[var(--accent-cyan)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true" />
            <span>HARSHA — Beyond the Code</span>
          </div>

          <div className="space-y-3">
            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl"
            >
              {portfolio.profile.name}
            </h1>
            <p className="font-display text-lg font-medium text-[var(--accent-cyan)] sm:text-xl">
              {portfolio.profile.headline}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {portfolio.profile.summary}
          </p>

          {portfolio.site.showLocation && (
            <p className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span>{portfolio.profile.location}</span>
            </p>
          )}

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={portfolio.profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent-cyan)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
            <a
              href={portfolio.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <a
              href={portfolio.profile.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <Link
              href="/recruiter"
              className="text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text)]"
            >
              Recruiter View
            </Link>
          </div>
        </motion.div>

        {/* Right visual column: 3D Neural Core + framed portrait badge */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
          className="relative lg:col-span-5"
        >
          <div className="relative h-[340px] w-full sm:h-[400px] lg:h-[460px]">
            <NeuralCore />

            {/* Portrait inset card anchored neatly without obstructing text */}
            <div className="editorial-card absolute bottom-10 left-4 flex items-center gap-3 rounded-2xl p-2 pr-4 sm:bottom-12 sm:left-5">
              <PortraitAvatar
                priority
                sizes="72px"
                className="h-14 w-14 shrink-0 rounded-xl sm:h-16 sm:w-16"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-[var(--text)]">
                  {portfolio.profile.displayName}
                </p>
                <p className="truncate text-[11px] text-[var(--text-muted)]">
                  B.Tech AI &amp; ML · 2024–2028
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
