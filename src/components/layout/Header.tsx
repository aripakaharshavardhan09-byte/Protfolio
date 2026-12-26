"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { AhvLogo } from "@/components/ui/AhvLogo";
import { MotionSettings } from "@/components/ui/MotionSettings";
import { portfolio } from "@/lib/portfolio";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
      <div
        className={`mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "glass-nav"
            : "border border-transparent bg-transparent"
        }`}
      >
        {/* Standalone custom AHV geometric monogram */}
        <AhvLogo className="h-7 w-auto sm:h-8" onClick={() => setActiveId("home")} />

        {/* Desktop floating links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`group relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-[var(--text)]" : "text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-3.5 right-3.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop controls */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <MotionSettings />
          <a
            href={portfolio.profile.resumePath}
            download
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[image:var(--btn-primary-bg)] px-4 text-xs font-semibold text-[var(--btn-primary-text)] shadow-lg shadow-[#8b5cf6]/25 transition-transform hover:scale-[1.03]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <MotionSettings />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-rim)] bg-[var(--surface)] text-[var(--text)]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile full-height menu drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 top-[76px] z-50 flex flex-col justify-between bg-[var(--bg)]/96 px-6 py-6 pb-[max(2rem,env(safe-area-inset-bottom))] backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile links" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveId(item.id);
                  setMenuOpen(false);
                }}
                className="border-b border-[var(--glass-rim)] py-4 font-heading text-xl font-semibold text-[var(--text)] hover:text-[var(--violet)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/recruiter"
              onClick={() => setMenuOpen(false)}
              className="border-b border-[var(--glass-rim)] py-4 font-heading text-xl font-semibold text-[var(--cyan)]"
            >
              Recruiter View
            </Link>
          </nav>

          <div className="mt-6 flex gap-3">
            <a
              href={portfolio.profile.resumePath}
              download
              onClick={() => setMenuOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[image:var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-primary-text)]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-full border border-[var(--glass-rim-strong)] px-5 py-3 text-sm font-medium text-[var(--text)]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
