import type { ReactNode } from "react";

interface LayoutContainerProps {
  children: ReactNode;
  className?: string;
}

export function LayoutContainer({
  children,
  className = "",
}: LayoutContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-16 ${className}`}
    >
      {children}
    </div>
  );
}
