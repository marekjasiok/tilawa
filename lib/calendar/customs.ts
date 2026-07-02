import { gregorianToHijri, type HijriDay } from "./hijri";

export type CustomTrigger =
  | "friday_kahf"
  | "ramadan_juz"
  | "last_ten"
  | "prayer_surah"
  | "tahajjud";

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
 * Resolve what the tradition recites on a given day. Table-driven: each trigger
 * fires on its own condition and stacks. Day-agnostic references (prayer-time
 * customs, tahajjud) always appear so an ordinary day is never empty.
 */
export function resolveToday(date: Date = new Date()): TodayContext {
  const hijri = gregorianToHijri(date);
  const isFriday = date.getDay() === 5; // Sun=0 … Fri=5
  const isRamadan = hijri.month === 9;
  const isLastTen = isRamadan && hijri.day >= 21;

  const customs: RecitationCustom[] = [];

  if (isRamadan) {
    customs.push({
      trigger: "ramadan_juz",
      label: `Ramaḍān — night ${hijri.day}`,
      title: `Juzʾ ${hijri.day}`,
      titleAr: "جزء",
      description: `Many complete a khatm across the month, one juzʾ (جزء) per night. Tonight aligns with juzʾ ${hijri.day} of 30.`,
      href: `/mushaf/juz/${hijri.day}`,
    });
  }

  if (isFriday) {
    customs.push({
      trigger: "friday_kahf",
      label: "Friday",
      title: "Sūrat al-Kahf",
      titleAr: "سورة الكهف",
      description:
        "Across the Muslim world many recite Sūrat al-Kahf (سورة الكهف, 18) on Fridays — a light between the two Fridays.",
      href: "/surah/18",
    });
  }

  if (isLastTen) {
    customs.push({
      trigger: "last_ten",
      label: "The last ten nights",
      title: "Tahajjud (تهجّد)",
      titleAr: "تهجّد",
      description:
        "In the last ten nights of Ramaḍān, night prayer (qiyām al-layl, قيام الليل) intensifies — longer recitation, often the longest memorized sūrahs.",
    });
  }

  // Day-agnostic reference — always present.
  customs.push({
    trigger: "prayer_surah",
    label: "Every day",
    title: "The five prayers",
    description:
      "Shorter sūrahs of Juzʾ ʿAmma (جزء عمّ) for the four-rakʿah prayers; longer recitation at Fajr (فجر). A living custom, not a fixed rule.",
  });

  return { gregorian: date, hijri, isFriday, isRamadan, isLastTen, customs };
}
