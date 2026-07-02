"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, BookOpenText, Mic, Tags } from "lucide-react";

const TABS = [
  { href: "/", label: "Today", icon: CalendarDays, match: (p: string) => p === "/" },
  { href: "/mushaf", label: "Muṣḥaf", icon: BookOpenText, match: (p: string) => p.startsWith("/mushaf") || p.startsWith("/surah") },
  { href: "/reciter", label: "Reciters", icon: Mic, match: (p: string) => p.startsWith("/reciter") },
  { href: "/theme", label: "Themes", icon: Tags, match: (p: string) => p.startsWith("/theme") },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="bottomnav">
      {TABS.map(({ href, label, icon: Icon, match }) => (
        <Link
          key={href}
          href={href}
          className="bottomnav__tab"
          data-active={match(pathname)}
        >
          <Icon size={20} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
