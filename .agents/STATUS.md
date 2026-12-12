# 🎬 Cinema Chronicle — Status & Fast Handoff

- **Active Version**: `v1.0.0 BETA` (*The Dual-Archive Edition*) — source of truth in `src/version.ts`
- **Live Deploy**: Vercel continuous deploy on push to `origin/main` (`cinema-chronicle-brown.vercel.app`)
- **Direct Links**: Default opens `@rathhh`; append `?profile=naadia` to open directly into Naadia (`@naadia_777`).

## Current Architecture
- **Dual-Profile Engine (`src/lib/profiles.ts`)**: Typed `ArchiveProfileBundle` powers both Rath (`src/lib/letterboxdArchive.ts`) and Naadia (`src/lib/naadiaArchiveData.ts` + `src/lib/naadiaMetadata.ts`).
- **Raw Data Folders**: `data/rath/` (477 films, 287 reviews) and `data/naadia/` (723 films, 345 diary logs, 170 reviews, 2,487 watchlist, `mani-ratnam-ranked.csv`).
- **Metadata Enrichment**: 100% coverage across both archives (~1,010 films with verified director/language/movement/runtime + `Title::Year` remake overrides).
- **Persistence (`src/lib/storage.ts`)**: Active profile persisted in `localStorage` (`cinema_chronicle_active_profile`); custom CSV overrides stored per-profile in IndexedDB.

## Next Planned Milestone
- [ ] **"Us / Double Feature" Comparison Tab**: Shared Canon overlap, Taste Compatibility score, Soulmate 5★ agreements vs. Spicy Disagreements (side-by-side reviews), Blindspot Exchange, and Shared Watchlist Date-Night Picker.
- [ ] **Poster Artwork / Visual Stills Integration**: Optional visual stills or posters.
