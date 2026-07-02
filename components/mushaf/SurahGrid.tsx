"use client";

import { useState } from "react";
import type { Surah } from "@/types";
import { SurahCard } from "@/components/cards/SurahCard";

type Filter = "all" | "makki" | "madani";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "makki", label: "Makkī (مكّي)" },
  { key: "madani", label: "Madanī (مدني)" },
];

export function SurahGrid({ surahs }: { surahs: Surah[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown =
    filter === "all" ? surahs : surahs.filter((s) => s.revelation === filter);

  return (
    <>
      <div className="filterbar">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            className="filterbar__chip"
            data-active={filter === key}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
        <span className="filterbar__count">{shown.length}</span>
      </div>
      <div className="surah-grid">
        {shown.map((s) => (
          <SurahCard key={s.num} surah={s} />
        ))}
      </div>
    </>
  );
}
