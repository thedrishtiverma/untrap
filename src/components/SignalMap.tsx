type SignalMapProps = {
  className?: string;
  compact?: boolean;
  label?: string;
};

/** A quiet, CSS-first map used as a visual anchor throughout the product. */
export function SignalMap({ className = "", compact = false, label = "Future signal map" }: SignalMapProps) {
  const points = compact
    ? [[18, 68], [37, 53], [56, 40], [78, 22]]
    : [[14, 72], [31, 64], [48, 48], [65, 35], [83, 18]];

  return (
    <div aria-label={label} className={`signal-map ${compact ? "signal-map-compact" : ""} ${className}`}>
      <span className="signal-map__coordinates">MAP // 28.61°N · 77.20°E</span>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="signal-map__route" d="M 14 72 C 25 68, 27 66, 31 64 S 42 52, 48 48 S 59 38, 65 35 S 77 23, 83 18" />
      </svg>
      {points.map(([left, top], index) => (
        <span
          key={`${left}-${top}`}
          className={`signal-map__point ${index === points.length - 1 ? "signal-map__point--destination" : ""}`}
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * 900}ms` }}
        />
      ))}
      <span className="signal-map__caption">{compact ? "next signal" : "your route is emerging"}</span>
    </div>
  );
}
