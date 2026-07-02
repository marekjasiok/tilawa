import Link from "next/link";
import type { Route } from "next";
import { resolveToday, resolveWindow } from "@/lib/calendar/customs";

export default function TodayPage() {
  const today = resolveToday();
  const schedule = resolveWindow();

  return (
    <section>
      <header className="view__header">
        <h1 className="view__title">What is recited today</h1>
        <p className="view__subtitle">
          {today.hijri.day} {today.hijri.monthName} {today.hijri.year} AH
          {" · "}
          {today.gregorian.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </header>

      {today.customs.map((c) => {
        const inner = (
          <>
            <div className="custom-card__label">{c.label}</div>
            <div className="custom-card__title">
              {c.title}
              {c.titleAr && (
                <span className="custom-card__title-ar ar" lang="ar">
                  {c.titleAr}
                </span>
              )}
            </div>
            <p className="custom-card__desc">{c.description}</p>
          </>
        );
        return c.href ? (
          <Link className="custom-card custom-card--link" key={c.trigger} href={c.href as Route}>
            {inner}
          </Link>
        ) : (
          <article className="custom-card" key={c.trigger}>
            {inner}
          </article>
        );
      })}

      <h2 className="schedule__heading">The khatm ahead</h2>
      <ol className="schedule">
        {schedule.map((d) => (
          <li key={d.iso}>
            <Link
              className="schedule__day"
              data-today={d.isToday}
              data-past={d.offset < 0}
              href={`/mushaf/juz/${d.juz}` as Route}
            >
              <span className="schedule__date">
                <span className="schedule__weekday">{d.weekday}</span>
                <span className="schedule__hijri">
                  {d.hijriDay} {d.hijriMonth}
                </span>
                <span className="schedule__greg">{d.gregLabel}</span>
              </span>
              <span className="schedule__juz">Juzʾ {d.juz}</span>
              <span className="schedule__tags">
                {d.isRamadan && <span className="schedule__tag" data-kind="ramadan">Ramaḍān</span>}
                {d.isFriday && <span className="schedule__tag" data-kind="friday">al-Kahf</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
