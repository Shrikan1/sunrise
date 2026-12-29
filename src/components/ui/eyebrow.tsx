export function Eyebrow({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-display text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.06em] ${
        light ? "text-white/90" : "text-ink-heading"
      } ${className}`}
    >
      <span
        className={`inline-block h-2 w-2 shrink-0 rounded-full ${
          light ? "bg-accent-bright" : "bg-accent"
        }`}
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}
