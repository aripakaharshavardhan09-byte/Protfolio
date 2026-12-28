"use client";

import { useState } from "react";
import { Brain, Cpu, Layers } from "lucide-react";
import { motion } from "motion/react";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

// VERBATIM content lock — exact existing titles and descriptions unchanged.
const FOCUS_AREAS = [
  {
    id: "ai-ml",
    index: "01",
    icon: Brain,
    title: "AI & Machine Learning",
    text: "Applied exploration in LLMs, Retrieval-Augmented Generation (RAG), OCR pipelines, embeddings, and semantic search.",
    accent: "#ab4dff",
    glow: "rgba(171, 77, 255, 0.22)",
  },
  {
    id: "full-stack",
    index: "02",
    icon: Layers,
    title: "Full-Stack Engineering",
    text: "End-to-end web development using React, Next.js, TypeScript, Node.js, Express.js, FastAPI, MongoDB, and PostgreSQL.",
    accent: "#32e5ff",
    glow: "rgba(50, 229, 255, 0.2)",
  },
  {
    id: "interactive-3d",
    index: "03",
    icon: Cpu,
    title: "Interactive 3D Systems",
    text: "Real-time browser visualization and multiplayer game experiences crafted with Three.js, React Three Fiber, and Socket.IO.",
    accent: "#168bff",
    glow: "rgba(22, 139, 255, 0.22)",
  },
];

export function AboutSection() {
  const { motionEnabled } = usePreferences();
  const [activeId, setActiveId] = useState<string>(FOCUS_AREAS[0].id);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      <SectionBackdrop variant="about" />
      <LayoutContainer className="max-w-[1440px] lg:pl-20 xl:pl-24">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Asymmetric open editorial narrative (no rounded card boxes) */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 22 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-7 lg:col-span-6 lg:sticky lg:top-28"
          >
            <div className="space-y-5">
              <h2
                id="about-heading"
                className="font-heading text-[clamp(3rem,5.4vw,4.65rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text)]"
              >
                About
              </h2>
              <span
                aria-hidden="true"
                className="block h-[3px] w-20 rounded-full bg-gradient-to-r from-[#32e5ff] via-[#168bff] to-[#ab4dff]"
              />
            </div>

            <p className="max-w-[58ch] text-[18px] leading-[1.78] text-[var(--secondary)] sm:text-[20px]">
              {portfolio.profile.summary}
            </p>

            <div className="inline-flex items-center gap-2 font-tech text-xs tracking-wide text-[var(--muted)] sm:text-sm">
              <span className="text-[var(--cyan)]">&gt;</span>
              <span>focus: AI/ML · Full-Stack · 3D Web</span>
              <span
                aria-hidden="true"
                className="animate-cursor-blink ml-0.5 inline-block h-4 w-[2px] bg-[var(--cyan)]"
              />
            </div>

            {/* Restrained neural accent line illustration */}
            <svg
              viewBox="0 0 380 86"
              fill="none"
              className="pt-2 h-16 w-full max-w-[360px] opacity-80"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="aboutNeuralV6" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#32e5ff" stopOpacity="0.85" />
                  <stop offset="52%" stopColor="#168bff" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ab4dff" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <g stroke="url(#aboutNeuralV6)" strokeWidth="1.15" opacity="0.58">
                <line x1="16" y1="44" x2="112" y2="16" />
                <line x1="16" y1="44" x2="112" y2="68" />
                <line x1="112" y1="16" x2="226" y2="42" />
                <line x1="112" y1="68" x2="226" y2="42" />
                <line x1="226" y1="42" x2="348" y2="20" />
                <line x1="226" y1="42" x2="348" y2="66" />
                <line x1="112" y1="16" x2="226" y2="16" />
                <line x1="226" y1="16" x2="348" y2="20" />
              </g>
              {[
                [16, 44, "#32e5ff"],
                [112, 16, "#168bff"],
                [112, 68, "#ab4dff"],
                [226, 42, "#32e5ff"],
                [226, 16, "#8655ff"],
                [348, 20, "#32e5ff"],
                [348, 66, "#ab4dff"],
              ].map(([cx, cy, fill]) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={Number(cx)}
                  cy={Number(cy)}
                  r="3.8"
                  fill={String(fill)}
                />
              ))}
            </svg>
          </motion.div>

          {/* Right column: Open hairline-separated expertise showcase (zero repetitive rounded cards) */}
          <div className="divide-y divide-[#c8d5ee]/14 border-b border-t border-[#c8d5ee]/14 lg:col-span-6">
            {FOCUS_AREAS.map((area, idx) => {
              const Icon = area.icon;
              const isActive = activeId === area.id;

              return (
                <motion.article
                  key={area.id}
                  initial={motionEnabled ? { opacity: 0, x: 20 } : false}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onMouseEnter={() => setActiveId(area.id)}
                  onFocus={() => setActiveId(area.id)}
                  onClick={() => setActiveId(area.id)}
                  tabIndex={0}
                  className="group relative cursor-default overflow-hidden py-8 pl-6 pr-3 outline-none transition-colors sm:py-10 sm:pl-9 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--cyan)]"
                >
                  {/* Animated left accent rule */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: area.accent }}
                    className={`absolute bottom-7 left-0 top-7 w-[3px] origin-top rounded-full transition-all duration-300 ${
                      isActive ? "scale-y-100 opacity-100" : "scale-y-[0.35] opacity-35"
                    }`}
                  />

                  {/* Subtle category-specific ambient light on hover/focus */}
                  <span
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(ellipse 65% 95% at 12% 50%, ${area.glow}, transparent 72%)`,
                    }}
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="relative z-10 flex items-start gap-5">
                    <div className="flex shrink-0 flex-col items-center gap-2 pt-0.5">
                      <Icon
                        className="h-7 w-7 transition-transform duration-300 group-hover:scale-110"
                        style={{ color: area.accent }}
                        aria-hidden="true"
                      />
                      <span className="font-tech text-[11px] font-medium tracking-[0.16em] text-[var(--subtle)]">
                        {area.index}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3">
                        <h3 className="font-heading text-xl font-bold text-[var(--text)] sm:text-2xl">
                          {area.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundColor: area.accent,
                            boxShadow: `0 0 12px ${area.accent}`,
                          }}
                          className={`h-1.5 w-1.5 rounded-full transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </div>

                      <p className="max-w-[52ch] text-[15px] leading-[1.7] text-[var(--muted)] sm:text-base">
                        {area.text}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
