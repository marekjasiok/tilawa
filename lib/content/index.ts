import { readFileSync } from "node:fs";
import { join } from "node:path";
import { load } from "js-yaml";
import type { Surah, Division, Verse, Reciter } from "@/types";

const DATA = join(process.cwd(), "data");

function readYaml<T>(file: string, key: string): T {
  const raw = readFileSync(join(DATA, file), "utf8");
  const parsed = load(raw) as Record<string, T>;
  return parsed[key];
}

// Loaded once per server process — reference data is static.
let _surahs: Surah[] | null = null;
let _divisions: Division[] | null = null;

export function getSurahs(): Surah[] {
  if (!_surahs) _surahs = readYaml<Surah[]>("surahs.yaml", "surahs");
  return _surahs;
}

export function getSurah(num: number): Surah | undefined {
  return getSurahs().find((s) => s.num === num);
}

export function getDivisions(kind: Division["kind"] = "juz"): Division[] {
  if (!_divisions) _divisions = readYaml<Division[]>("divisions.yaml", "divisions");
  return _divisions.filter((d) => d.kind === kind);
}

export function getDivision(kind: Division["kind"], num: number): Division | undefined {
  return getDivisions(kind).find((d) => d.num === num);
}

/** Which juzʾ does a surah begin in? (first juzʾ whose range covers it) */
export function juzForSurah(surahNum: number): number | undefined {
  return getDivisions("juz").find((d) => d.surahs.includes(surahNum))?.num;
}

const _verses = new Map<number, Verse[]>();

export function getVerses(surahNum: number): Verse[] {
  if (!_verses.has(surahNum)) {
    const raw = readFileSync(join(DATA, "verses", `${surahNum}.yaml`), "utf8");
    const parsed = load(raw) as { verses: Verse[] };
    _verses.set(surahNum, parsed.verses);
  }
  return _verses.get(surahNum)!;
}

let _reciters: Reciter[] | null = null;

export function getReciters(): Reciter[] {
  if (!_reciters) _reciters = readYaml<Reciter[]>("reciters.yaml", "reciters");
  return _reciters;
}

/** Chapter MP3 URL for a reciter + surah: {audio_base}/{surah}.mp3 (zero-padded to reciter.pad). */
export function chapterAudioUrl(reciter: Reciter, surahNum: number): string {
  const n = String(surahNum).padStart(reciter.pad, "0");
  return `${reciter.audio_base}/${n}.mp3`;
}
