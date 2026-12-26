"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { MotionSettings } from "@/components/ui/MotionSettings";
import { portfolio } from "@/lib/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--glass-rim)] bg-[var(--nav-bg)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <LayoutContainer>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/#home"
            className="flex shrink-0 items-center gap-2.5 text-[var(--text)] transition-opacity hover:opacity-90"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--glass-rim-strong)] bg-[var(--violet-soft)] font-display text-xs font-bold tracking-wider text-[var(--violet)]">
              AHV
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight sm:inline">
              Harsha
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--violet-soft)] hover:text-[var(--text)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop right controls */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <MotionSettings />
            <Link
              href="/recruiter"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--glass-rim-strong)] bg-[var(--glass-bg)] px-4 text-xs font-semibold text-[var(--text)] backdrop-blur-md transition-colors hover:border-[var(--violet)] hover:bg-[var(--violet-soft)]"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--violet)]" aria-hidden="true" />
              <span>Resume</span>
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <MotionSettings />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-rim)] bg-[var(--glass-bg)] text-[var(--text)]"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </LayoutContainer>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 top-[72px] z-50 flex flex-col justify-between bg-[var(--bg)]/96 px-6 py-6 pb-[max(2rem,env(safe-area-inset-bottom))] backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile links" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[var(--glass-rim)] py-4 font-display text-xl font-semibold text-[var(--text)] transition-colors hover:text-[var(--violet)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/recruiter"
              onClick={() => setMenuOpen(false)}
              className="border-b border-[var(--glass-rim)] py-4 font-display text-xl font-semibold text-[var(--violet)]"
            >
              Resume
            </Link>
          </nav>

          <div className="mt-6 flex gap-3">
            <a
              href={portfolio.profile.resumePath}
              download
              onClick={() => setMenuOpen(false)}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-semibold text-[var(--btn-primary-text)]"
            >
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
