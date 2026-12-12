# 🎬 Cinema Chronicle — Status & Fast Handoff

- **Active Version**: `v2.0.0 BETA` (*The Us <3 Love-Letter Edition*) — source of truth in `src/version.ts`
- **Live Deploy**: Vercel continuous deploy on push to `origin/main` (`cinema-chronicle-brown.vercel.app`)
- **Direct Links**: Default opens `@rathhh`; `?profile=naadia` opens directly into Naadia (`@naadia_777`). No URL bypass for `Us <3` — unlocked via the pulsing `♡` next to `@naadia_777` after answering the 2-question quiz.

## Current Architecture
- **3 Vault Modes (`src/App.tsx`, `src/components/Navbar.tsx`)**: `Rath 🐅`, `Naadia ✨`, and hidden `Us <3` (revealed in switcher once unlocked via `UsUnlockModal.tsx` and persisted in `localStorage` under `cinema_chronicle_us_unlocked`).
- **Themes (`src/index.css`)**: `Noir Rose` (pink-and-black, replaces OLED in solo modes & permanent in `Us <3`) and `35mm` (warm Criterion).
- **Us <3 Engine (`src/lib/usAnalytics.ts`, `src/lib/usContent.ts`, `src/components/us/`)**: 7 intimate chapters (First Comment thread, Shared Nights + GoT S1–4 card, Love-Letter Recs, Parallel Canon + Sync %, Letters in the Margins, Split Cards, Date-Night Picker). All personal drafts editable in `src/lib/usContent.ts`.
- **Domain Glossary**: Canonical terms in `GLOSSARY.md`.

## Next Planned Milestone
- [ ] **Personal Copy Polish**: Rath to customize the draft lines in `src/lib/usContent.ts` (Game of Thrones details, "how we grew", closing love note).
- [ ] **Poster Artwork / Visual Stills Integration**: Optional visual stills or posters.
