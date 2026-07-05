"use client";

import { useEffect, useRef } from "react";

/**
 * MeridianProgress — fixed right-edge survey rail (desktop only).
 * Page scroll reads as degrees of longitude traversed: 000.0° at the top of
 * the document, 360.0° at the bottom. Updated by direct DOM writes inside a
 * scroll-driven rAF, so it costs no React re-renders.
 */
export default function MeridianProgress() {
  const readoutRef = useRef<HTMLSpanElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      const deg = (p * 360).toFixed(1).padStart(5, "0");
      if (readoutRef.current) readoutRef.current.textContent = `${deg}°E`;
      if (markerRef.current) {
        markerRef.current.style.top = `${(p * 100).toFixed(2)}%`;
      }
      if (fillRef.current) {
        fillRef.current.style.height = `${(p * 100).toFixed(2)}%`;
      }
    };

    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
    >
      <span className="font-mono text-[9px] tracking-[0.3em] text-fog">N</span>
      <div className="relative h-44 w-px bg-line">
        {/* tick marks every 22.5° */}
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            className={`absolute right-0 h-px bg-fog/50 ${i % 2 === 0 ? "w-2.5" : "w-1.5"}`}
            style={{ top: `${(i / 8) * 100}%` }}
          />
        ))}
        {/* traversed fill */}
        <div ref={fillRef} className="absolute left-0 top-0 w-px bg-copper" style={{ height: "0%" }} />
        {/* marker */}
        <div
          ref={markerRef}
          className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-copper bg-ink"
          style={{ top: "0%" }}
        />
      </div>
      <span
        ref={readoutRef}
        className="font-mono text-[9px] tracking-[0.2em] text-glow [writing-mode:vertical-rl]"
      >
        000.0°E
      </span>
    </div>
  );
}
