import Link from "next/link";
import { Mail, Settings2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { AhvLogo } from "@/components/ui/AhvLogo";
import { LayoutContainer } from "@/components/ui/LayoutContainer";
import { portfolio } from "@/lib/portfolio";

export function Footer() {
  const year = new Date().getFullYear();
  const isDev = process.env.NODE_ENV === "development";

  return (
    <footer className="relative z-10 border-t border-[var(--glass-rim)] py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <LayoutContainer>
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <AhvLogo className="h-6 w-auto" />
            <p className="font-tech text-xs text-[var(--subtle)]">
              © {year} {portfolio.profile.name}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[var(--muted)] sm:justify-end">
            <a
              href={`mailto:${portfolio.profile.email}`}
              className="inline-flex min-h-[38px] items-center gap-1.5 transition-colors hover:text-[var(--text)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
            {portfolio.profile.linkedIn && (
              <a
                href={portfolio.profile.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            )}
            {portfolio.profile.github && (
              <a
                href={portfolio.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            )}
            {isDev && (
              <Link
                href="/owner/photo"
                className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[var(--glass-rim)] px-2.5 py-1 text-xs text-[var(--muted)] hover:border-[var(--violet)] hover:text-[var(--text)]"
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
