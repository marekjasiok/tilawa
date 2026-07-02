import { gregorianToHijri } from "@/lib/calendar/hijri";

export function HijriDate() {
  const now = new Date();
  const h = gregorianToHijri(now);
  const greg = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <span className="datechip">
      <span className="datechip__hijri">
        {h.day} {h.monthName} {h.year}
      </span>
      <span aria-hidden>·</span>
      <span>{greg}</span>
    </span>
  );
}
