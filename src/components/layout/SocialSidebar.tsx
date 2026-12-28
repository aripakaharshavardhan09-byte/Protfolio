"use client";

import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { portfolio } from "@/lib/portfolio";

export function SocialSidebar() {
  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === "/#contact" && window.location.pathname === "/") {
      e.preventDefault();
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const items = [
    {
      label: "GitHub",
      href: portfolio.profile.github,
      external: true,
      icon: GitHubIcon,
    },
    {
      label: "LinkedIn",
      href: portfolio.profile.linkedIn,
      external: true,
      icon: LinkedInIcon,
    },
    {
      label: "Contact",
      href: "/#contact",
      external: false,
      icon: Mail,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <aside
      aria-label="Social links"
      className="no-print fixed bottom-10 left-6 z-40 hidden flex-col items-center gap-4 lg:flex xl:left-9"
    >
      {/* Thin vertical decorative line matching Reference 01 */}
      <span
        aria-hidden="true"
        className="mb-1 h-28 w-[1px] bg-gradient-to-b from-transparent via-[#dce5f5]/45 to-[#38dfff]/70"
      />

      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleEmailClick(e, item.href)}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#f8fafc] transition-all duration-200 hover:scale-110 hover:text-[#38dfff] hover:drop-shadow-[0_0_12px_rgba(56,223,255,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38dfff]"
          >
            <Icon className="h-[22px] w-[22px]" />
            <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-lg border border-[#38dfff]/35 bg-[#080b16]/95 px-2.5 py-1 font-tech text-[11px] font-medium text-[#f8fafc] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {item.label}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
