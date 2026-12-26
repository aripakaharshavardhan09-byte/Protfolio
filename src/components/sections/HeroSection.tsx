"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { GlassButton } from "@/components/ui/GlassButton";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

export function HeroSection() {
  const { motionEnabled } = usePreferences();
  const portraitParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = portraitParallaxRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      el.style.transform = `translate3d(${nx * -14}px, ${ny * -10}px, 0)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [motionEnabled]);

  const cutoutSrc = portfolio.profile.photo.cutoutSrc ?? portfolio.profile.photo.src;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-88px)] items-center overflow-x-clip py-12 sm:py-16 lg:py-8"
    >
      <LayoutContainer>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left column — Masked typography reveal (exact 2-line arrangement on desktop) */}
          <div className="z-10 flex flex-col gap-6 lg:col-span-7">
            <h1 id="hero-heading" className="font-name text-[clamp(2.5rem,5.2vw,4.75rem)] font-bold text-[var(--text)]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={motionEnabled ? { y: "105%", opacity: 0 } : false}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  Aripaka
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="gradient-accent-text block sm:whitespace-nowrap"
                  initial={motionEnabled ? { y: "105%", opacity: 0 } : false}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  Harsha Vardhan
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={motionEnabled ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-heading text-lg font-medium text-[var(--metallic-light)] sm:text-xl"
            >
              {portfolio.profile.headline}
            </motion.p>

            <motion.p
              initial={motionEnabled ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-[17px]"
            >
              Building intelligent AI retrieval systems, full-stack web platforms,
              and real-time interactive 3D experiences.
            </motion.p>

            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-tech text-[var(--muted)]"
            >
              <span className="inline-flex items-center gap-2 text-[var(--cyan)]">
                <span className="h-2 w-2 rounded-full bg-[var(--cyan)] shadow-[0_0_8px_#22d3ee]" />
                Open for AI/ML &amp; Full-Stack Internships
              </span>
              {portfolio.site.showLocation && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--violet)]" aria-hidden="true" />
                  {portfolio.profile.location}
                </span>
              )}
            </motion.div>

            <motion.div
              initial={motionEnabled ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <GlassButton href="#projects" variant="primary" className="px-6 py-3">
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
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
              transition={{ duration: 0.4, delay: 0.48 }}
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
              <AnimatedLink href="/recruiter">
                <span>Recruiter Summary</span>
              </AnimatedLink>
            </motion.div>
          </div>

          {/* Right column — Frameless Floating Transparent Cutout Portrait */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, scale: 0.94, y: 24 } : false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-[420px] items-end justify-center sm:min-h-[520px] lg:col-span-5 lg:min-h-[600px]"
          >
            {/* Soft ambient violet/blue/cyan aura behind silhouette (NO box/frame!) */}
            <div
              aria-hidden="true"
              className="animate-aura-pulse pointer-events-none absolute left-1/2 top-[44%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px] sm:h-[460px] sm:w-[460px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(139,92,246,0.42) 0%, rgba(59,130,246,0.24) 42%, rgba(34,211,238,0.16) 72%, transparent 100%)",
              }}
            />

            {/* Parallax + floating wrapper */}
            <div
              ref={portraitParallaxRef}
              className="relative z-10 flex w-full max-w-[430px] justify-center transition-transform duration-300 ease-out sm:max-w-[470px] lg:max-w-[500px]"
            >
              <div className="animate-portrait-float relative aspect-[833/1200] w-full">
                {cutoutSrc && (
                  <Image
                    src={cutoutSrc}
                    alt={portfolio.profile.photo.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 460px, 500px"
                    className="object-contain object-bottom drop-shadow-[0_0_24px_rgba(139,92,246,0.34)] drop-shadow-[0_0_52px_rgba(34,211,238,0.16)]"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(to bottom, #000 0%, #000 82%, transparent 100%)",
                      maskImage:
                        "linear-gradient(to bottom, #000 0%, #000 82%, transparent 100%)",
                    }}
                  />
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </LayoutContainer>
    </section>
  );
}
