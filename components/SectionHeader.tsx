interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  id,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-12">
      <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-accent uppercase">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
        />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
