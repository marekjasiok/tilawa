# Tilawa — Project Contract

> Architecture plan for the Next.js build. Agree on this before writing code.
> Vision and creative direction live in `CREATIVE-BRIEF.md` — this document translates that into schema, routes, and components.

---

## 0. Conventions carried from the brief

- **Transliteration + Arabic script on every occurrence** in prose and UI copy: `sūrah (سورة)`, `Ḥafṣ ʿan ʿĀṣim (حفص عن عاصم)`. Construct phrases carry one script span. Academic diacritics throughout.
- **Machine-facing strings stay ASCII** — DB columns, route slugs, YAML keys, type names use plain roman (`surah`, `juz`, `qiraah`, `hafs`). Diacritics and script live in *data values and display*, never in identifiers.

---

## 1. Naming Conventions

### App & Package
| What | Name |
|------|------|
| Folder | `perso/tilawa` |
| Package name | `tilawa` |
| Display title | Tilawa |
| Internal prefix (localStorage, cookies) | `tlw-` |

### Domain Entities

| Domain concept | Type name | DB table | Route slug | Notes |
|----------------|-----------|----------|------------|-------|
| A chapter | `Surah` | `surahs` | `/surah/[num]` | 114, fixed order |
| A verse | `Ayah` | `ayahs` | — | keyed `surah_num` + `ayah_num` |
| A structural division (juzʾ, ḥizb…) | `Division` | `divisions` | `/mushaf/[kind]/[num]` | one table, `kind` discriminates |
| A canonical reading | `Qiraah` | `qiraat` | `/reading/[slug]` | the 10 imāms |
| A transmission of a reading | `Riwayah` | `riwayat` | — | belongs to a Qiraah |
| A reciter | `Reciter` | `reciters` | `/reciter/[slug]` | records in one riwāyah |
| A recitation (audio) | `Recitation` | `recitations` | — | reciter × surah, audio source |
| Verse-level audio timing | `AyahTiming` | `ayah_timings` | — | for highlight-on-playback |
| A calendar custom | `CalendarCustom` | `calendar_customs` | — | Friday, Ramaḍān, prayer-time… |
| A theme / mood tag | `Theme` | `themes` | `/theme/[slug]` | editorial taxonomy |
| A tajwīd rule | `TajwidRule` | `tajwid_rules` | — | cross-cutting layer |
| Verse ↔ rule occurrence | `AyahRule` | `ayah_rules` | — | join, phase 2 depth |
| Editorial / reference content | `Content` | `content` | varies | MDX: primer, bios, help |
| A glossary term | `GlossaryTerm` | `glossary` | — | tap-away definitions |
| A registered user | `User` | `users` | `/profile/[id]` | phase 3 |
| A bookmark / heard / khatm mark | `UserMark` | `user_marks` | — | phase 3 |

### Canonical enumerations
```
Division.kind      : juz | hizb | rub | manzil | ruku
Surah.revelation   : makki | madani
Reciter.style      : murattal | mujawwad
Reciter.school     : egyptian | saudi | gulf | maghribi | other
Recitation.source  : quran_com | quran_foundation | everyayah | mp3quran
TajwidRule.category: makharij | sifat | nun_mim | madd | waqf | qalqalah | other
Content.type       : primer | glossary | bio | occasion | help
UserMark.kind      : bookmark | heard | recited   (phase 3)
```

### Slug Convention
Lowercase ASCII, hyphenated, diacritics stripped. Display name carries the script.

| Entity | Slug | Display |
|--------|------|---------|
| Reading (Ḥafṣ) | `hafs` | Ḥafṣ ʿan ʿĀṣim (حفص عن عاصم) |
| Reading (Warsh) | `warsh` | Warsh ʿan Nāfiʿ (ورش عن نافع) |
| Reciter | `abdul-basit` | ʿAbd al-Bāsiṭ ʿAbd al-Ṣamad (عبد الباسط عبد الصمد) |
| Theme | `eschatology` | The Hereafter (الآخرة) |

Routes: `/surah/2`, `/mushaf/juz/15`, `/reciter/al-husary`, `/theme/stories`, `/reading/warsh`

---

## 2. Data Model

### The text spine (stable core)

The Uthmānic rasm — sūrah (سورة) + āyah (آية) identifiers — is the **invariant core**. Every other layer (readings, audio, tajwīd, themes) hangs off `(surah_num, ayah_num)`. This is the "stable core, layered configs" model the research prescribes.

```
┌─────────────────────────────┐
│  Surah                      │
│                             │
│  num (PK, 1–114)            │
│  name_ar        (سورة)      │
│  name_translit  (al-Baqarah)│
│  name_en        (The Cow)   │
│  revelation     (makki|madani)
│  revelation_order (1–114)   │
│  ayah_count                 │
│  ruku_count                 │
│  page_start (Madani muṣḥaf) │
└────────────┬────────────────┘
             │ 1:M
┌────────────┴────────────────┐
│  Ayah                       │
│                             │
│  id (PK)                    │
│  surah_num (FK)             │
│  ayah_num                   │
│  text_uthmani   (rasm)      │  ← Ḥafṣ baseline in v1
│  text_simple                │
│  translation_en             │
│  juz_num · hizb_num ·       │  ← denormalized division
│  rub_num · manzil_num ·     │    positions (fast lookup)
│  ruku_num                   │
└────────────┬────────────────┘
             │ M:1 (each position → a Division row for metadata)
┌────────────┴────────────────┐
│  Division                   │
│  id (PK)                    │
│  kind (juz|hizb|rub|manzil|ruku)
│  num                        │
│  name_ar · name_translit    │
│  ayah_start (FK) · ayah_end │
│  tawqifi (bool)             │  ← divine vs scholarly (brief principle)
└─────────────────────────────┘
```

Division positions are **denormalized onto `Ayah`** for O(1) "what juzʾ is this verse in" *and* kept as `Division` rows for range metadata ("juzʾ 15 spans X→Y"). Seeded once from a boundary table; never computed at request time.

### The readings layer (Qirāʾah → Riwāyah → Reciter)

```
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│  Qiraah      │─1:M─▶│  Riwayah     │─1:M─▶│  Reciter     │
│              │      │              │      │              │
│  slug (hafs- │      │  slug        │      │  slug        │
│   imam:asim) │      │  (hafs)      │      │  name_ar     │
│  imam_ar     │      │  narrator_ar │      │  name_translit
│  imam_translit      │  narrator_tr │      │  school      │
│  region      │      │  parent_qiraah      │  style       │
│  rank (7|10) │      │  region      │      │  riwayah (FK)│
└──────────────┘      └──────────────┘      │  country     │
                                            │  era         │
                                            │  bio_content_id
                                            └──────┬───────┘
                                                   │ 1:M
                                            ┌──────┴───────┐
                                            │ Recitation   │
                                            │              │
                                            │ reciter (FK) │
                                            │ surah_num    │
                                            │ source (enum)│
                                            │ audio_url    │
                                            │ bitrate      │
                                            └──────┬───────┘
                                                   │ 1:M (optional)
                                            ┌──────┴───────┐
                                            │ AyahTiming   │
                                            │ recitation_id│
                                            │ ayah_num     │
                                            │ start_ms·end_ms
                                            └──────────────┘
```

- A **reciter records in exactly one riwāyah (رواية)** (`Reciter.riwayah` FK) — the near-universal real-world case (a qārīʾ is "an Afasy in Ḥafṣ"). Multi-riwāyah reciters are rare enough to model later.
- A **Recitation** normalizes audio by `reciter × surah × source` — swap sources without breaking playback (research's "key by surah+āyah+reciter" rule).
- **AyahTiming** is optional per recitation; only sources that expose verse timing populate it. Highlight-on-playback degrades gracefully to chapter-level when absent.

### Calendar, themes, tajwīd, content

```
┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│  CalendarCustom  │   │  Theme           │   │  TajwidRule      │
│                  │   │                  │   │                  │
│  id · slug       │   │  slug            │   │  slug · category │
│  trigger (enum)  │   │  name_ar         │   │  name_ar         │
│  (ramadan_juz|   │   │  name_translit   │   │  name_translit   │
│   friday_kahf|   │   │  name_en         │   │  summary         │
│   prayer_surah|  │   │  description     │   │  primer_content_id
│   manzil|tahajjud│   └────────┬─────────┘   └────────┬─────────┘
│   last_ten)      │            │ M:M                  │ M:M (phase 2)
│  ref_surah / juz │   ┌────────┴─────────┐   ┌────────┴─────────┐
│  prayer          │   │ surah_themes     │   │ ayah_rules       │
│  hijri_month/day │   │ surah_num·theme  │   │ ayah_id·rule_id  │
│  description     │   └──────────────────┘   └──────────────────┘
└──────────────────┘

┌──────────────────┐   ┌──────────────────┐
│  Content (MDX)   │   │  GlossaryTerm    │
│  slug · type     │   │  term_translit   │
│  title           │   │  term_ar         │
│  body_mdx        │   │  literal · def   │
│  frontmatter     │   │  see_also[]      │
└──────────────────┘   └──────────────────┘
```

**Key relationships**
| From | To | Card. | Notes |
|------|----|-------|-------|
| Surah → Ayah | 1:M | ordered by `ayah_num` |
| Ayah → Division | M:1 ×5 | one FK per division kind (denormalized nums) |
| Qiraah → Riwayah | 1:M | Nāfiʿ → {Warsh, Qālūn} |
| Riwayah → Reciter | 1:M | a reciter reads in one riwāyah |
| Reciter → Recitation | 1:M | one per surah × source |
| Recitation → AyahTiming | 1:M | optional; enables highlight |
| Surah ↔ Theme | M:M | via `surah_themes` |
| Ayah ↔ TajwidRule | M:M | via `ayah_rules` (phase 2) |
| CalendarCustom → Surah/Juz | M:1 | what today points at |
| Reciter/Theme/Rule → Content | M:1 | bio / primer MDX |

---

## 3. The Calendar Engine

The spine. Given "today," it computes what the tradition recites — the analog of dkw's liturgical engine, but **Hijri-aware** because the customs float against the Gregorian year.

```
lib/calendar/
├── hijri.ts        # Gregorian ↔ Hijri conversion (via library)
├── customs.ts      # rule resolution: date → CalendarCustom[]
└── khatm.ts        # juz-of-the-day for a khatm cycle
```

Resolution logic (table-driven, `CalendarCustom.trigger`):
| Trigger | Fires when | Points at |
|---------|-----------|-----------|
| `friday_kahf` | Gregorian weekday = Friday | Sūrat al-Kahf (سورة الكهف, 18) |
| `ramadan_juz` | Hijri month = 9 | juzʾ = Hijri day (night N → juzʾ N) |
| `last_ten` | Hijri month 9, day ≥ 21 | Tahajjud (تهجّد) intensification note |
| `prayer_surah` | always (day-agnostic reference) | the five-prayer sūrah customs |
| `manzil` | optional weekly overlay | manzil (منزل) of the week |
| `tahajjud` | always (reference) | long-sūrah night customs |

The home view stacks whatever fires today: an ordinary Tuesday shows prayer-time customs + "where a monthly khatm would put you"; a Friday adds al-Kahf (الكهف); a Ramaḍān (رمضان) night adds the juzʾ-of-the-night and, in the last ten, the Tahajjud note.

**Open decision D3 (below): which Hijri library, and do we surface the moon-sighting ambiguity?**

---

## 4. Route Structure (App Router)

```
app/
├── page.tsx                       # Calendar spine — "what is recited today"
├── surah/[num]/page.tsx           # Surah detail (text, themes, reciters, tajwīd layer)
├── mushaf/
│   ├── page.tsx                   # Muṣḥaf navigator (juzʾ/ḥizb grid, khatm progress)
│   └── [kind]/[num]/page.tsx      # Division detail (juz 15, hizb 30…)
├── reciter/
│   ├── page.tsx                   # Reciter index (by school / style)
│   └── [slug]/page.tsx            # Reciter profile + recitations
├── reading/[slug]/page.tsx        # Qirāʾah detail (Ḥafṣ, Warsh…) — phase 2
├── theme/
│   ├── page.tsx                   # Themes browse (Discover analog)
│   └── [slug]/page.tsx            # Theme detail — surahs carrying it
├── reference/
│   ├── tajwid/page.tsx            # Tajwīd primer (MDX) — the layer's home
│   └── glossary/page.tsx          # Glossary
├── api/
│   ├── surahs/route.ts
│   ├── surahs/[num]/route.ts
│   ├── calendar/[date]/route.ts   # today's customs
│   ├── reciters/route.ts
│   ├── recitations/[surah]/route.ts   # audio URLs by reciter
│   ├── themes/[slug]/route.ts
│   └── content/[slug]/route.ts
└── layout.tsx
```

---

## 5. Component Architecture

### Layout shell (same pattern as dkw)
```
┌─────────────────────────────┐
│  TopBar (fixed)             │  Search · Reference (primer/glossary) · Reading-selector
├─────────────────────────────┤
│  ScrollArea (fills middle)  │  ← active view or detail, rendered in-place
├─────────────────────────────┤
│  BottomNav (fixed)          │  Today · Muṣḥaf · Reciters · Themes
└─────────────────────────────┘
```

Four bottom-nav tabs (Tajwīd is **not** one — it's the layer). Reference (primer + glossary) lives behind a TopBar affordance, off the main nav, per the brief.

### Views (in ScrollArea)
| Component | Route | Description |
|-----------|-------|-------------|
| `TodayView` | `/` | Stacked customs for today + entry to khatm position |
| `MushafView` | `/mushaf` | Juzʾ/ḥizb grid, khatm progress bar |
| `ReciterIndexView` | `/reciter` | Reciters grouped by school / style |
| `ThemesView` | `/theme` | Tag-based browse (Discover analog) |

### Detail views (replace current view in ScrollArea)
| Component | Route | Content |
|-----------|-------|---------|
| `SurahDetail` | `/surah/[num]` | Verses, translation, reciter picker, theme chips, **tajwīd toggle** |
| `DivisionDetail` | `/mushaf/[kind]/[num]` | Range info, contained surahs, recite entry |
| `ReciterDetail` | `/reciter/[slug]` | Bio, riwāyah, style, recitation list |
| `ThemeDetail` | `/theme/[slug]` | Surahs carrying the theme |

### The Tajwīd layer (cross-cutting, not a view)
| Component | Appears in | Purpose |
|-----------|-----------|---------|
| `TajwidToggle` | SurahDetail, DivisionDetail | Switch rule-highlighting on/off over the āyāt |
| `RuleHighlight` | wraps āyah text | Color-codes rule spans; tap → definition popover |
| `RulePopover` | on tap | Short def + "read more" → `/reference/tajwid#rule` |
| `MaddMeter` | ReciterDetail | Madd (مدّ) length as a reciter characteristic |

### Shared components
| Component | Used in | Purpose |
|-----------|---------|---------|
| `SurahCard` | Today, Themes, Mushaf, Search | Num, name (script + translit), revelation badge |
| `AyahText` | SurahDetail | RTL Arabic + translation, tajwīd-aware |
| `ReciterChip` | SurahDetail, cards | Avatar, name, school/style badge |
| `AudioPlayer` | SurahDetail | Chapter playback; verse-highlight when timing exists |
| `KhatmProgress` | MushafView, Today | 30-juzʾ coverage bar |
| `DivisionBadge` | cards, headers | Juzʾ/ḥizb roundel (illuminated-margin motif) |
| `HijriDate` | TopBar, Today | Dual Hijri/Gregorian date chip |
| `TermTooltip` | everywhere | Glossary tap-away definition |

---

## 6. File Structure
```
tilawa/
├── app/                    # App Router (routes above)
├── components/
│   ├── layout/             # TopBar, BottomNav, ScrollArea
│   ├── surah/              # SurahDetail, AyahText, AudioPlayer
│   ├── tajwid/             # TajwidToggle, RuleHighlight, RulePopover, MaddMeter
│   ├── reciter/            # ReciterDetail, ReciterChip
│   ├── cards/              # SurahCard
│   ├── ui/                 # DivisionBadge, KhatmProgress, HijriDate, TermTooltip
│   └── mdx/                # MDX renderers for primer/bio/help
├── hooks/                  # useSurah, useCalendar, useRecitation, useKhatm
├── lib/
│   ├── db/                 # Drizzle schema, queries
│   ├── calendar/           # hijri, customs, khatm
│   ├── audio/              # source resolution + normalization
│   └── content/            # MDX loading
├── types/                  # Surah, Ayah, Qiraah, Reciter, …
├── styles/                 # tokens.css, globals.css
├── content/                # MDX: tajwid primer, reciter bios, help
├── data/                   # seed YAML (below)
├── drizzle/                # migrations
├── scripts/
│   ├── seed.ts             # YAML + text → Postgres
│   └── enrich.ts           # fetch audio URLs / timings
└── package.json
```

### Seed data (`data/`)
| File | Contents | Source |
|------|----------|--------|
| `surahs.yaml` | 114 surahs: names, revelation, order, counts, page | research + Quran.com |
| `divisions.yaml` | juzʾ/ḥizb/rubʿ/manzil/rukūʿ boundaries | research (Wikipedia juz) |
| `qiraat.yaml` | 10 imāms → 20 riwāyāt, regions, rank | qirāʾāt research |
| `reciters.yaml` | curated set: golden generation + contemporary, tagged | reciters research |
| `themes.yaml` | theme taxonomy + surah→theme mappings | deep-research synthesis |
| `tajwid-rules.yaml` | rule set by category, primer links | tajwīd research |
| `calendar-customs.yaml` | Friday, Ramaḍān, prayer-time, manzil triggers | calendar research |
| Āyah text/translation | via API at seed time, cached | Quran.com / Al Quran Cloud |

---

## 7. Design System

Same primitives as dkw: **Radix UI** (headless), **Lucide** icons, CSS transitions, **React Query**, **URL-driven state**. Token prefix `--tlw-*`.

### Illuminated-muṣḥaf tokens (starting palette — refine in a DESIGN doc)
| Token | Value | Note |
|-------|-------|------|
| `--tlw-paper` | warm off-white | aged rag paper ground |
| `--tlw-ink` | near-black warm | body text |
| `--tlw-rubric` | deep red | section markers, emphasis (rubrication) |
| `--tlw-gold` | muted gold | juzʾ/ḥizb roundels, ornament |
| `--tlw-lapis` | deep blue | secondary ornament accent |

### Typography
- **Arabic**: a Qur'anic-grade face — KFGQPC Uthmanic / Amiri Quran — RTL, generous line-height for diacritics.
- **Latin**: a bookish serif (EB Garamond family, as dkw) for the scholarly register.
- Full RTL/LTR bidirectional handling is a first-class concern (dkw was LTR-only — this is net-new work).

---

## 8. State Management
| Concern | Strategy |
|---------|----------|
| Server data (surahs, calendar, reciters) | React Query |
| Audio playback (current reciter, position) | local state + `tlw-` localStorage for last reciter |
| Reading selection (Ḥafṣ/Warsh) | URL param + localStorage default; phase 2 |
| Khatm progress (guest) | localStorage; DB when authed (phase 3) |
| UI (active view, tajwīd toggle) | URL + minimal local state |

---

## 9. Build Phases
| Phase | Scope |
|-------|-------|
| **1 — Core** | Text spine (Ḥafṣ), 114 surahs, divisions, calendar engine, Today + Muṣḥaf + SurahDetail, one reciter set with chapter audio |
| **2 — Depth** | Reciters journey, Themes journey, tajwīd layer (highlighting + primer), verse-timing highlight, alternate readings (Warsh/Qālūn) |
| **3 — Users** | Auth, bookmarks/heard/khatm persistence, profiles |

---

## 10. Decisions

### Resolved
| Question | Choice | Rationale |
|----------|--------|-----------|
| Stack | Next.js App Router + Drizzle/Postgres + Radix + YAML seed | Proven on dkw; reuse the muscle memory |
| Text spine | Uthmānic rasm keyed by `(surah,ayah)`, readings layered on top | Research's stable-core model |
| Tajwīd | Cross-cutting layer, not a tab; primer in Reference | Brief decision |
| Bottom nav | Today · Muṣḥaf · Reciters · Themes | Calendar spine + three journeys |
| Reciter↔riwāyah | One riwāyah per reciter (FK) | Matches real-world; multi is rare |
| **D1** — v1 reading scope | **Ḥafṣ-only, schema-ready for more** | Full multi-reading text is a big data lift; ship the spine, prove it, layer Warsh in phase 2 |
| **D2** — audio granularity | **Chapter-level MP3 in v1**, verse timing in phase 2 | Timing data uneven across sources; chapter playback works everywhere |
| **D3** — Hijri engine | **Library**, and *surface* the ±1-day sighting variance | Moon-sighting is real; a scholarly survey admits it rather than faking precision |
| **D4** — āyah text source | **Quran.com API** (text + translation + word data) | Richest source; verify redistribution licensing at seed time |
| **D5** — themes | **Hand-curate a small high-value set** from the research now | Editorial quality over coverage for v1; derive from tafsīr later |

---

*Contract agreed. Scaffolding.*
