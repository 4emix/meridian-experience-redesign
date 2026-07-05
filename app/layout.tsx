/*
  © 2026 Emir Kara — All rights reserved.
  Author: Emir Kara | github.com/4emix | emirkara456@gmail.com
*/
import type { Metadata, Viewport } from "next";
import { Newsreader, Figtree, IBM_Plex_Mono } from "next/font/google";
import { AgeGate } from "@/components/ui/AgeGate";
import "./globals.css";

// MERIDIAN type system — duplexed serif for display, warm grotesque for text,
// mono for the °N/°E survey annotations. latin-ext covers Turkish glyphs.
const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
  // Next 14.2.5 has no fallback-metric data for Newsreader; skip the auto
  // size-adjusted fallback to silence the dev error.
  adjustFontFallback: false,
});

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// NOTE: Set NEXT_PUBLIC_SITE_URL environment variable to the actual Meridian domain.
// Fallback to Vercel preview URL for development only.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://meridian-experience.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MERIDIAN — From Flat Line to Form",
  description:
    "Meridian Yapı — architecture, engineering and construction on the Aegean coast since 2006. Scroll the plan from 2D drawing into a 3D isometric model.",
  icons: { icon: "/hero-iso.png" },
  openGraph: {
    title: "MERIDIAN — From Flat Line to Form",
    description:
      "Architecture, engineering and construction on the Aegean coast. Scroll the plan from a 2D drawing into a 3D isometric model.",
    url: siteUrl,
    siteName: "MERIDIAN",
    images: [{ url: "/hero-iso.png", width: 1376, height: 768 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MERIDIAN — From Flat Line to Form",
    description:
      "Architecture, engineering and construction on the Aegean coast.",
    images: ["/hero-iso.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f2eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Set NEXT_PUBLIC_ENABLE_AGE_GATE=true to enable age verification modal
  const enableAgeGate = process.env.NEXT_PUBLIC_ENABLE_AGE_GATE === "true";

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${figtree.variable} ${plexMono.variable}`}
    >
      <body className="grain antialiased" suppressHydrationWarning>
        {enableAgeGate && <AgeGate companyName="MERIDIAN" minimumAge={18} />}
        {children}
      </body>
    </html>
  );
}
