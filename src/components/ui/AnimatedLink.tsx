import Link from "next/link";
import type { ReactNode } from "react";

interface AnimatedLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}

export function AnimatedLink({
  href,
  children,
  external = false,
  className = "",
}: AnimatedLinkProps) {
  const classes = `group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)] ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <span className="relative inline-flex items-center gap-1.5 after:absolute after:bottom-[-2px] after:left-0 after:h-[1px] after:w-0 after:bg-[var(--violet)] after:transition-[width] after:duration-200 group-hover:after:w-full">
          {children}
        </span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      <span className="relative inline-flex items-center gap-1.5 after:absolute after:bottom-[-2px] after:left-0 after:h-[1px] after:w-0 after:bg-[var(--violet)] after:transition-[width] after:duration-200 group-hover:after:w-full">
        {children}
      </span>
    </Link>
  );
}
