"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { AhvLogo } from "@/components/ui/AhvLogo";
import { NavEyes } from "@/components/ui/NavEyes";
import { portfolio } from "@/lib/portfolio";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [focusedInside, setFocusedInside] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [eyeTarget, setEyeTarget] = useState<{ x: number; y: number } | null>(null);
  const lastYRef = useRef(0);
  const tickingRef = useRef(false);

  const navLinks = useMemo(() => {
    const links = [{ id: "home", label: "Home", href: "/#home" }];
    if (portfolio.profile.summary) links.push({ id: "about", label: "About", href: "/#about" });
    if (portfolio.skills.length > 0) links.push({ id: "skills", label: "Skills", href: "/#skills" });
    if (portfolio.experience.length > 0 || portfolio.education.length > 0) {
      links.push({ id: "experience", label: "Experience", href: "/#experience" });
    }
    if (portfolio.projects.length > 0) links.push({ id: "projects", label: "Projects", href: "/#projects" });
    if (portfolio.education.length > 0) links.push({ id: "education", label: "Education", href: "/#education" });
    links.push({ id: "contact", label: "Contact", href: "/#contact" });
    return links;
  }, []);

  useEffect(() => {
    lastYRef.current = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastYRef.current;

      setScrolled(y > 24);

      if (y < 40) {
        // Always reveal near the very top
        setHidden(false);
        lastYRef.current = y;
      } else if (delta > 4) {
        // Immediately hide when scrolling down
        setHidden(true);
        lastYRef.current = y;
      } else if (delta < -4) {
        // Immediately unhide when scrolling up
        setHidden(false);
        lastYRef.current = y;
      }
      tickingRef.current = false;
    };

    const onScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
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
  }, [navLinks]);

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

  const isVisible = !hidden || menuOpen || focusedInside;

  return (
    <header
      onFocus={(e) => {
        if ((e.target as HTMLElement | null)?.matches?.(":focus-visible")) {
          setFocusedInside(true);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocusedInside(false);
        }
      }}
      className={`fixed inset-x-0 top-0 z-50 w-full px-3 pt-[max(0.75rem,env(safe-area-inset-top))] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-[120%] opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`mx-auto flex h-16 max-w-[1260px] items-center justify-between gap-3 rounded-2xl px-3.5 transition-all duration-300 sm:px-6 ${
          scrolled ? "glass-nav" : "border border-transparent bg-transparent"
        }`}
      >
        {/* Standardized AHV geometric monogram + interactive eyes widget */}
        <div className="flex items-center gap-3">
          <AhvLogo className="h-7 w-auto sm:h-8" onClick={() => setActiveId("home")} />
          <NavEyes targetX={eyeTarget?.x ?? null} targetY={eyeTarget?.y ?? null} />
        </div>

        {/* Desktop floating links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((item) => {
            const active = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                onMouseEnter={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setEyeTarget({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
                }}
                onMouseLeave={() => setEyeTarget(null)}
                className={`group relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-[var(--text)]" : "text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-3.5 right-3.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#32e5ff] to-[#ab4dff] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop liquid-fill resume CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {portfolio.profile.resumePath && (
            <a
              href={portfolio.profile.resumePath}
              download
              className="btn-liquid inline-flex h-10 items-center gap-2 rounded-full border border-[#32e5ff]/40 bg-[image:var(--btn-primary-bg)] px-5 text-xs font-semibold text-[var(--btn-primary-text)] shadow-lg shadow-[#8655ff]/30 transition-transform hover:scale-[1.03]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-rim)] bg-[var(--surface)] text-[var(--text)] [-webkit-tap-highlight-color:transparent]"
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
          className="fixed inset-0 top-[76px] z-50 flex h-[calc(100dvh-76px)] flex-col justify-between overflow-y-auto bg-[var(--bg)]/96 px-6 py-6 pb-[max(2rem,env(safe-area-inset-bottom))] backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile links" className="flex flex-col">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveId(item.id);
                  setMenuOpen(false);
                }}
                className="border-b border-[var(--glass-rim)] py-3.5 font-heading text-xl font-semibold text-[var(--text)] [-webkit-tap-highlight-color:transparent] hover:text-[var(--violet)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/recruiter"
              onClick={() => setMenuOpen(false)}
              className="border-b border-[var(--glass-rim)] py-3.5 font-heading text-xl font-semibold text-[var(--cyan)] [-webkit-tap-highlight-color:transparent]"
            >
              Recruiter View
            </Link>
          </nav>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {portfolio.profile.resumePath && (
              <a
                href={portfolio.profile.resumePath}
                download
                onClick={() => setMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[image:var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-primary-text)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            )}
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
