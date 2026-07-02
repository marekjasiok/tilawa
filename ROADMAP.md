# Tilawa — Roadmap

Living plan. Phases mirror `PROJECT.md §9`; this tracks actual progress and
what's queued. Checked = shipped.

---

## Phase 1 — Core reading experience  ·  *substantially done*

- [x] Brief + architecture contract (`CREATIVE-BRIEF.md`, `PROJECT.md`)
- [x] Next.js scaffold — four-tab shell, illuminated-muṣḥaf token palette
- [x] Hijri-aware calendar engine (Gregorian ↔ Hijri, custom resolution)
- [x] Calendar spine (`/`) — today's customs + rolling khatm schedule
      (past · today · upcoming), Hijri-led
- [x] Text spine seeded — 114 sūrahs, 30 juzʾ, 6,236 verses (Quran.com → YAML)
- [x] Muṣḥaf navigator — surah grid, Makkī/Madanī filter, juzʾ detail
- [x] Surah reading view — Uthmānī + translation + transliteration per āyah
- [x] Chapter-audio player — 10 reciters grouped by style, seekable, sticky
- [x] Typography — Newsreader (prose) · Roboto (UI) · Amiri / Amiri Quran (Arabic)
- [ ] ḥizb / rubʿ / manzil / rukūʿ division layers (only juzʾ seeded so far)
- [ ] Search (top-bar affordance is a placeholder)

## Phase 2 — Depth & the other journeys

- [ ] **Reciters journey** (`/reciter`) — browse by school (Egyptian golden
      generation / Gulf) and style; reciter detail pages, bios
- [ ] **Themes journey** (`/theme`) — the Discover analog: Makkī/Madanī, mood,
      subject; hand-curated theme tags on sūrahs
- [ ] **Tajwīd layer** — rule highlighting on āyāt, deep-linking into a
      Reference primer (cross-cutting, not a tab)
- [ ] **Verse-timing read-along** — sync āyah/transliteration highlight to
      playback (Quran.com per-āyah timing) — pairs with the transliteration aid
- [ ] Alternate readings — Warsh / Qālūn (schema ready; text is the lift)

## Phase 3 — Users, prose, personalisation

- [ ] **Novice prose overviews** — thorough explainers for newcomers: what a
      khatm is, the tawqīfī/ijtihādī distinction, the moon-sighting nuance,
      qirāʾāt, tajwīd primer. Reference area, off the main nav.
- [ ] **Date / convention selector** — let users set the effective Hijri date
      (Umm al-Qurā / global sighting / local); re-anchors the whole schedule.
      The moon-sighting explainer becomes its tap-through context.
- [ ] **Manzil** — the weekly 7-day cycle as an alternate schedule in Muṣḥaf
- [ ] **User-anchored khatm** — pick your own start, track progress/completion
- [ ] Auth + persistence (bookmarks, heard, khatm progress) — Postgres via the
      staged Drizzle config; guest state in `tlw-` localStorage until then
- [ ] Glossary — tap-away definitions for the diacritic terms

## Someday / ideas

- [ ] Full month calendar grid view (vs. the current rolling window)
- [ ] Sūrah-opening illuminated cartouche (the calligraphic bismillah / kashida
      idea, done properly as ornament/SVG)
- [ ] Maqām annotations on reciters
- [ ] Offline / PWA caching of text + chosen reciter

---

## Known notes / debts

- Reference data is generated — regenerate via `npm run seed:data`, don't
  hand-edit `data/`.
- Reciter roster is HEAD-checked at seed time; two API entries were dropped
  (Minshawi mujawwad 404s on host; "Tablawi" served a different qārī).
- The Hijri schedule is *one* customary reckoning (tabular Umm al-Qurā), not a
  fixed lectionary — the date selector (phase 3) will make that explicit.
- `tilawa` is its own git repo (1-repo-per-project), separate from the workspace
  root repo.

## Open question — UI primitives (YAGNI, revisit only when needed)

We use **zero** component libraries so far — plain elements have carried every
surface (scrim modal, native `<select>`, native `<input type=range>`). The
PROJECT.md contract inherited dkw's "Radix UI" section, but we haven't needed
it. Decide *per component, when the need is real* — maybe, maybe not:

- **About / Search modals** → prefer the native **`<dialog>` element**
  (`showModal()` gives focus-trap, focus-return, Escape, `::backdrop` free —
  fixes the current hand-rolled overlay's focus-trap gap, zero deps).
- **Tajwīd / glossary definition popovers** (phase 2/3) → the only place
  positioning gets fiddly. Reach for the native **Popover API + CSS anchor
  positioning** (dependency-free, but check browser support then), or
  **Floating UI** (tiny, just the placement math) as the targeted fallback.
- **Radix / React Aria / Ark / Headless UI** → only if we ever want a *family*
  of complex widgets. A reading/audio study app probably never does.
