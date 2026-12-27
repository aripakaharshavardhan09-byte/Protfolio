"use client";

import { Brain, Cpu, Layers } from "lucide-react";
import { motion } from "motion/react";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { portfolio } from "@/lib/portfolio";

const FOCUS_AREAS = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    text: "Applied exploration in LLMs, Retrieval-Augmented Generation (RAG), OCR pipelines, embeddings, and semantic search.",
    accent: "text-[var(--violet)] bg-[var(--violet-soft)]",
  },
  {
    icon: Layers,
    title: "Full-Stack Engineering",
    text: "End-to-end web development using React, Next.js, TypeScript, Node.js, Express.js, FastAPI, MongoDB, and PostgreSQL.",
    accent: "text-[var(--cyan)] bg-[var(--cyan-soft)]",
  },
  {
    icon: Cpu,
    title: "Interactive 3D Systems",
    text: "Real-time browser visualization and multiplayer game experiences crafted with Three.js, React Three Fiber, and Socket.IO.",
    accent: "text-[var(--blue)] bg-[#3b82f6]/15",
  },
];

export function AboutSection() {
  const { motionEnabled } = usePreferences();

  return (
    <section id="about" aria-labelledby="about-heading" className="relative scroll-mt-24 overflow-x-clip py-16 sm:py-20 lg:py-24">
      <SectionBackdrop variant="about" />
      <LayoutContainer>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-5"
          >
            <SectionHeading id="about-heading" title="About" />
            <p className="text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
              {portfolio.profile.summary}
            </p>
            <div className="font-tech text-xs text-[var(--subtle)]">
              <span className="text-[var(--cyan)]">&gt;</span> focus: AI/ML · Full-Stack · 3D Web
            </div>

            {/* Subtle animated neural accent SVG */}
            <svg
              viewBox="0 0 320 96"
              fill="none"
              className="mt-2 h-20 w-full max-w-[300px] opacity-75"
              aria-hidden="true"
            >
              <g stroke="url(#aboutLine)" strokeWidth="1.2" opacity="0.55">
                <line x1="24" y1="48" x2="110" y2="20" />
                <line x1="24" y1="48" x2="110" y2="76" />
                <line x1="110" y1="20" x2="210" y2="48" />
                <line x1="110" y1="76" x2="210" y2="48" />
                <line x1="210" y1="48" x2="296" y2="24" />
                <line x1="210" y1="48" x2="296" y2="72" />
                <line x1="110" y1="20" x2="210" y2="20" />
                <line x1="210" y1="20" x2="296" y2="24" />
              </g>
              <defs>
                <linearGradient id="aboutLine" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
              {[
                [24, 48, "#8b5cf6"],
                [110, 20, "#3b82f6"],
                [110, 76, "#22d3ee"],
                [210, 48, "#8b5cf6"],
                [210, 20, "#22d3ee"],
                [296, 24, "#3b82f6"],
                [296, 72, "#22d3ee"],
              ].map(([cx, cy, fill]) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={Number(cx)}
                  cy={Number(cy)}
                  r="4"
                  fill={String(fill)}
                />
              ))}
            </svg>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 lg:col-span-7">
            {FOCUS_AREAS.map((area, idx) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={motionEnabled ? { opacity: 0, y: 20 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <GlassSurface interactive className="p-6 sm:p-7">
                    <div className="flex items-start gap-4">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${area.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="space-y-1.5">
                        <h3 className="font-heading text-lg font-semibold text-[var(--text)]">
                          {area.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                          {area.text}
                        </p>
                      </div>
                    </div>
                  </GlassSurface>
                </motion.div>
              );
            })}
          </div>
        </div>
      </LayoutContainer>
    </section>
  );
}
