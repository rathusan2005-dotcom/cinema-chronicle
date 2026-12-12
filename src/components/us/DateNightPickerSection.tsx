import React, { useMemo, useState } from 'react';
import { PickerFilm } from '../../lib/usAnalytics';
import { Shuffle, Sparkles, Heart, ExternalLink, Film } from 'lucide-react';

interface DateNightPickerSectionProps {
  bothWatchlist: PickerFilm[];
  showHer: PickerFilm[];
  putMeOn: PickerFilm[];
}

export const DateNightPickerSection: React.FC<DateNightPickerSectionProps> = ({
  bothWatchlist,
  showHer,
  putMeOn
}) => {
  const [pool, setPool] = useState<'both_watchlist' | 'show_her' | 'put_me_on'>('both_watchlist');
  const [mood, setMood] = useState<'all' | PickerFilm['mood']>('all');
  const [lang, setLang] = useState<'all' | 'Tamil' | 'Hindi' | 'English' | 'Other'>('all');
  const [spunPair, setSpunPair] = useState<PickerFilm[]>([]);

  const activeList = useMemo(() => {
    const src =
      pool === 'both_watchlist' ? bothWatchlist : pool === 'show_her' ? showHer : putMeOn;

    return src.filter((f) => {
      if (mood !== 'all' && f.mood !== mood) return false;
      if (lang !== 'all') {
        if (lang === 'Other') {
          if (['Tamil', 'Hindi', 'English'].includes(f.language)) return false;
        } else if (f.language !== lang) {
          return false;
        }
      }
      return true;
    });
  }, [pool, mood, lang, bothWatchlist, showHer, putMeOn]);

  const handleSpin = () => {
    if (activeList.length === 0) {
      setSpunPair([]);
      return;
    }
    const shuffled = [...activeList].sort(() => Math.random() - 0.5);
    setSpunPair(shuffled.slice(0, Math.min(2, shuffled.length)));
  };

  return (
    <section
      id="us-picker"
      className="us-plate rounded-3xl p-5 sm:p-8 space-y-6 border border-pink-400/25 scroll-mt-28"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="font-tabular text-[11px] uppercase tracking-[0.2em] text-pink-400 mb-1.5">
            VII · Date-Night Picker — What Are We Watching Tonight?
          </p>
          <h3 className="font-semibold tracking-tight text-2xl sm:text-4xl text-pink-50 tracking-tight">
            Spin Tonight’s Double Feature
          </h3>
          <p className="text-xs sm:text-sm text-pink-200/75 mt-1 max-w-2xl">
            Choose from the {bothWatchlist.length} films sitting on both watchlists, {showHer.length} of Rath’s 4.5★+ favourites Naadia hasn’t seen yet, or {putMeOn.length} of Naadia’s 4.5★+ gems Rath still needs to watch.
          </p>
        </div>

        <button
          onClick={handleSpin}
          disabled={activeList.length === 0}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-400 hover:to-rose-300 disabled:opacity-40 text-black font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all active:scale-[0.97] shadow-[0_10px_28px_rgba(244,114,182,0.3)] cursor-pointer self-start lg:self-auto"
        >
          <Shuffle className="w-4 h-4" />
          <span>Spin Tonight’s Double Feature</span>
        </button>
      </div>

      {/* Pool Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          {
            id: 'both_watchlist' as const,
            title: 'Both Want to Watch',
            sub: `${bothWatchlist.length} shared watchlist films`,
            emoji: '🍿'
          },
          {
            id: 'show_her' as const,
            title: 'Show Her My Heart',
            sub: `${showHer.length} Rath 4.5★+ blindspots for Naadia`,
            emoji: '🐅'
          },
          {
            id: 'put_me_on' as const,
            title: 'Let Her Put Me On',
            sub: `${putMeOn.length} Naadia 4.5★+ blindspots for Rath`,
            emoji: '✨'
          }
        ].map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setPool(p.id);
              setSpunPair([]);
            }}
            className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
              pool === p.id
                ? 'bg-pink-500/20 border-pink-400/55 shadow-[0_0_24px_rgba(244,114,182,0.16)]'
                : 'bg-black/45 border-pink-400/15 hover:border-pink-400/35'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold tracking-tight text-lg text-pink-50">{p.title}</span>
              <span className="text-base">{p.emoji}</span>
            </div>
            <p className="font-tabular text-[11px] text-pink-200/65 mt-0.5">{p.sub}</p>
          </button>
        ))}
      </div>

      {/* Mood & Language Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-tabular text-[10px] uppercase tracking-wider text-pink-200/50 mr-1">
            Mood:
          </span>
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'heartbreak', label: '💔 Heartbreak & Romance' },
              { id: 'cozy', label: '🧸 Cozy & Whimsy' },
              { id: 'thriller', label: '🕯️ Thriller & Prestige' },
              { id: 'mass', label: '⚡ Mass & Spectacle' }
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMood(m.id);
                setSpunPair([]);
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer border ${
                mood === m.id
                  ? 'bg-pink-500/25 text-pink-50 border-pink-400/45'
                  : 'bg-black/45 text-pink-200/60 border-pink-400/15 hover:text-pink-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-tabular text-[10px] uppercase tracking-wider text-pink-200/50 mr-1">
            Language:
          </span>
          {(['all', 'Tamil', 'Hindi', 'English', 'Other'] as const).map((l) => (
            <button
              key={l}
              onClick={() => {
                setLang(l);
                setSpunPair([]);
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer border ${
                lang === l
                  ? 'bg-pink-500/25 text-pink-50 border-pink-400/45'
                  : 'bg-black/45 text-pink-200/60 border-pink-400/15 hover:text-pink-100'
              }`}
            >
              {l === 'all' ? 'All' : l}
            </button>
          ))}
        </div>
      </div>

      {/* Roulette Spotlight Result */}
      {spunPair.length > 0 && (
        <div className="p-5 rounded-2xl bg-gradient-to-br from-pink-500/18 via-rose-500/10 to-black/70 border border-pink-400/45 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-pink-300 font-tabular text-[11px] uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Tonight’s Double Feature Selection</span>
            </div>
            <button
              onClick={handleSpin}
              className="font-tabular text-[11px] text-pink-300 hover:underline cursor-pointer"
            >
              Spin again ↻
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {spunPair.map((f, idx) => (
              <div
                key={f.key}
                className="p-4 rounded-2xl bg-black/60 border border-pink-400/30 flex flex-col justify-between space-y-2.5"
              >
                <div>
                  <span className="font-tabular text-[10px] uppercase tracking-widest text-pink-400">
                    {idx === 0 ? 'Feature 01 · Main Event' : 'Feature 02 · Late-Night Encore'}
                  </span>
                  <h4 className="font-semibold tracking-tight text-2xl text-pink-50 mt-0.5">
                    {f.title}{' '}
                    <span className="font-tabular text-xs text-pink-200/50">({f.year})</span>
                  </h4>
                  <p className="text-xs text-pink-200/70">
                    {f.director} · {f.language}
                    {f.rating ? ` · ${f.rating}★` : ''}
                  </p>
                  {f.reviewSnippet && (
                    <p className="text-xs italic text-pink-100/80 mt-2 line-clamp-2">
                      "{f.reviewSnippet}…"
                    </p>
                  )}
                </div>

                {f.uri && (
                  <a
                    href={f.uri}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-tabular text-[11px] text-pink-300 hover:underline pt-1"
                  >
                    <span>Open on Letterboxd</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Browsable Preview Shelf */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between font-tabular text-[11px] text-pink-200/60">
          <span>Matching picks ({activeList.length})</span>
          <span>Showing top {Math.min(16, activeList.length)}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {activeList.slice(0, 16).map((f) => (
            <div
              key={f.key}
              className="p-3.5 rounded-2xl bg-black/45 border border-pink-400/15 hover:border-pink-400/35 transition-all flex flex-col justify-between gap-2"
            >
              <div>
                <h5 className="font-semibold tracking-tight text-base text-pink-50 leading-snug">{f.title}</h5>
                <p className="font-tabular text-[10px] text-pink-200/55 mt-0.5">
                  {f.year} · {f.language}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-pink-400/10 text-[11px]">
                <span className="text-pink-200/70 truncate">{f.director}</span>
                {f.rating ? (
                  <span className="font-tabular text-pink-300 font-semibold shrink-0 ml-1">
                    {f.rating}★
                  </span>
                ) : (
                  <Heart className="w-3 h-3 text-pink-400/60 shrink-0 ml-1" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
