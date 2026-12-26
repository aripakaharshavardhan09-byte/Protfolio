interface SectionHeadingProps {
  id: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  id,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl space-y-3 ${className}`}>
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
      >
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
