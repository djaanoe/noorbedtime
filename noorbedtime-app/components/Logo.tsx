interface Props {
  /** Text size and colour classes for the wordmark; the moon scales with them. */
  className?: string;
}

/** The brand mark: the same crescent and star as app/icon.svg, locked to the wordmark. */
export default function Logo({ className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-[0.42em] font-bold text-gold tracking-wide leading-none whitespace-nowrap ${className}`}
      style={{ fontFamily: "Outfit, sans-serif" }}
    >
      <svg viewBox="4.5 6.5 22.5 19" className="h-[1.3em] w-auto shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M13.48 7.015A9 9 0 1 0 22.48 19.015A7.5 7.5 0 0 1 13.48 7.015Z" />
        <circle cx="25" cy="9" r="1.8" />
      </svg>
      NoorBedtime
    </span>
  );
}
