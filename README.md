# Tilawa · تِلَاوَة

A companion for surveying and studying the art of Qur'anic recitation (tilāwah) —
its structures, canonical readings, master reciters, and the science of tajwīd.
Not a devotional app: it treats recitation as an object of study and
appreciation, the way a serious companion to Bach's cantatas treats sacred
music — with rigour, curiosity, and respect for the craft, but no creed.

See [`CREATIVE-BRIEF.md`](./CREATIVE-BRIEF.md) for the vision and
[`PROJECT.md`](./PROJECT.md) for the architecture contract.

## What's here today

- **Calendar spine (`/`)** — "what is recited today": the year-round khatm
  portion (one juzʾ per lunar-month day), plus Friday (Sūrat al-Kahf), nightly
  (Sūrat al-Mulk), and Ramaḍān framing. A rolling schedule of past and upcoming
  readings, keyed to the Hijri date.
- **Muṣḥaf (`/mushaf`)** — all 114 sūrahs, filterable by Makkī / Madanī; 30 juzʾ
  divisions; per-sūrah reading view.
- **Surah reading (`/surah/[n]`)** — Uthmānī text (Amiri Quran), English
  translation (Abdel Haleem), and a transliteration pronunciation aid, three
  lines per āyah. A minimalist chapter-audio player with 10 reciters grouped by
  style (Murattal / Mujawwad / Muʿallim), seekable. Sticky header condenses on
  scroll; play controls stay live.
- **Reciters (`/reciter`)** and **Themes (`/theme`)** — placeholder journeys,
  next to build.

Reference data (114 sūrahs, 30 juzʾ, 6,236 verses, 10 reciters) is seeded from
the [Quran.com API](https://quran.com/en/developers) into YAML and read directly
by the app — no database yet.

## Stack

Next.js 15 (App Router) · TypeScript · plain CSS (token pyramid, no Tailwind) ·
`next/font` · MDX-ready · Drizzle config staged for a future Postgres layer.
Fonts: Newsreader (prose), Roboto (UI), Amiri / Amiri Quran (Arabic).

## Getting started

```bash
npm install
npm run seed:data   # fetch reference data from Quran.com → data/*.yaml (idempotent)
npm run dev         # http://localhost:3000
```

> If `node` is not on your PATH (e.g. it lives at `/usr/local/bin`), prefix
> commands accordingly: `export PATH="/usr/local/bin:$PATH"`.

Do **not** run `npm run build` while `npm run dev` is live — they share `.next/`
and corrupt each other. Stop one first.

## Layout

```
app/            App Router routes (/, /surah/[num], /mushaf, /reciter, /theme)
components/     layout · surah (VerseList, AudioPlayer, SurahHeader) · cards · ui
lib/
  calendar/     Hijri conversion + custom/schedule resolution (the spine)
  content/      YAML readers (surahs, divisions, verses, reciters)
data/           seeded reference YAML (surahs, divisions, reciters, verses/)
scripts/        seed-data.ts — regenerates data/ from the Quran.com API
styles/         tokens.ref → tokens.sys → components → globals (no framework)
types/          Surah, Division, Verse, Reciter
```

## Conventions

- Transliteration + Arabic script on every occurrence in prose and UI
  (`sūrah (سورة)`); machine-facing strings (routes, DB, YAML keys) stay ASCII.
- Design tokens flow ref → sys → components; components consume system roles,
  never raw values. Semantic classes, no utility soup.

## Data & attribution

Qur'an text, translations, and recitation audio via the Quran.com API v4.
Reference data is generated — edit `scripts/seed-data.ts`, not the YAML.

## Disclaimer

This project was built with substantial **AI assistance**. The code, and the
way scripture and its translation are presented, may contain errors — treat it
as a study aid, not an authority. In particular:

- The Qur'anic text, transliteration, and translation are sourced from a
  third-party API and have **not been verified against a certified muṣḥaf**. Do
  not rely on this app for memorisation, prayer, or any ruling.
- Tajwīd is learned by ear from qualified teachers; nothing here certifies
  correct recitation.
- Calendar dates use one tabular reckoning (Umm al-Qurā) and may differ from
  your locale's moon-sighting by a day.

Corrections are welcome. For authoritative text and audio, consult
[quran.com](https://quran.com) and a qualified teacher.

