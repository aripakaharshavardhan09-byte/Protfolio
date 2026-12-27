"use client";

import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { GlassButton } from "@/components/ui/GlassButton";
import { InteractivePortrait } from "@/components/ui/InteractivePortrait";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { portfolio } from "@/lib/portfolio";

export function HeroSection() {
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
          {/* Left column — Exact requested content order */}
          <div className="z-10 flex flex-col gap-4 sm:gap-5 lg:col-span-7">
            {/* 1. Capital block name in Space Grotesk Bold */}
            <h1
              id="hero-heading"
              className="font-name text-[clamp(2rem,4.9vw,4.55rem)] font-bold uppercase tracking-[-0.025em] leading-[1.03] text-[var(--text)]"
            >
              <span className="block">{line1}</span>
              {line2 && (
                <span className="gradient-accent-text block sm:whitespace-nowrap">
                  {line2}
                </span>
              )}
            </h1>

            {/* 2. Designation */}
            <p className="font-heading text-base font-medium text-[var(--metallic-light)] sm:text-xl">
              {portfolio.profile.headline}
            </p>

            {/* 3. Professional introduction */}
            <p className="max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-[17px]">
              {portfolio.profile.heroIntro ??
                "Building intelligent AI retrieval systems, full-stack web platforms, and real-time interactive 3D experiences."}
            </p>

            {/* 4. Availability status FIRST, 5. Location directly BELOW */}
            <div className="flex flex-col gap-2 pt-1 text-sm">
              <p className="inline-flex w-fit items-center gap-2 font-tech text-xs font-medium text-[var(--cyan)] sm:text-[13px]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--cyan)] shadow-[0_0_8px_#22d3ee]"
                  aria-hidden="true"
                />
                <span>{portfolio.profile.availability}</span>
              </p>

              {portfolio.site.showLocation && portfolio.profile.location && (
                <p className="inline-flex w-fit items-center gap-2 text-xs text-[var(--muted)] sm:text-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--violet)]" aria-hidden="true" />
                  <span>{portfolio.profile.location}</span>
                </p>
              )}
            </div>

            {/* 6. Primary action buttons */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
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
              {portfolio.profile.resumePath && (
                <GlassButton
                  href={portfolio.profile.resumePath}
                  download
                  variant="secondary"
                  className="w-full justify-center px-6 py-3 sm:w-auto"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </GlassButton>
              )}
            </div>

            {/* 7. GitHub and LinkedIn links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1">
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
            </div>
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
