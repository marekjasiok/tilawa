"use client";

import { useEffect, useState } from "react";

export type ThemeChoice = "system" | "light" | "dark";

const STORAGE_KEY = "tlw-theme";

/** Resolve the stored choice to a concrete theme and write it to <html>. */
function apply(choice: ThemeChoice) {
  const dark =
    choice === "dark" ||
    (choice === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}

/**
 * Three-state theme control (system / light / dark).
 * - Choice persists in localStorage; the resolved light|dark goes on <html>
 *   as data-theme (the head script does the same before paint — no flash).
 * - "system" tracks OS changes live via matchMedia.
 * `mounted` lets the UI avoid a hydration mismatch (SSR can't know the choice).
 */
export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as ThemeChoice | null;
    if (stored === "light" || stored === "dark" || stored === "system") {
      setChoice(stored);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY, choice);
    apply(choice);
  }, [choice, mounted]);

  useEffect(() => {
    if (!mounted || choice !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [choice, mounted]);

  return { choice, setChoice, mounted };
}
