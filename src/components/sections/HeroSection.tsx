"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { DeveloperCharacter } from "@/components/ui/DeveloperCharacter";
import { GlassButton } from "@/components/ui/GlassButton";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

function ExtrudedWord({ word }: { word: string }) {
  return (
    <span className="relative block whitespace-nowrap leading-[0.92]">
      {/* Dark violet-indigo 3D extrusion layer behind front metallic face */}
      <span aria-hidden="true" className="hero-3d-extrude pointer-events-none block select-none">
        {word}
      </span>
      {/* Bright metallic white-cyan-violet front surface */}
      <span className="hero-3d-face absolute inset-0 block">{word}</span>
    </span>
  );
}

export function HeroSection() {
  const { motionEnabled } = usePreferences();
  const nameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleNameMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || e.pointerType !== "mouse" || !nameRef.current) return;
    const rect = nameRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    setTilt({
      ry: Math.max(-7.5, Math.min(7.5, nx * 7.5)),
      rx: Math.max(-4.5, Math.min(4.5, -ny * 4.5)),
    });
  };

  const handleNameLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100dvh-80px)] scroll-mt-24 items-center overflow-x-clip py-8 sm:py-12 lg:py-6"
    >
      <LayoutContainer className="max-w-[1460px] lg:pl-20 xl:pl-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column (~54%): Exact Reference 01 layout */}
          <div className="z-10 flex flex-col gap-4 sm:gap-5 lg:col-span-7">
            {/* Cursor-responsive 3D Name Block (straight at rest, returns smoothly) */}
            <div
              ref={nameRef}
              onPointerMove={handleNameMove}
              onPointerLeave={handleNameLeave}
              style={{ perspective: "1000px" }}
              className="w-fit"
            >
              <motion.h1
                id="hero-heading"
                animate={{
                  rotateX: motionEnabled ? tilt.rx : 0,
                  rotateY: motionEnabled ? tilt.ry : 0,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
                className="font-name cursor-default uppercase"
              >
                {/* ARIPAKA — smaller, compact, bright metallic white */}
                <span className="mb-1.5 block text-[clamp(1.25rem,2.1vw,2.1rem)] font-bold tracking-[0.06em] text-[var(--metallic)]">
                  ARIPAKA
                </span>
                {/* HARSHA / VARDHAN — two massive metallic 3D extruded lines */}
                <span className="block text-[clamp(3.15rem,7.8vw,6.95rem)] font-extrabold tracking-[-0.025em]">
                  <ExtrudedWord word="HARSHA" />
                  <ExtrudedWord word="VARDHAN" />
                </span>
              </motion.h1>
            </div>

            {/* Designation */}
            <p className="font-heading text-lg font-medium text-[var(--text)] sm:text-[22px] lg:text-[25px]">
              {portfolio.profile.headline}
            </p>

            {/* Exact approved homepage description */}
            <p className="max-w-xl text-sm leading-relaxed text-[var(--secondary)] sm:text-[17px]">
              Building intelligent applications, 3D digital twins and real-time systems.
            </p>

            {/* Location */}
            {portfolio.site.showLocation && portfolio.profile.location && (
              <p className="inline-flex w-fit items-center gap-2 pt-0.5 text-sm text-[var(--secondary)]">
                <MapPin className="h-4 w-4 shrink-0 text-[#a855f7]" aria-hidden="true" />
                <span>{portfolio.profile.location}</span>
              </p>
            )}

            {/* Exact two approved Hero buttons */}
            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <GlassButton
                href="#projects"
                variant="primary"
                className="w-full justify-center px-7 py-3.5 text-sm sm:w-auto sm:text-[15px]"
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
                  className="btn-dual-border group inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-[var(--text)] transition-transform duration-200 hover:scale-[1.03] sm:w-auto sm:text-[15px]"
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

          {/* Right column (~46%): Approved half-body waving developer character + orbital rings */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <DeveloperCharacter />
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
