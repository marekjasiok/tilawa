"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

export function AboutOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="scrim" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="dialog__close"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <h2 className="about__title">
          About Tilawa{" "}
          <span className="ar" lang="ar">
            تِلَاوَة
          </span>
        </h2>

        <p className="about__lede">
          A companion for surveying and studying one of the most elaborated
          sacral arts in human culture: Qur&apos;anic recitation, or{" "}
          <em>tilāwah</em> (تلاوة). Its structures, its canonical readings, its
          lineages of master reciters, and the intricate rule-system that
          governs how it is voiced.
        </p>

        <p className="about__lede about__lede--gap">
          Tilawa treats recitation as an object of study and appreciation, the
          way a serious companion to Bach&apos;s cantatas treats sacred music —
          with rigour, curiosity, and respect for the craft, but no creed. It
          assumes nothing about the user&apos;s faith and advocates for nothing.
          It asks: how is this art organized, how does it live in time, who are
          its masters, and how does it actually work? The calendar of recitation
          is the way in — because this art lives in time — but the destination
          is understanding.
        </p>
      </div>
    </div>
  );
}
