import React, { useMemo, useState } from 'react';
import { DualFilmEntry } from '../../lib/usAnalytics';
import { Search, Flame, Crown, MessageCircleHeart, Film, ChevronDown, ChevronUp } from 'lucide-react';

interface SplitCardsSectionProps {
  sharedFilms: DualFilmEntry[];
  sharedHighs: DualFilmEntry[];
  spicySplits: DualFilmEntry[];
  bothReviewed: DualFilmEntry[];
}

export const SplitCardsSection: React.FC<SplitCardsSectionProps> = ({
  sharedFilms,
  sharedHighs,
  spicySplits,
  bothReviewed
}) => {
  const [filter, setFilter] = useState<'canon' | 'spicy' | 'reviewed' | 'all'>('canon');
  const [query, setQuery] = useState<string>('');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set());

  const toggleExpand = (k: string) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const list = useMemo(() => {
    const base =
      filter === 'canon'
        ? sharedHighs
        : filter === 'spicy'
        ? spicySplits
        : filter === 'reviewed'
        ? bothReviewed
        : sharedFilms;

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        f.director.toLowerCase().includes(q) ||
        f.rathLatestReview.toLowerCase().includes(q) ||
        f.naadiaLatestReview.toLowerCase().includes(q)
    );
  }, [filter, query, sharedHighs, spicySplits, bothReviewed, sharedFilms]);

  const visible = showAll ? list : list.slice(0, 12);

  return (
    <section id="us-splits" className="us-plate rounded-3xl p-5 sm:p-8 space-y-6 scroll-mt-28">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="font-tabular text-[11px] uppercase tracking-[0.2em] text-pink-400 mb-1.5">
            VI · Split Cards — His vs. Hers Side-by-Side
          </p>
          <h3 className="font-semibold tracking-tight text-2xl sm:text-4xl text-pink-50 tracking-tight">
            Same Movie, Two Hearts (Unfiltered)
          </h3>
          <p className="text-xs sm:text-sm text-pink-200/75 mt-1 max-w-2xl">
            Every rating, every spicy disagreement, and both full unedited reviews placed side-by-side — zero censoring, full chaos and tenderness intact.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-black/50 p-1.5 rounded-2xl border border-pink-400/20">
          {[
            { id: 'canon' as const, label: `👑 Canon (${sharedHighs.length})` },
            { id: 'spicy' as const, label: `🔥 Spicy Splits (${spicySplits.length})` },
            { id: 'reviewed' as const, label: `💌 Both Reviewed (${bothReviewed.length})` },
            { id: 'all' as const, label: `🎞️ All Shared (${sharedFilms.length})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setFilter(tab.id);
                setShowAll(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                filter === tab.id
                  ? 'bg-pink-500/25 text-pink-50 border border-pink-400/45 shadow-sm'
                  : 'text-pink-200/60 hover:text-pink-100 border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-pink-300/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search shared films, directors, or review lines..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-black/55 border border-pink-400/20 focus:border-pink-400/60 text-xs sm:text-sm text-pink-50 placeholder:text-pink-200/35 outline-none"
        />
      </div>

      {/* Cards Grid */}
      {visible.length === 0 ? (
        <div className="p-8 rounded-2xl bg-black/40 border border-pink-400/15 text-center text-xs text-pink-200/60">
          No shared films match that filter right now.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {visible.map((film) => {
            const isExpanded = expandedKeys.has(film.key);
            const hasLongReview =
              film.rathLatestReview.length > 220 || film.naadiaLatestReview.length > 220;

            return (
              <article
                key={film.key}
                className="p-5 rounded-2xl bg-black/45 border border-pink-400/20 hover:border-pink-400/40 transition-all flex flex-col justify-between space-y-4"
              >
                {/* Film Header */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-pink-400/15">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap mb-1">
                      {film.isSharedNight && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-tabular uppercase bg-pink-500/25 text-pink-200 border border-pink-400/40">
                          Shared Night
                        </span>
                      )}
                      {film.isLoveLetterRec && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-tabular uppercase bg-rose-500/20 text-rose-200 border border-rose-400/35">
                          Love-Letter Rec
                        </span>
                      )}
                      {film.isUnanimousFive && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-tabular uppercase bg-amber-500/20 text-amber-200 border border-amber-400/35">
                          Unanimous 5★
                        </span>
                      )}
                      {film.ratingDelta !== null && film.ratingDelta >= 1.5 && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-tabular uppercase bg-orange-500/20 text-orange-200 border border-orange-400/35">
                          Δ {film.ratingDelta}★ Split
                        </span>
                      )}
                    </div>

                    <h4 className="font-semibold tracking-tight text-xl text-pink-50 leading-snug">
                      {film.title}{' '}
                      <span className="font-tabular text-xs text-pink-200/50">({film.year})</span>
                    </h4>
                    <p className="text-[11px] text-pink-200/60 mt-0.5">
                      {film.director} · {film.language}
                    </p>
                  </div>

                  {/* Dual Rating Pill */}
                  <div className="flex items-center gap-2 shrink-0 font-tabular text-xs bg-black/60 px-3 py-1.5 rounded-xl border border-pink-400/20">
                    <span className="text-amber-300">
                      🐅 {film.rathRating !== null ? `${film.rathRating}★` : '—'}
                    </span>
                    <span className="text-pink-400/40">|</span>
                    <span className="text-pink-300">
                      ✨ {film.naadiaRating !== null ? `${film.naadiaRating}★` : '—'}
                    </span>
                  </div>
                </div>

                {/* His vs Hers Review Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Rath Column */}
                  <div className="p-3.5 rounded-xl bg-amber-500/[0.04] border border-amber-400/15 space-y-1.5">
                    <div className="flex items-center justify-between font-tabular text-[10px]">
                      <span className="text-amber-300 font-semibold">Rath 🐅</span>
                      <span className="text-pink-200/45">{film.rathLatestDate}</span>
                    </div>
                    {film.rathLatestReview ? (
                      <p
                        className={`text-xs text-pink-50/90 leading-relaxed whitespace-pre-line ${
                          !isExpanded ? 'line-clamp-4' : ''
                        }`}
                      >
                        {film.rathLatestReview}
                      </p>
                    ) : (
                      <p className="text-[11px] italic text-pink-200/40">
                        Logged silently ({film.rathRating !== null ? `${film.rathRating}★` : 'watched'}).
                      </p>
                    )}
                  </div>

                  {/* Naadia Column */}
                  <div className="p-3.5 rounded-xl bg-pink-500/[0.05] border border-pink-400/20 space-y-1.5">
                    <div className="flex items-center justify-between font-tabular text-[10px]">
                      <span className="text-pink-300 font-semibold">Naadia ✨</span>
                      <span className="text-pink-200/45">{film.naadiaLatestDate}</span>
                    </div>
                    {film.naadiaLatestReview ? (
                      <p
                        className={`text-xs text-pink-50/90 leading-relaxed whitespace-pre-line ${
                          !isExpanded ? 'line-clamp-4' : ''
                        }`}
                      >
                        {film.naadiaLatestReview}
                      </p>
                    ) : (
                      <p className="text-[11px] italic text-pink-200/40">
                        Logged silently ({film.naadiaRating !== null ? `${film.naadiaRating}★` : 'watched'}).
                      </p>
                    )}
                  </div>
                </div>

                {hasLongReview && (
                  <button
                    onClick={() => toggleExpand(film.key)}
                    className="self-end inline-flex items-center gap-1 font-tabular text-[11px] text-pink-300 hover:text-pink-200 cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        <span>Collapse reviews</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <span>Read full unfiltered reviews</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Show More */}
      {list.length > 12 && (
        <div className="flex justify-center pt-2">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-5 py-2.5 rounded-full bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/35 font-tabular text-xs text-pink-200 transition-all cursor-pointer"
          >
            {showAll ? 'Show Fewer Cards ↑' : `Show All ${list.length} Shared Films ↓`}
          </button>
        </div>
      )}
    </section>
  );
};
