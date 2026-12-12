import { FilmRecord, WatchlistRecord, CommentRecord } from '../types';
import { RATH_ARCHIVE_BUNDLE, NAADIA_ARCHIVE_BUNDLE } from './profiles';

export interface DualFilmEntry {
  key: string; // Title::Year
  title: string;
  year: number;
  director: string;
  language: string;
  movement: string;
  runtimeMinutes: number;
  rathRating: number | null;
  naadiaRating: number | null;
  ratingDelta: number | null; // Math.abs(rath - naadia)
  rathLogs: FilmRecord[];
  naadiaLogs: FilmRecord[];
  rathLatestReview: string;
  naadiaLatestReview: string;
  rathLatestDate: string;
  naadiaLatestDate: string;
  isSharedNight: boolean;
  isLoveLetterRec: boolean;
  isUnanimousFive: boolean;
  isSharedHigh: boolean;
  isSameDayWatch: boolean;
}

export interface PickerFilm {
  key: string;
  title: string;
  year: number;
  director: string;
  language: string;
  movement: string;
  mood: 'cozy' | 'heartbreak' | 'thriller' | 'mass';
  pool: 'both_watchlist' | 'show_her' | 'put_me_on';
  rating?: number | null;
  reviewSnippet?: string;
  uri?: string;
}

export interface RawMarginComment {
  id: string;
  sender: 'rath' | 'naadia';
  date: string;
  comment: string;
  contentUrl: string;
}

export interface UsAnalyticsSummary {
  sharedFilms: DualFilmEntry[];
  sharedNights: DualFilmEntry[];
  loveLetterRecs: DualFilmEntry[];
  unanimousFives: DualFilmEntry[];
  sharedHighs: DualFilmEntry[];
  sameDayWatches: DualFilmEntry[];
  spicySplits: DualFilmEntry[];
  bothReviewed: DualFilmEntry[];
  syncPct: number;
  coRatedCount: number;
  avgRatingDiff: number;
  rathAvgOnShared: number;
  naadiaAvgOnShared: number;
  harsherCritic: 'rath' | 'naadia' | 'tie';
  syncCaption: string;
  pickerPools: {
    bothWatchlist: PickerFilm[];
    showHer: PickerFilm[];
    putMeOn: PickerFilm[];
  };
  allMarginComments: RawMarginComment[];
}

function makeFilmKey(title: string, year: number): string {
  return `${title.trim().toLowerCase()}::${year}`;
}

export function mapMovementToMood(movement: string): PickerFilm['mood'] {
  const m = movement.toLowerCase();
  if (m.includes('animation') || m.includes('whimsy')) return 'cozy';
  if (m.includes('romance') || m.includes('heartbreak') || m.includes('south indian')) return 'heartbreak';
  if (m.includes('prestige') || m.includes('new wave') || m.includes('thriller')) return 'thriller';
  return 'mass';
}

function getLatestRating(logs: FilmRecord[]): number | null {
  const sorted = [...logs].sort(
    (a, b) =>
      (b.isDiaryLogged ? 1 : 0) - (a.isDiaryLogged ? 1 : 0) ||
      b.watchedDate.localeCompare(a.watchedDate)
  );
  for (const l of sorted) {
    if (l.rating !== null) return l.rating;
  }
  return null;
}

function getBestReview(logs: FilmRecord[]): { text: string; date: string } {
  const sorted = [...logs].sort((a, b) => b.watchedDate.localeCompare(a.watchedDate));
  const withReview = sorted.filter((l) => l.review && l.review.trim().length > 0);
  if (withReview.length > 0) {
    // Prefer latest review, or longest if same day
    return { text: withReview[0].review, date: withReview[0].watchedDate };
  }
  return { text: '', date: sorted[0]?.watchedDate || '' };
}

export function computeUsAnalytics(): UsAnalyticsSummary {
  const rathRecords = RATH_ARCHIVE_BUNDLE.records;
  const naadiaRecords = NAADIA_ARCHIVE_BUNDLE.records;

  const rathMap = new Map<string, FilmRecord[]>();
  rathRecords.forEach((r) => {
    const k = makeFilmKey(r.title, r.releaseYear);
    const list = rathMap.get(k) || [];
    list.push(r);
    rathMap.set(k, list);
  });

  const naadiaMap = new Map<string, FilmRecord[]>();
  naadiaRecords.forEach((r) => {
    const k = makeFilmKey(r.title, r.releaseYear);
    const list = naadiaMap.get(k) || [];
    list.push(r);
    naadiaMap.set(k, list);
  });

  // Shared Night keys: explicitly watched together
  const sharedNightKeys = new Set([
    makeFilmKey('La La Land', 2016),
    makeFilmKey('The Conjuring', 2013)
  ]);

  const sharedFilms: DualFilmEntry[] = [];
  const allKeys = new Set([...rathMap.keys(), ...naadiaMap.keys()]);

  allKeys.forEach((key) => {
    const rLogs = rathMap.get(key) || [];
    const nLogs = naadiaMap.get(key) || [];

    const hasNaduTag = rLogs.some((l) => l.tags.some((t) => t.toLowerCase().includes('nadu')));
    const isSharedNight = sharedNightKeys.has(key);

    // Include in sharedFilms if both watched it (or if tagged nadu !)
    if (rLogs.length === 0 || (nLogs.length === 0 && !hasNaduTag)) return;

    const sample = rLogs[0] || nLogs[0];
    const rRating = getLatestRating(rLogs);
    const nRating = getLatestRating(nLogs);
    const delta =
      rRating !== null && nRating !== null
        ? Number(Math.abs(rRating - nRating).toFixed(2))
        : null;

    const rBest = getBestReview(rLogs);
    const nBest = getBestReview(nLogs);

    // Same-day organic watch check (excluding backfill logs)
    const rOrganicDates = new Set(
      rLogs.filter((l) => l.isDiaryLogged && !l.isImdbBackfill).map((l) => l.watchedDate)
    );
    const isSameDayWatch = nLogs.some(
      (l) => l.isDiaryLogged && !l.isImdbBackfill && rOrganicDates.has(l.watchedDate)
    );

    const isLoveLetterRec = hasNaduTag && !isSharedNight;
    const isUnanimousFive = rRating === 5 && nRating === 5;
    const isSharedHigh =
      rRating !== null && nRating !== null && rRating >= 4.5 && nRating >= 4.5;

    sharedFilms.push({
      key,
      title: sample.title,
      year: sample.releaseYear,
      director: sample.director,
      language: sample.language,
      movement: sample.movement,
      runtimeMinutes: sample.runtimeMinutes,
      rathRating: rRating,
      naadiaRating: nRating,
      ratingDelta: delta,
      rathLogs: [...rLogs].sort((a, b) => b.watchedDate.localeCompare(a.watchedDate)),
      naadiaLogs: [...nLogs].sort((a, b) => b.watchedDate.localeCompare(a.watchedDate)),
      rathLatestReview: rBest.text,
      naadiaLatestReview: nBest.text,
      rathLatestDate: rBest.date,
      naadiaLatestDate: nBest.date,
      isSharedNight,
      isLoveLetterRec,
      isUnanimousFive,
      isSharedHigh,
      isSameDayWatch
    });
  });

  // Only films both actually watched for overlap stats
  const bothWatched = sharedFilms.filter(
    (f) => f.rathLogs.length > 0 && f.naadiaLogs.length > 0
  );
  const coRated = bothWatched.filter((f) => f.ratingDelta !== null);
  const avgDiff =
    coRated.length > 0
      ? coRated.reduce((s, f) => s + (f.ratingDelta || 0), 0) / coRated.length
      : 0;
  // Sync %: 100% when avgDiff = 0, scaled cleanly across 4.5-star range (gentle, intuitive)
  const syncPct = Math.max(55, Math.min(99, Math.round((1 - avgDiff / 3.5) * 100)));

  const rathAvgOnShared =
    coRated.length > 0
      ? Number(
          (coRated.reduce((s, f) => s + (f.rathRating || 0), 0) / coRated.length).toFixed(2)
        )
      : 0;
  const naadiaAvgOnShared =
    coRated.length > 0
      ? Number(
          (coRated.reduce((s, f) => s + (f.naadiaRating || 0), 0) / coRated.length).toFixed(2)
        )
      : 0;

  const harsherCritic: 'rath' | 'naadia' | 'tie' =
    Math.abs(rathAvgOnShared - naadiaAvgOnShared) < 0.05
      ? 'tie'
      : naadiaAvgOnShared < rathAvgOnShared
      ? 'naadia'
      : 'rath';

  const unanimousFives = bothWatched
    .filter((f) => f.isUnanimousFive)
    .sort((a, b) => a.title.localeCompare(b.title));

  const sharedHighs = bothWatched
    .filter((f) => f.isSharedHigh)
    .sort(
      (a, b) =>
        (b.rathRating || 0) +
        (b.naadiaRating || 0) -
        ((a.rathRating || 0) + (a.naadiaRating || 0))
    );

  const spicySplits = [...coRated]
    .filter((f) => (f.ratingDelta || 0) >= 1.5)
    .sort((a, b) => (b.ratingDelta || 0) - (a.ratingDelta || 0));

  const topFight = spicySplits[0];
  const syncCaption = topFight
    ? `you two agree on ${unanimousFives.length} unanimous five-stars, share ${sharedHighs.length} favourites, and playfully fight over ${topFight.title} (${topFight.rathRating}★ vs ${topFight.naadiaRating}★)`
    : `you two agree on ${unanimousFives.length} unanimous five-stars and share ${sharedHighs.length} all-time favourites`;

  const sharedNights = sharedFilms
    .filter((f) => f.isSharedNight)
    .sort((a, b) => (a.title === 'La La Land' ? -1 : b.title === 'La La Land' ? 1 : 0));

  const loveLetterRecs = sharedFilms
    .filter((f) => f.isLoveLetterRec)
    .sort((a, b) => b.rathLatestDate.localeCompare(a.rathLatestDate));

  const sameDayWatches = bothWatched.filter((f) => f.isSameDayWatch);

  const bothReviewed = bothWatched
    .filter((f) => f.rathLatestReview.length > 0 && f.naadiaLatestReview.length > 0)
    .sort(
      (a, b) =>
        b.rathLatestReview.length +
        b.naadiaLatestReview.length -
        (a.rathLatestReview.length + a.naadiaLatestReview.length)
    );

  // Date-Night Picker Pools
  const naadiaWlMap = new Map<string, WatchlistRecord>();
  NAADIA_ARCHIVE_BUNDLE.watchlist.forEach((w) => {
    naadiaWlMap.set(makeFilmKey(w.title, w.year), w);
  });

  const bothWatchlist: PickerFilm[] = [];
  const seenWl = new Set<string>();
  RATH_ARCHIVE_BUNDLE.watchlist.forEach((w) => {
    const k = makeFilmKey(w.title, w.year);
    if (naadiaWlMap.has(k) && !seenWl.has(k) && !rathMap.has(k) && !naadiaMap.has(k)) {
      seenWl.add(k);
      bothWatchlist.push({
        key: k,
        title: w.title,
        year: w.year,
        director: w.director,
        language: w.language,
        movement: w.movement,
        mood: mapMovementToMood(w.movement),
        pool: 'both_watchlist',
        uri: w.uri
      });
    }
  });

  // Show Her My Heart: Rath's 4.5★+ films Naadia hasn't seen
  const showHer: PickerFilm[] = [];
  rathMap.forEach((logs, k) => {
    if (naadiaMap.has(k)) return;
    const rat = getLatestRating(logs);
    if (rat === null || rat < 4.5) return;
    const s = logs[0];
    const best = getBestReview(logs);
    showHer.push({
      key: k,
      title: s.title,
      year: s.releaseYear,
      director: s.director,
      language: s.language,
      movement: s.movement,
      mood: mapMovementToMood(s.movement),
      pool: 'show_her',
      rating: rat,
      reviewSnippet: best.text ? best.text.slice(0, 140) : undefined,
      uri: s.letterboxdUri
    });
  });
  showHer.sort((a, b) => (b.rating || 0) - (a.rating || 0) || a.title.localeCompare(b.title));

  // Let Her Put Me On: Naadia's 4.5★+ films Rath hasn't seen
  const putMeOn: PickerFilm[] = [];
  naadiaMap.forEach((logs, k) => {
    if (rathMap.has(k)) return;
    const rat = getLatestRating(logs);
    if (rat === null || rat < 4.5) return;
    const s = logs[0];
    const best = getBestReview(logs);
    putMeOn.push({
      key: k,
      title: s.title,
      year: s.releaseYear,
      director: s.director,
      language: s.language,
      movement: s.movement,
      mood: mapMovementToMood(s.movement),
      pool: 'put_me_on',
      rating: rat,
      reviewSnippet: best.text ? best.text.slice(0, 140) : undefined,
      uri: s.letterboxdUri
    });
  });
  putMeOn.sort((a, b) => (b.rating || 0) - (a.rating || 0) || a.title.localeCompare(b.title));

  // All unfiltered margin comments mentioning each other
  const isRathAboutNadu = (c: CommentRecord) =>
    /\b(nadu|nads|naadia|chellamma)\b/i.test(c.comment) ||
    c.contentUrl === 'https://boxd.it/8K4znP';
  const isNaadiaAboutRath = (c: CommentRecord) =>
    /\b(rath|rathu)\b/i.test(c.comment) || c.contentUrl === 'https://boxd.it/8K4znP';

  const allMarginComments: RawMarginComment[] = [
    ...RATH_ARCHIVE_BUNDLE.comments
      .filter(isRathAboutNadu)
      .map((c) => ({
        id: c.id,
        sender: 'rath' as const,
        date: c.date,
        comment: c.comment,
        contentUrl: c.contentUrl
      })),
    ...NAADIA_ARCHIVE_BUNDLE.comments
      .filter(isNaadiaAboutRath)
      .map((c) => ({
        id: c.id,
        sender: 'naadia' as const,
        date: c.date,
        comment: c.comment,
        contentUrl: c.contentUrl
      }))
  ].sort((a, b) => a.date.localeCompare(b.date));

  return {
    sharedFilms: bothWatched.sort(
      (a, b) =>
        (b.rathRating || 0) +
        (b.naadiaRating || 0) -
        ((a.rathRating || 0) + (a.naadiaRating || 0))
    ),
    sharedNights,
    loveLetterRecs,
    unanimousFives,
    sharedHighs,
    sameDayWatches,
    spicySplits,
    bothReviewed,
    syncPct,
    coRatedCount: coRated.length,
    avgRatingDiff: Number(avgDiff.toFixed(2)),
    rathAvgOnShared,
    naadiaAvgOnShared,
    harsherCritic,
    syncCaption,
    pickerPools: {
      bothWatchlist,
      showHer,
      putMeOn
    },
    allMarginComments
  };
}
