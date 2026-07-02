import { gregorianToHijri, type HijriDay } from "./hijri";

export type CustomTrigger =
  | "khatm_juz"
  | "ramadan_juz"
  | "friday_kahf"
  | "last_ten"
  | "nightly_mulk";

export interface RecitationCustom {
  trigger: CustomTrigger;
  label: string; // small-caps kicker
  title: string; // transliteration
  titleAr?: string; // Arabic script
  description: string;
  href?: string; // where the card leads (surah / juzʾ)
}

export interface TodayContext {
  gregorian: Date;
  hijri: HijriDay;
  isFriday: boolean;
  isRamadan: boolean;
  isLastTen: boolean;
  customs: RecitationCustom[];
}

/**
 * Resolve what the tradition recites on a given day — described as custom, not
 * prescribed as command. Table-driven: each trigger fires on its own condition
 * and stacks. The year-round khatm portion is the everyday baseline so an
 * ordinary day is never empty; during Ramaḍān it takes the month's framing.
 */
export function resolveToday(date: Date = new Date()): TodayContext {
  const hijri = gregorianToHijri(date);
  const isFriday = date.getDay() === 5; // Sun=0 … Fri=5
  const isRamadan = hijri.month === 9;
  const isLastTen = isRamadan && hijri.day >= 21;

  // Monthly khatm: one juzʾ per day of the lunar month → complete in ~30 days.
  // Hijri months run 29–30 days; juzʾ 1–30, so day-of-month maps directly.
  const juz = Math.min(hijri.day, 30);

  const customs: RecitationCustom[] = [];

  if (isRamadan) {
    customs.push({
      trigger: "ramadan_juz",
      label: `Ramaḍān (رمضان) — night ${hijri.day}`,
      title: `Juzʾ ${juz}`,
      titleAr: "جزء",
      description: `In Ramaḍān the khatm (ختم) is widely kept in tarāwīḥ (تراويح) — roughly one juzʾ (جزء) a night, completing the Qur'an across the month. Tonight aligns with juzʾ ${juz} of 30.`,
      href: `/mushaf/juz/${juz}`,
    });
  } else {
    customs.push({
      trigger: "khatm_juz",
      label: "Today's khatm portion",
      title: `Juzʾ ${juz}`,
      titleAr: "جزء",
      description: `The classical daily rhythm is one juzʾ (جزء) a day — a khatm (ختم), completing the Qur'an in a lunar month. By that reckoning today falls on juzʾ ${juz} of 30.`,
      href: `/mushaf/juz/${juz}`,
    });
  }

  if (isFriday) {
    customs.push({
      trigger: "friday_kahf",
      label: "Friday",
      title: "Sūrat al-Kahf",
      titleAr: "سورة الكهف",
      description:
        "A widespread custom is to recite Sūrat al-Kahf (سورة الكهف, 18) on Fridays — described in the tradition as a light between the two Fridays.",
      href: "/surah/18",
    });
  }

  if (isLastTen) {
    customs.push({
      trigger: "last_ten",
      label: "The last ten nights",
      title: "Qiyām al-Layl",
      titleAr: "قيام الليل",
      description:
        "In the last ten nights of Ramaḍān, night prayer (qiyām al-layl, قيام الليل) intensifies — the tradition turns to longer recitation, often the longest memorized sūrahs.",
    });
  }

  customs.push({
    trigger: "nightly_mulk",
    label: "Nightly",
    title: "Sūrat al-Mulk",
    titleAr: "سورة الملك",
    description:
      "Many keep a nightly reading of Sūrat al-Mulk (سورة الملك, 67) — a recurring surah anchor in the devotional calendar.",
    href: "/surah/67",
  });

  return { gregorian: date, hijri, isFriday, isRamadan, isLastTen, customs };
}

export interface ScheduleDay {
  iso: string;
  offset: number; // days from today (negative = past)
  isToday: boolean;
  weekday: string; // e.g. "Fri"
  gregLabel: string; // e.g. "4 Jul"
  hijriDay: number;
  hijriMonth: string;
  juz: number;
  isFriday: boolean;
  isRamadan: boolean;
}

/**
 * Summarize a window of days around a center date — the khatm cycle rolling
 * forward and back. Each day carries its juzʾ portion plus Friday / Ramaḍān
 * flags, for a schedule list of past and upcoming readings.
 */
export function resolveWindow(
  center: Date = new Date(),
  before = 3,
  after = 14
): ScheduleDay[] {
  const days: ScheduleDay[] = [];
  const midnight = new Date(center);
  midnight.setHours(0, 0, 0, 0);

  for (let offset = -before; offset <= after; offset++) {
    const d = new Date(midnight);
    d.setDate(d.getDate() + offset);
    const hijri = gregorianToHijri(d);
    days.push({
      iso: d.toISOString().slice(0, 10),
      offset,
      isToday: offset === 0,
      weekday: d.toLocaleDateString("en-GB", { weekday: "short" }),
      gregLabel: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      hijriDay: hijri.day,
      hijriMonth: hijri.monthName,
      juz: Math.min(hijri.day, 30),
      isFriday: d.getDay() === 5,
      isRamadan: hijri.month === 9,
    });
  }
  return days;
}
