import Link from "next/link";
import { Search } from "lucide-react";
import { HijriDate } from "@/components/ui/HijriDate";
import { AboutButton } from "@/components/layout/AboutButton";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function TopBar() {
  return (
    <header className="topbar">
      <Link
        href="/"
        className="topbar__brand"
        lang="ar"
        dir="rtl"
        aria-label="Tilawa — home"
      >
        تِلَاوَة
      </Link>
      <div className="topbar__actions">
        <HijriDate />
        <button aria-label="Search">
          <Search size={20} />
        </button>
        <ThemeToggle />
        <AboutButton />
      </div>
    </header>
  );
}
