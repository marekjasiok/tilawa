import type { Metadata } from "next";
import { Newsreader, Roboto, Amiri, Amiri_Quran } from "next/font/google";
import "@/styles/globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { BottomNav } from "@/components/layout/BottomNav";

// Content voice: Newsreader (literary serif, optical sizing) — prose,
// translations, and display headings.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-prose",
  display: "swap",
});

// UI voice: Roboto (as dkw) — nav, labels, badges, stats, links, small copy.
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ui",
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
      className={`${newsreader.variable} ${roboto.variable} ${amiri.variable} ${amiriQuran.variable}`}
    >
      <body>
        {/* Set data-theme before paint (no flash). Reads the stored choice;
            resolves "system" (or absent) against the OS. Mirrors useTheme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var c=localStorage.getItem('tlw-theme');var d=c==='dark'||((c==='system'||!c)&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-theme',d?'dark':'light');}catch(e){}})();`,
          }}
        />
        <div className="app-frame">
          <TopBar />
          <main className="app-scroll">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
