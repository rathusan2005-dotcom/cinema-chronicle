# 🗺️ Cinema Chronicle — Active Roadmap

## 🚀 Phase 1: Repository Setup & Mobile PWA Pipeline
- [x] **GitHub Remote Connection**: Link local repo to GitHub (`rathusan2005-dotcom/cinema-chronicle`) & push `main`.
- [x] **Vercel Continuous Deployment**: Wire GitHub repo to Vercel for continuous deployment to mobile (Live at cinema-chronicle-brown.vercel.app).
- [x] **iPhone PWA Meta & Branding**: Update `index.html` and `package.json` for seamless iOS "Add to Home Screen" launch.
- [x] **Clean Build Verification**: Ensure zero-error Vite build pipeline (`npm run build`).

## 📥 Phase 2: Letterboxd Parser & Local Ingestion Engine (v0.2.0 BETA)
- [x] **Raw Letterboxd Export Migration**: Organized Rath's archive into `data/rath/` and Naadia's archive into `data/naadia/`.
- [x] **Letterboxd Multi-File CSV Parser**: Reconciles `diary.csv` (480 logs), `reviews.csv` (287 essays), `ratings.csv` (430 ratings), `watched.csv` (477 films), `likes/films.csv` (133 ❤️), `lists/*.csv` (5 personal lists), `comments.csv` (754 comments), and `watchlist.csv` (233 films).
- [x] **100% Film Metadata Enrichment**: Mapped all 477 watched films with exact Director, Language, Cinema Movement, and Runtime.
- [x] **Client-Side IndexedDB Storage**: Persists custom records, theme preference, and 2026 retrospective liner notes locally.

## 🎞️ Phase 3: The 5 Core Visualizations (v0.2.0 BETA)
- [x] **The River of Cinema (Streamgraph)**: Symmetric silhouette streamgraph tracking 8 Cinema Movements, 5 Balanced Streams, 3 Macro Streams, and Release Decades across 2021–2026 + Top 4 Patron Saints & 4 Emergent Life Chapters.
- [x] **The Review Ledger**: Criterion Reading Room for Rath's 287 written reviews (550KB prose), 19 custom diary tags (`fav review`, `journal 📝`, `made me cry`, `comfort movie 🍿🤗`, `literally me`, etc.), 5 Curated Lists (`grieving`, `movies that make me feel something`, `ssd movies`, `review backlog`), and 754 Comments.
- [x] **The Rabbit Hole (Director & Auteur Dossiers)**: Gateway Spark vs Crown Opus, Binge Velocity Score, and chronological screening logs across all directors.
- [x] **The Rewatch Sanctuary**: Dedicated 11-Screening *La La Land* Odyssey timeline (2022–2026) + multi-screening review comparator across all comfort rewatches.
- [x] **The Velocity Lens**: Multi-scale Year ➔ Month ➔ Screening scrubber, Single-Day Double/Triple Feature detector (excluding pre-Oct 2022 IMDb backfill), and Social Companion breakdown (`With Niko / Niki` 83 logs, `delsya`, `nadu !`).
- [x] **Rewatch Sanctuary**: Duology exhibits (*SSE*, *Bāhubali*), binge runs vs universe arcs, childhood revivals, and Vaanu's *Aftersun* memorial & *grieving* list.
- [x] **Cinephile Psychoanalysis Engine**: Deep psychological mirrors across Auteurs, the Sacred 5★ Rating Curve, and Year-by-Year Cadence (2024 torrent, 2025 peak, 2026 rest).
- [x] **Review Lexicon Cloud (Emotional Word Bank)**: Dynamic word frequency cloud with emphatic elongation normalization (`CINEMAAA` -> `cinema`), stopword filtering, 5 emotional palettes, and live 1-click review filtering.

## 🎨 Phase 4: Mobbin UX Architecture & Interactive Polish (v0.4.0 BETA)
- [x] **Airbnb Interactive Rating Histogram Scrubber**: Dual-handled star range scrubber with active bar gold glow, live review counter, and quick preset filters.
- [x] **Unsplash Inline Director Sparklines & Film Chips**: SVG watch trajectory curves and micro filmography chips linking directly to reviews in *The Rabbit Hole*.
- [x] **Instrument Editorial Breadcrumb Capsules**: Analog Criterion/gallery masthead capsules tracking active navigation across desktop and mobile.
- [x] **Universe Mobile Dock & Tactile Touch**: Spring-press navigation dock with safe-area spacing and iOS 44px ergonomic targets for iPhone 16 Pro.
- [ ] **Poster Artwork / Visual Stills Integration**: Optional client-side TMDB/Letterboxd poster artwork fetcher or custom still cards.

## 💞 Phase 5: Dual-Archive Architecture & Partner Mode (v1.0.0 BETA)
- [x] **Dual-Profile Archive Engine (`ArchiveProfileBundle`)**: Pre-baked Naadia's (`@naadia_777`) complete archive (723 films, 345 diary logs, 170 reviews, 2,487 watchlist, `Mani Ratnam Ranked`) with 100% verified metadata enrichment and year-qualified remake disambiguation.
- [x] **Liquid-Glass Profile Switcher & Deep Links**: 1-tap `Rath 🐅` | `Naadia ✨` header switcher with `localStorage` + `?profile=naadia` URL support and per-profile IndexedDB persistence.
- [x] **Handcrafted Partner Autobiography & Exhibits**: Naadia's 4 diary eras, Top 4 Patron Saints, *Bones and All* Crown Odyssey, Reflective Journal Anthology + `Mani Ratnam Ranked` showcase, 6 Vulnerability Milestones, 12 Director Dossiers, 8 Series/Universe Arcs, and Companion/Marathon Velocity Lens.
- [x] **"Us <3" Love-Letter Comparison Mode (`v2.0.0 BETA`)**: Hidden 2-question `Us Unlock` quiz behind Naadia's `♡`, `Noir Rose` pink-and-black theme, verbatim First Comment thread, Shared Nights + Game of Thrones S1–4 Off-Letterboxd Memory, Love-Letter Recs, Parallel Canon + Sync %, Letters in the Margins, Split Cards (all 189 shared films), and Date-Night Picker roulette.
