"use client";

/**
 * MeridianMark — the signature section kicker.
 * A survey-style tick rule with a copper degree annotation (İzmir's real
 * coordinates, 38.42°N / 27.14°E, threaded through the section headers)
 * followed by the section tag in petrol mono.
 */
export default function MeridianMark({
  deg,
  tag,
  className = "",
}: {
  deg: string;
  tag: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-label={tag}>
      <span className="font-mono text-[10px] tracking-[0.28em] text-glow">{deg}</span>
      <svg
        width="72"
        height="12"
        viewBox="0 0 72 12"
        fill="none"
        aria-hidden="true"
        className="shrink-0 text-petrol/50"
      >
        <line x1="0" y1="6" x2="72" y2="6" stroke="currentColor" strokeWidth="1" />
        {[0, 12, 24, 36, 48, 60, 72].map((x, i) => (
          <line
            key={x}
            x1={x}
            y1={i % 3 === 0 ? 1.5 : 3.5}
            x2={x}
            y2={i % 3 === 0 ? 10.5 : 8.5}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>
      <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-fog">{tag}</span>
    </div>
  );
}
