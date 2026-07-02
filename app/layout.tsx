import type { Metadata } from "next";
import { EB_Garamond, Amiri, Amiri_Quran } from "next/font/google";
import "@/styles/globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { BottomNav } from "@/components/layout/BottomNav";

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// EB Garamond doubles as the display face; a dedicated display font can be
// swapped in here later without touching components (they read --font-display).
const garamondDisplay = EB_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

// Muṣḥaf-grade face tuned for dense Qur'anic tashkīl — used for the brand and,
// later, āyah text. Body Arabic stays on Amiri.
const amiriQuran = Amiri_Quran({
  subsets: ["arabic"],
  weight: "400",
  variable: "--font-quran",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s — Tilawa",
    default: "Tilawa — the art of Qur'anic recitation",
  },
  description:
    "A field guide to the art of Qur'anic recitation (tilāwah) — its structures, canonical readings, master reciters, and the science of tajwīd.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${garamond.variable} ${garamondDisplay.variable} ${amiri.variable} ${amiriQuran.variable}`}
    >
      <body>
        <div className="app-frame">
          <TopBar />
          <main className="app-scroll">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
