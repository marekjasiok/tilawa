"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { AboutOverlay } from "@/components/AboutOverlay";

export function AboutButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button aria-label="About" onClick={() => setOpen(true)}>
        <BookOpen size={20} />
      </button>
      <AboutOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
