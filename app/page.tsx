import Link from "next/link";
import type { Route } from "next";
import { resolveToday } from "@/lib/calendar/customs";

export default function TodayPage() {
  const today = resolveToday();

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

      <p className="placeholder">
        Hijri dates are tabular (Umm al-Qurā); actual month starts are
        moon-sighting dependent and may differ by ±1 day.
      </p>
    </section>
  );
}
