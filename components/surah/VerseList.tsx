import type { Verse } from "@/types";

// U+FDFD — the single-glyph bismillah ligature, drawn by Amiri as an ornament.
const BISMILLAH_GLYPH = "\uFDFD";
const BISMILLAH_LABEL =
  "Bismillāh ar-Raḥmān ar-Raḥīm — In the name of God, the Most Merciful, the Most Compassionate";

export function VerseList({
  verses,
  showBismillah,
}: {
  verses: Verse[];
  showBismillah: boolean;
}) {
  return (
    <div className="verses">
      {showBismillah && (
        <p className="bismillah ar" lang="ar" role="img" aria-label={BISMILLAH_LABEL}>
          {BISMILLAH_GLYPH}
        </p>
      )}
      {verses.map((v) => (
        <div className="verse" key={v.ayah} id={`v${v.ayah}`}>
          <p className="verse__ar ar" lang="ar">
            {v.text_uthmani}
            <span className="verse__num" aria-hidden>
              {toArabicNumerals(v.ayah)}
            </span>
          </p>
          {v.transliteration && (
            <p className="verse__translit">{v.transliteration}</p>
          )}
          <p className="verse__en">{v.translation}</p>
        </div>
      ))}
    </div>
  );
}

function toArabicNumerals(n: number): string {
  const map = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(n)
    .split("")
    .map((d) => map[Number(d)] ?? d)
    .join("");
}
