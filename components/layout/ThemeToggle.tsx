"use client";

import { SunMoon, Sun, Moon } from "lucide-react";
import { useTheme, type ThemeChoice } from "@/hooks/useTheme";

const NEXT: Record<ThemeChoice, ThemeChoice> = {
  system: "light",
  light: "dark",
  dark: "system",
};
const ICON = { system: SunMoon, light: Sun, dark: Moon } as const;
const LABEL = { system: "System", light: "Light", dark: "Dark" } as const;

/**
 * Top-bar theme control. One button cycling system → light → dark; the icon
 * shows the current choice. Before mount it renders the system icon
 * (SSR-neutral) to avoid a hydration mismatch.
 */
export function ThemeToggle() {
  const { choice, setChoice, mounted } = useTheme();
  const current = mounted ? choice : "system";
  const Icon = ICON[current];

  return (
    <button
      type="button"
      onClick={() => setChoice(NEXT[current])}
      aria-label={`Theme: ${LABEL[current]} (tap to change)`}
      title={`Theme: ${LABEL[current]}`}
    >
      <Icon size={20} />
    </button>
  );
}
