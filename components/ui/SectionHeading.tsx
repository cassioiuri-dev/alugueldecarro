interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const subtleColor = tone === "light" ? "text-muted" : "text-ink-3/70";
  const titleColor = tone === "light" ? "text-cream" : "text-ink";

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      }`}
    >
      {eyebrow ? (
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`font-serif text-3xl leading-tight text-balance sm:text-4xl lg:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`max-w-2xl text-base leading-relaxed sm:text-lg ${subtleColor}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
