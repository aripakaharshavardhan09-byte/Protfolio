"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  Code2,
  Download,
  FileText,
  FolderKanban,
  GraduationCap,
  Mail,
  User,
  X,
} from "lucide-react";
import { portfolio } from "@/lib/portfolio";

const GlobeBehindPortrait = dynamic(
  () =>
    import("@/components/scenes/GlobeBehindPortrait").then(
      (m) => m.GlobeBehindPortrait,
    ),
  { ssr: false },
);

const QUICK_FEATURES = [
  { label: "About", href: "/#about", icon: User },
  { label: "Skills", href: "/#skills", icon: Code2 },
  { label: "Experience", href: "/#experience", icon: Briefcase },
  { label: "Projects", href: "/#projects", icon: FolderKanban },
  { label: "Education", href: "/#education", icon: GraduationCap },
  { label: "Contact", href: "/#contact", icon: Mail },
  { label: "Recruiter View", href: "/recruiter", icon: FileText },
];

export function InteractivePortrait() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleToggle = () => setMenuOpen((prev) => !prev);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggle();
    }
  };

  const versionSuffix = portfolio.profile.photo.updatedAt
    ? `?v=${portfolio.profile.photo.updatedAt}`
    : "";
  const rawCutout = portfolio.profile.photo.cutoutSrc ?? portfolio.profile.photo.src;
  const cutoutSrc = rawCutout ? `${rawCutout}${versionSuffix}` : null;

  return (
    <div
      ref={wrapperRef}
      className="relative flex w-full max-w-[360px] flex-col items-center justify-end sm:max-w-[440px] lg:max-w-[490px]"
    >
      {/* Enlarged centered wireframe AI globe + hex/octa geometric cage directly behind portrait */}
      <GlobeBehindPortrait />

      {/* Soft static violet/cyan ambient aura centered behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] z-0 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[105px] sm:h-[460px] sm:w-[460px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(59,130,246,0.18) 44%, rgba(34,211,238,0.14) 72%, transparent 100%)",
        }}
      />

      {/* Completely stationary frameless cutout portrait (click/tap opens Feature Hub) */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={menuOpen}
        aria-controls="portrait-feature-hub"
        aria-label="Portrait of Aripaka Harsha Vardhan — click or tap to open portfolio quick navigator"
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className="relative z-10 aspect-[833/1200] w-full cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cyan)]"
      >
        {cutoutSrc && !failed ? (
          <Image
            src={cutoutSrc}
            alt={portfolio.profile.photo.alt}
            fill
            priority
            draggable={false}
            onError={() => setFailed(true)}
            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 440px, 490px"
            className="pointer-events-none object-contain object-bottom drop-shadow-[0_0_26px_rgba(139,92,246,0.3)] drop-shadow-[0_0_52px_rgba(34,211,238,0.14)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 82%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 82%, transparent 100%)",
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-name text-6xl font-bold tracking-[0.14em] text-[var(--violet)]">
              {portfolio.profile.photo.fallbackInitials}
            </span>
          </div>
        )}
      </div>

      {/* Advanced Quick-Navigate Feature Hub (appears on click/tap, stays clear of face!) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="portrait-feature-hub"
            role="menu"
            aria-label="Portfolio features quick navigation"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel absolute bottom-2 left-1/2 z-30 w-[min(92vw,360px)] -translate-x-1/2 rounded-3xl p-4 shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[var(--glass-rim)] pb-2.5">
              <span className="font-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--cyan)]">
                Quick Navigate
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close feature navigator"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--violet-soft)] hover:text-[var(--text)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {QUICK_FEATURES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.2 }}
                  >
                    <Link
                      href={item.href}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 rounded-xl border border-[var(--glass-rim)] bg-[var(--elevated)]/85 px-3 py-2 text-xs font-medium text-[var(--text)] transition-all hover:border-[var(--cyan)] hover:bg-[var(--violet-soft)]"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--violet)]" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: QUICK_FEATURES.length * 0.03, duration: 0.2 }}
              >
                <a
                  href={portfolio.profile.resumePath}
                  download
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-[image:var(--btn-primary-bg)] px-3 py-2 text-xs font-semibold text-[var(--btn-primary-text)] shadow-md shadow-[#8b5cf6]/25 transition-transform hover:scale-[1.02]"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">Resume PDF</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
