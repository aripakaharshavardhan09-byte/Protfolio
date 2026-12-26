import Link from "next/link";
import { Mail, Settings2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { portfolio } from "@/lib/portfolio";

export function Footer() {
  const year = new Date().getFullYear();
  const isDev = process.env.NODE_ENV === "development";

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-2.5">
            <p className="font-display text-base font-semibold tracking-[0.12em] text-[var(--text)]">
              HARSHA — Beyond the Code
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              {portfolio.profile.name} · {portfolio.profile.headline}
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              Link verification note ({portfolio.verification.date}):{" "}
              {portfolio.verification.scope}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Navigate
              </span>
              <Link href="/#about" className="text-[var(--text-secondary)] hover:text-[var(--text)]">
                About
              </Link>
              <Link href="/#projects" className="text-[var(--text-secondary)] hover:text-[var(--text)]">
                Projects
              </Link>
              <Link href="/recruiter" className="text-[var(--text-secondary)] hover:text-[var(--text)]">
                Recruiter Resume
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Connect
              </span>
              <a
                href={`mailto:${portfolio.profile.email}`}
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
              <a
                href={portfolio.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={portfolio.profile.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {year} {portfolio.profile.name}. Built with Next.js, Three.js &amp; Tailwind CSS.</p>
          {isDev && (
            <Link
              href="/owner/photo"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text)]"
            >
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              Local Photo Editor (dev only)
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
