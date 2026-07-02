export type Revelation = "makki" | "madani";

export interface Surah {
  num: number;
  name_ar: string;
  name_translit: string;
  name_en: string | null;
  revelation: Revelation;
  revelation_order: number;
  ayah_count: number;
  page_start: number | null;
  bismillah_pre: boolean;
}

export type DivisionKind = "juz" | "hizb" | "rub" | "manzil" | "ruku";

export interface Division {
  kind: DivisionKind;
  num: number;
  start_surah: number;
  start_ayah: number;
  end_surah: number;
  end_ayah: number;
  surahs: number[];
}

export interface Verse {
  ayah: number;
  text_uthmani: string;
  transliteration: string;
  translation: string;
}

export interface Reciter {
  id: number;
  name: string;
  style: string | null; // murattal | mujawwad | muallim | null
  school: string;
  era: string;
  order: number;
  audio_base: string;
  pad: number; // surah-number zero-pad width in the filename (1 or 3)
}
