import Link from "next/link";
import type { Surah } from "@/types";

export function SurahCard({ surah }: { surah: Surah }) {
  return (
    <Link href={`/surah/${surah.num}`} className="surah-card">
      <span className="surah-card__num">{surah.num}</span>
      <span className="surah-card__names">
        <span className="surah-card__ar ar" lang="ar">
          {surah.name_ar}
        </span>
        <span className="surah-card__translit">{surah.name_translit}</span>
        <span className="surah-card__en">{surah.name_en}</span>
      </span>
      <span className="surah-card__meta">
        <span
          className="surah-card__badge"
          data-revelation={surah.revelation}
        >
          {surah.revelation === "makki" ? "Makkī" : "Madanī"}
        </span>
        <span className="surah-card__count">{surah.ayah_count} āyāt</span>
      </span>
    </Link>
  );
}
