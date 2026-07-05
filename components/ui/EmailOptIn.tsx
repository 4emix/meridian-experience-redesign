"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

interface EmailOptInProps {
  email: string;
  onSubscribeChange?: (subscribed: boolean) => void;
}

export function EmailOptIn({ email, onSubscribeChange }: EmailOptInProps) {
  const [subscribed, setSubscribed] = useState(false);

  const handleChange = (checked: boolean) => {
    setSubscribed(checked);
    onSubscribeChange?.(checked);
  };

  return (
    <Reveal>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="subscribe-updates"
          checked={subscribed}
          onChange={(e) => handleChange(e.target.checked)}
          className="mt-1 h-5 w-5 cursor-pointer rounded border border-line bg-transparent accent-glow transition-colors hover:border-glow"
          aria-label="Subscribe to property updates"
        />
        <label htmlFor="subscribe-updates" className="flex flex-col gap-1 cursor-pointer">
          <span className="font-sans text-sm text-mist">Yes, send me property updates</span>
          <span className="font-sans text-xs text-fog leading-relaxed">
            We'll only email you about new projects and updates from {email}. Unsubscribe anytime.
          </span>
        </label>
      </div>
    </Reveal>
  );
}
