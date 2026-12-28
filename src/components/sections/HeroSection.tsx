"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { DeveloperCharacter } from "@/components/ui/DeveloperCharacter";
import { GlassButton } from "@/components/ui/GlassButton";
import { HeroSilkWaves } from "@/components/ui/HeroSilkWaves";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

function ExtrudedWord({ word }: { word: string }) {
  return (
    <span className="relative block whitespace-nowrap leading-[0.95]">
      {/* Dark navy-violet 3D extrusion layer behind metallic front face */}
      <span
        aria-hidden="true"
        className="hero-3d-extrude pointer-events-none block select-none"
      >
        {word}
      </span>
      {/* Bright liquid-flow platinum-cyan-violet front surface */}
      <span className="hero-liquid-face absolute inset-0 block">{word}</span>
      {/* Subtle cursor-tracked specular sheen overlay */}
      <span
        aria-hidden="true"
        className="hero-3d-sheen pointer-events-none absolute inset-0 block select-none"
      >
        {word}
      </span>
    </span>
  );
}

export function HeroSection() {
  const { motionEnabled } = usePreferences();
  const nameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handleNameMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || e.pointerType !== "mouse" || !nameRef.current) return;
    const rect = nameRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;
    setTilt({
      ry: Math.max(-6, Math.min(6, nx * 6)),
      rx: Math.max(-4, Math.min(4, -ny * 4)),
      mx: px * 100,
      my: py * 100,
    });
  };

  const handleNameLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const sheenStyle = {
    "--mx": `${tilt.mx}%`,
    "--my": `${tilt.my}%`,
  } as CSSProperties;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100dvh-82px)] scroll-mt-24 items-center overflow-x-clip py-6 sm:py-10 lg:py-4"
    >
      {/* Translucent silk waves exclusively on the Home section */}
      <HeroSilkWaves />
      <LayoutContainer className="relative z-10 max-w-[1620px] lg:pl-20 xl:pl-24">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-6 xl:gap-8">
          {/* Left column (55%): Wide metallic 3D name + balanced concise copy */}
          <div className="z-10 flex flex-col gap-4 sm:gap-5">
            {/* Cursor-responsive 3D Name Block (straight at rest, returns smoothly) */}
            <div
              ref={nameRef}
              onPointerMove={handleNameMove}
              onPointerLeave={handleNameLeave}
              style={{ perspective: "1100px", ...sheenStyle }}
              className="w-full"
            >
              <motion.h1
                id="hero-heading"
                animate={{
                  rotateX: motionEnabled ? tilt.rx : 0,
                  rotateY: motionEnabled ? tilt.ry : 0,
                }}
                transition={{ type: "spring", stiffness: 210, damping: 22 }}
                style={{ transformStyle: "preserve-3d", transformOrigin: "left center" }}
                className="font-name cursor-default uppercase"
              >
                {/* ARIPAKA — smaller, compact, tight tracking, bright metallic white */}
                <span className="font-aripaka mb-2 block text-[clamp(1.25rem,2.1vw,2.35rem)] font-bold tracking-[0.03em] text-[var(--metallic)]">
                  ARIPAKA
                </span>
                {/* HARSHA / VARDHAN — wide heavy geometric platinum-cyan-violet 3D lines */}
                <span className="flex flex-col gap-1 text-[clamp(2.15rem,5.55vw,5.45rem)] font-black tracking-[-0.03em] sm:text-[clamp(2.85rem,5.55vw,5.45rem)]">
                  <ExtrudedWord word="HARSHA" />
                  <ExtrudedWord word="VARDHAN" />
                </span>
              </motion.h1>
            </div>

            {/* Designation */}
            <p className="font-heading text-lg font-semibold text-[var(--text)] sm:text-[22px] xl:text-[25px]">
              {portfolio.profile.headline}
            </p>

            {/* Exact approved homepage description */}
            <p className="max-w-xl text-[15px] leading-relaxed text-[var(--secondary)] sm:text-[17px]">
              Building intelligent applications, 3D digital twins and real-time systems.
            </p>

            {/* Location */}
            {portfolio.site.showLocation && portfolio.profile.location && (
              <p className="inline-flex w-fit items-center gap-2 pt-0.5 text-sm font-medium text-[var(--secondary)] sm:text-[15px]">
                <MapPin className="h-4 w-4 shrink-0 text-[#ab4dff]" aria-hidden="true" />
                <span>{portfolio.profile.location}</span>
              </p>
            )}

            {/* Exact two approved Hero buttons */}
            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <GlassButton
                href="#projects"
                variant="primary"
                className="h-11 w-full justify-center px-7 text-sm sm:h-12 sm:w-auto sm:text-[15px]"
              >
                <span>Explore Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </GlassButton>

              {portfolio.profile.resumePath && (
                <a
                  href={portfolio.profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dual-border btn-liquid group inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full px-8 text-sm font-semibold text-[var(--text)] whitespace-nowrap sm:h-12 sm:w-auto sm:text-[15px]"
                >
                  <span>Resume</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          {/* Right column (45%): Enlarged half-body waving developer character + exact orbital rings */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <DeveloperCharacter />
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
