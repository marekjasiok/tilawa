import { toHijri } from "hijri-converter";

export interface HijriDay {
  year: number;
  month: number; // 1–12, 9 = Ramaḍān
  day: number;
  monthName: string;
}

const HIJRI_MONTHS = [
  "Muḥarram",
  "Ṣafar",
  "Rabīʿ al-Awwal",
  "Rabīʿ al-Thānī",
  "Jumādā al-Ūlā",
  "Jumādā al-Ākhirah",
  "Rajab",
  "Shaʿbān",
  "Ramaḍān",
  "Shawwāl",
  "Dhū al-Qaʿdah",
  "Dhū al-Ḥijjah",
];

/**
 * Convert a Gregorian date to the Umm al-Qurā Hijri calendar.
 * Note: tabular conversion — actual month starts are moon-sighting dependent
 * and may differ by ±1 day. The UI surfaces this rather than hiding it.
 */
export function gregorianToHijri(date: Date): HijriDay {
  const h = toHijri(date.getFullYear(), date.getMonth() + 1, date.getDate());
  return {
    year: h.hy,
    month: h.hm,
    day: h.hd,
    monthName: HIJRI_MONTHS[h.hm - 1],
  };
}
