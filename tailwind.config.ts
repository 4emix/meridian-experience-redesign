import type { Config } from "tailwindcss";
import path from "path";

// Resolve content globs relative to this config file (portable across the local
// preview launcher's cwd and the Vercel build's project-root cwd).
const here = (p: string) => path.join(__dirname, p).replace(/\\/g, "/");

const config: Config = {
  content: [
    here("app/**/*.{ts,tsx}"),
    here("components/**/*.{ts,tsx}"),
    here("lib/**/*.{ts,tsx}"),
  ],
  theme: {
    extend: {
      colors: {
        // MERIDIAN identity — porcelain field, midnight-petrol ink, copper accent.
        // Token names kept from the original build so every section re-themes at once.
        ink: "#f4f2eb", // page background — porcelain / ivory
        graphite: "#fdfcf8", // card / panel surface
        smoke: "#ebe8de", // secondary surface
        line: "#d5d3c6", // hairline borders
        fog: "#54666a", // muted text — petrol grey
        mist: "#13282c", // primary text — deep petrol ink
        paper: "#0b2226", // rare dark contrast block
        blueprint: "#b87333", // accent — copper
        glow: "#a3641f", // accent — copper, darkened for AA text on porcelain
        copper: "#b87333", // accent — copper, graphic uses
        amber: "#0e3a3f", // secondary — midnight teal
        petrol: "#0e3a3f", // midnight-teal ink
        // Emphasis text used `text-white` on the old dark theme; remap white
        // to midnight petrol so highlighted headings stay legible on porcelain.
        white: "#0e3a3f",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        widest: "0.35em",
        mega: "0.5em",
      },
    },
  },
  plugins: [],
};

export default config;
