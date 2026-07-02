import { BookOpen, Search } from "lucide-react";
import { HijriDate } from "@/components/ui/HijriDate";

export function TopBar() {
  return (
    <header className="topbar">
      <span className="topbar__brand" lang="ar" dir="rtl" aria-label="Tilawa">
        تِلَاوَة
      </span>
      <div className="topbar__actions">
        <HijriDate />
        <button aria-label="Search">
          <Search size={20} />
        </button>
        <button aria-label="Reference">
          <BookOpen size={20} />
        </button>
      </div>
    </header>
  );
}
