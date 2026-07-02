import Link from "next/link";
import { notFound } from "next/navigation";
import { getSurah, getSurahs, juzForSurah } from "@/lib/content";

export function generateStaticParams() {
  return getSurahs().map((s) => ({ num: String(s.num) }));
}

export default async function SurahDetailPage({
  params,
}: {
  params: Promise<{ num: string }>;
}) {
  const { num } = await params;
  const surah = getSurah(Number(num));
  if (!surah) notFound();

  const juz = juzForSurah(surah.num);
  const prev = surah.num > 1 ? surah.num - 1 : null;
  const next = surah.num < 114 ? surah.num + 1 : null;

  return (
    <article>
      <header className="surah-detail__header">
        <div className="surah-detail__eyebrow">
          Sūrah {surah.num}
          {juz && <> · Juzʾ {juz}</>}
          {" · "}
          {surah.revelation === "makki" ? "Makkī (مكّي)" : "Madanī (مدني)"}
        </div>
        <h1 className="surah-detail__name-ar ar" lang="ar">
          {surah.name_ar}
        </h1>
        <div className="surah-detail__name-latin">
          {surah.name_translit}
          {surah.name_en && <span> — {surah.name_en}</span>}
        </div>
        <div className="surah-detail__stats">
          {surah.ayah_count} āyāt (آيات) · begins on page {surah.page_start}
        </div>
      </header>

      <p className="placeholder">
        Āyah (آية) text and recitation audio arrive in the next pass — the text
        spine is seeded, verse rendering is next.
      </p>

      <nav className="surah-detail__nav">
        {prev ? (
          <Link href={`/surah/${prev}`}>← Sūrah {prev}</Link>
        ) : (
          <span />
        )}
        {next && <Link href={`/surah/${next}`}>Sūrah {next} →</Link>}
      </nav>
    </article>
  );
}
