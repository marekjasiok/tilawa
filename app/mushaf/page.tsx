import { getSurahs } from "@/lib/content";
import { SurahGrid } from "@/components/mushaf/SurahGrid";

export default function MushafPage() {
  const surahs = getSurahs();
  return (
    <section>
      <header className="view__header">
        <h1 className="view__title">Muṣḥaf</h1>
        <p className="view__subtitle">
          All 114 sūrahs (سور) in the order of the muṣḥaf (مصحف). Filter by
          revelation, or open any sūrah to read it.
        </p>
      </header>
      <SurahGrid surahs={surahs} />
    </section>
  );
}
