import type { Verse } from "@/types";

const BISMILLAH = "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ";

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
        <p className="bismillah ar" lang="ar">
          {BISMILLAH}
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
