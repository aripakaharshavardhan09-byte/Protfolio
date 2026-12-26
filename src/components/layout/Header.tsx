"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FileText, Menu, Terminal, X } from "lucide-react";
import { ModeSwitch } from "@/components/layout/ModeSwitch";
import { usePreferences } from "@/components/layout/PreferencesProvider";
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
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setTerminalOpen } = usePreferences();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled || pathname !== "/"
          ? "border-b border-[var(--border)] bg-[var(--bg-glass)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text)]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] font-display text-xs font-bold tracking-wider text-[var(--accent-cyan)] transition-transform group-hover:scale-105">
            AHV
          </span>
          <span className="hidden font-display text-sm tracking-[0.12em] sm:inline">
            HARSHA
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop controls */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ModeSwitch />
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            aria-label="Open interactive terminal"
            title="Open interactive terminal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            href="/recruiter"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/recruiter"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)]"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 top-16 z-50 flex flex-col justify-between bg-[var(--bg)]/98 px-6 py-6 pb-[max(2rem,env(safe-area-inset-bottom))] backdrop-blur-lg lg:hidden"
        >
          <nav aria-label="Mobile links" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[var(--border)] py-3.5 font-display text-xl font-medium text-[var(--text)] transition-colors hover:text-[var(--accent-cyan)]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setTerminalOpen(true);
              }}
              className="flex items-center gap-2 border-b border-[var(--border)] py-3.5 text-left font-display text-xl font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <Terminal className="h-5 w-5" aria-hidden="true" />
              <span>Interactive Terminal</span>
            </button>
          </nav>

          <div className="mt-6 flex flex-col gap-4 border-t border-[var(--border)] pt-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
                Mode &amp; Theme
              </span>
              <ModeSwitch />
            </div>
            <div className="flex gap-3">
              <a
                href={portfolio.profile.resumePath}
                download
                onClick={() => setMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white"
              >
                Download PDF
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-lg border border-[var(--border-strong)] px-4 py-3 text-sm font-medium text-[var(--text)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
