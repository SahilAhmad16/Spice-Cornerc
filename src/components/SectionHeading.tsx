type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className = "",
}: Props) {
  return (
    <div
      className={`reveal ${align === "center" ? "text-center mx-auto" : "text-left"} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold ${
            light ? "text-accent-light" : "text-accent"
          }`}
        >
          <span className="h-px w-8 bg-current opacity-70" />
          {eyebrow}
          <span className="h-px w-8 bg-current opacity-70" />
        </span>
      )}
      <h2
        className={`font-display mt-4 text-3xl sm:text-4xl md:text-5xl leading-tight text-balance ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
