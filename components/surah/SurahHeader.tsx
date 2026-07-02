"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sticky surah header that condenses on scroll — shrinks the name, folds away
 * the secondary chrome (eyebrow, transliteration, reciter chips, nav), and
 * keeps the play controls visible throughout. Children are passed through
 * unchanged so the AudioPlayer inside stays mounted (audio never cuts).
 */
export function SurahHeader({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const scroller = ref.current?.closest(".app-scroll") as HTMLElement | null;
    if (!scroller) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setCondensed(scroller.scrollTop > 32)
      );
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header
      ref={ref}
      className="surah-detail__header"
      data-condensed={condensed}
    >
      {children}
    </header>
  );
}
