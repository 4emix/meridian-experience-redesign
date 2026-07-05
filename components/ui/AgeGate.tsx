"use client";

import { useEffect, useState } from "react";

interface AgeGateProps {
  minimumAge?: number;
  companyName?: string;
}

export function AgeGate({ minimumAge = 18, companyName = "MERIDIAN" }: AgeGateProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if user has already confirmed age in this session
    const ageConfirmed = sessionStorage.getItem("age-confirmed");
    if (!ageConfirmed) {
      setIsOpen(true);
    }
  }, []);

  const handleConfirm = () => {
    sessionStorage.setItem("age-confirmed", "true");
    setIsOpen(false);
  };

  if (!mounted || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative mx-4 max-w-md rounded-lg border border-line bg-ink p-8 shadow-2xl">
        <h2 className="font-display text-3xl font-medium tracking-tight text-white">
          Age Verification
        </h2>

        <p className="mt-6 font-sans leading-relaxed text-fog">
          {companyName} projects are designed for audiences {minimumAge} and older. This site contains
          professional architectural and construction imagery.
        </p>

        <p className="mt-4 font-sans text-sm leading-relaxed text-fog">
          By continuing, you confirm that you are at least {minimumAge} years old.
        </p>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => (window.location.href = "https://www.google.com")}
            className="flex-1 rounded border border-line bg-transparent px-4 py-3 font-sans text-sm font-medium text-fog transition-colors hover:border-glow hover:text-glow"
          >
            I'm Under {minimumAge}
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 rounded bg-glow px-4 py-3 font-sans text-sm font-medium text-ink transition-transform hover:scale-105"
          >
            I'm {minimumAge} or Older
          </button>
        </div>

        <p className="mt-6 text-center font-mono text-[9px] tracking-[0.2em] text-fog/50">
          This confirmation is stored only in your browser session.
        </p>
      </div>
    </div>
  );
}

// For reference, add to app/layout.tsx:
// import { AgeGate } from "@/components/ui/AgeGate";
// Then in RootLayout add: &lt;AgeGate /&gt; as a child of body
