import Link from "next/link";
import { Mail, Settings2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { portfolio } from "@/lib/portfolio";

export function Footer() {
  const year = new Date().getFullYear();
  const isDev = process.env.NODE_ENV === "development";

  return (
    <footer className="border-t border-[var(--glass-rim)] py-10">
      <LayoutContainer>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-[var(--text)]">
              {portfolio.profile.name}
            </p>
            <p className="text-xs text-[var(--subtle)]">
              © {year} {portfolio.profile.displayName}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--muted)]">
            <a
              href={`mailto:${portfolio.profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
            <a
              href={portfolio.profile.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={portfolio.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <Link
              href="/recruiter"
              className="transition-colors hover:text-[var(--text)]"
            >
              Resume
            </Link>
            {isDev && (
              <Link
                href="/owner/photo"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--glass-rim)] px-2.5 py-1 text-xs text-[var(--muted)] hover:border-[var(--violet)] hover:text-[var(--text)]"
              >
                <Settings2 className="h-3 w-3" aria-hidden="true" />
                <span>Photo</span>
              </Link>
            )}
          </div>
        </div>
      </LayoutContainer>
    </footer>
  );
}
