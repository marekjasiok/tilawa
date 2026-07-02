import Link from "next/link";
import { notFound } from "next/navigation";
import { getSurah, getSurahs, getVerses, getReciters, juzForSurah } from "@/lib/content";
import { VerseList } from "@/components/surah/VerseList";
import { AudioPlayer } from "@/components/surah/AudioPlayer";
import { SurahHeader } from "@/components/surah/SurahHeader";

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
  const verses = getVerses(surah.num);
  const reciters = getReciters();
  const prev = surah.num > 1 ? surah.num - 1 : null;
  const next = surah.num < 114 ? surah.num + 1 : null;

  // Bismillah shown as a header for surahs that open with it — except al-Fātiḥah
  // (1), where it is counted as āyah 1 and thus already in the verse list.
  const showBismillah = surah.bismillah_pre && surah.num !== 1;

  return (
    <article>
      <SurahHeader>
        <div className="surah-detail__eyebrow">
          Sūrah {surah.num}
          {juz && <> · Juzʾ {juz}</>}
          {" · "}
          {surah.revelation === "makki" ? "Makkī (مكّي)" : "Madanī (مدني)"}
        </div>
        <div className="surah-detail__name">
          <span className="surah-detail__name-ar ar" lang="ar">
            {surah.name_ar}
          </span>
          <span className="surah-detail__name-dash" aria-hidden>
            —
          </span>
          <span className="surah-detail__name-en">
            {surah.name_en ?? surah.name_translit}
          </span>
        </div>
        <div className="surah-detail__translit">{surah.name_translit}</div>
        <AudioPlayer reciters={reciters} surahNum={surah.num} />
        <nav className="surah-detail__nav">
          {prev ? (
            <Link href={`/surah/${prev}`}>← Sūrah {prev}</Link>
          ) : (
            <span />
          )}
          {next && <Link href={`/surah/${next}`}>Sūrah {next} →</Link>}
        </nav>
      </SurahHeader>

      <VerseList verses={verses} showBismillah={showBismillah} />
    </article>
  );
}
