import Link from "next/link";
import { notFound } from "next/navigation";
import { getDivision, getDivisions, getSurah } from "@/lib/content";
import type { DivisionKind } from "@/types";

const KINDS: DivisionKind[] = ["juz", "hizb", "rub", "manzil", "ruku"];

export function generateStaticParams() {
  return getDivisions("juz").map((d) => ({ kind: "juz", num: String(d.num) }));
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ kind: string; num: string }>;
}) {
  const { kind, num } = await params;
  if (!KINDS.includes(kind as DivisionKind)) notFound();
  const division = getDivision(kind as DivisionKind, Number(num));
  if (!division) notFound();

  const startSurah = getSurah(division.start_surah);
  const endSurah = getSurah(division.end_surah);

  return (
    <article>
      <header className="surah-detail__header">
        <div className="surah-detail__eyebrow">Juzʾ (جزء) {division.num} of 30</div>
        <h1 className="surah-detail__name-latin">
          {startSurah?.name_translit} {division.start_ayah} —{" "}
          {endSurah?.name_translit} {division.end_ayah}
        </h1>
        <div className="surah-detail__stats">
          {division.surahs.length} sūrah{division.surahs.length > 1 ? "s" : ""} in this juzʾ
        </div>
      </header>

      <div className="surah-grid">
        {division.surahs.map((n) => {
          const s = getSurah(n);
          if (!s) return null;
          return (
            <Link key={n} href={`/surah/${n}`} className="surah-card">
              <span className="surah-card__num">{s.num}</span>
              <span className="surah-card__names">
                <span className="surah-card__ar ar" lang="ar">{s.name_ar}</span>
                <span className="surah-card__translit">{s.name_translit}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </article>
  );
}
