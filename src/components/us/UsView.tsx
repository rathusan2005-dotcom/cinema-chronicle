import React, { useMemo, useState } from 'react';
import { computeUsAnalytics } from '../../lib/usAnalytics';
import { US_CONTENT } from '../../lib/usContent';
import { SplitCardsSection } from './SplitCardsSection';
import { DateNightPickerSection } from './DateNightPickerSection';
import {
  Heart,
  Sparkles,
  MessageCircleHeart,
  Film,
  Calendar,
  ExternalLink,
  Crown,
  Flame,
  ChevronDown,
  ChevronUp,
  Tv
} from 'lucide-react';

export const UsView: React.FC = () => {
  const us = useMemo(() => computeUsAnalytics(), []);
  const [showAllRawComments, setShowAllRawComments] = useState<boolean>(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-10 sm:space-y-14 relative font-sans">
      {/* Full-Canvas Two-Tone Pink Ambient Bleed + Floating Hearts Behind Panels */}
      <div className="fixed inset-0 w-screen h-[100dvh] pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div
          className="us-petal-glow absolute top-0 left-0 w-[34rem] h-[34rem] rounded-full blur-3xl opacity-25"
          style={{
            background: 'radial-gradient(circle, #f472b6 0%, #fbcfe8 32%, transparent 68%)'
          }}
        />
        <div
          className="us-petal-glow-alt absolute top-1/3 right-0 w-[34rem] h-[34rem] rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, #fbcfe8 0%, #f472b6 40%, transparent 68%)'
          }}
        />
        <div
          className="us-petal-glow absolute bottom-4 left-1/4 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, #f9a8d4 0%, #db2777 40%, transparent 68%)'
          }}
        />

        {[
          { left: '8%', top: '18%', delay: '0s', size: 'text-base', color: 'text-pink-300' },
          { left: '88%', top: '14%', delay: '2.5s', size: 'text-lg', color: 'text-pink-200' },
          { left: '16%', top: '52%', delay: '5s', size: 'text-sm', color: 'text-pink-400' },
          { left: '78%', top: '46%', delay: '1.8s', size: 'text-xl', color: 'text-pink-200' },
          { left: '28%', top: '78%', delay: '4.2s', size: 'text-base', color: 'text-pink-300' },
          { left: '92%', top: '74%', delay: '6.5s', size: 'text-sm', color: 'text-pink-200' },
          { left: '54%', top: '28%', delay: '3.4s', size: 'text-xs', color: 'text-pink-300' }
        ].map((h, i) => (
          <span
            key={i}
            className={`us-floating-heart absolute select-none ${h.size} ${h.color}`}
            style={{ left: h.left, top: h.top, animationDelay: h.delay }}
          >
            ♡
          </span>
        ))}
      </div>

      {/* Sticky Chapter Quick-Jump Bar (Replaces Bottom Dock in Us Mode) */}
      <div className="sticky top-[58px] sm:top-[61px] z-20 -mx-3 px-3 sm:mx-0 sm:px-0 py-2.5 bg-[#050204]/92 backdrop-blur-md border-b border-pink-400/15">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
          <span className="font-tabular text-[10px] uppercase tracking-wider text-pink-300/60 shrink-0 mr-1 hidden sm:inline">
            Us &lt;3:
          </span>
          {[
            { id: 'us-first-comment', label: '💌 I. First Comment' },
            { id: 'us-shared-nights', label: '🌙 II. Shared Nights' },
            { id: 'us-recs', label: '🎞️ III. Love-Letter Recs' },
            { id: 'us-parallel', label: '✨ IV. Parallel Canon' },
            { id: 'us-margins', label: '📝 V. Margins' },
            { id: 'us-splits', label: '🔥 VI. Split Cards' },
            { id: 'us-picker', label: '🍿 VII. Date Night' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-pink-500/[0.08] hover:bg-pink-500/20 text-pink-100/85 hover:text-pink-50 border border-pink-400/20 whitespace-nowrap transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ==================== HERO: Us <3 LOVE LETTER ==================== */}
      <section className="us-plate rounded-3xl p-6 sm:p-12 relative overflow-hidden border border-pink-300/30 text-center space-y-6 z-10">
        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-400/15 border border-pink-200/35 text-pink-200 font-tabular text-[11px] uppercase tracking-[0.2em]">
            <Heart className="w-3.5 h-3.5 fill-pink-300 text-pink-300 us-heartbeat" />
            <span>@rathhh 🐅 &amp; @naadia_777 ✨ · Secret Vault Unlocked</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-pink-300 to-pink-400">
            {US_CONTENT.heroTitle}
          </h1>

          <p className="text-lg sm:text-2xl font-medium text-pink-100/95 leading-relaxed">
            "{US_CONTENT.heroSubtitle}"
          </p>

          <p className="text-xs sm:text-sm text-pink-100/75 leading-relaxed max-w-2xl mx-auto pt-1">
            {US_CONTENT.howWeGrewNote}
          </p>

          {/* Soft Romantic Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {[
              { label: 'Shared Films', value: `${us.sharedFilms.length}` },
              { label: 'Unanimous 5★s', value: `${us.unanimousFives.length}` },
              { label: 'Shared Watchlist', value: `${us.pickerPools.bothWatchlist.length}` },
              { label: 'Boxd Sync', value: `${us.syncPct}%` }
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-3.5 rounded-2xl bg-black/50 border border-pink-400/20"
              >
                <p className="font-tabular text-2xl sm:text-3xl font-bold text-pink-300">
                  {stat.value}
                </p>
                <p className="font-tabular text-[10px] uppercase tracking-widest text-pink-200/60 mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== I · THE FIRST COMMENT ==================== */}
      <section
        id="us-first-comment"
        className="us-plate rounded-3xl p-5 sm:p-8 space-y-6 scroll-mt-28"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-tabular text-[11px] uppercase tracking-[0.2em] text-pink-400 mb-1.5">
              I · The First Comment — 05 Feb → 12 Feb 2025
            </p>
            <h2 className="font-semibold tracking-tight text-2xl sm:text-4xl text-pink-50 tracking-tight">
              Where a La La Land Review Turned Into Us
            </h2>
            <p className="text-xs sm:text-sm text-pink-200/75 mt-1 max-w-2xl">
              {US_CONTENT.firstCommentIntro}
            </p>
          </div>
          <a
            href={US_CONTENT.firstReviewExcerpt.uri}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-tabular text-xs text-pink-300 hover:underline shrink-0"
          >
            <span>Original Boxd Thread</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Original Review Excerpt Card */}
        <div className="p-5 rounded-2xl bg-black/55 border border-pink-400/25 space-y-2">
          <div className="flex items-center justify-between font-tabular text-[10px] uppercase tracking-wider text-pink-300/80">
            <span>{US_CONTENT.firstReviewExcerpt.film}</span>
            <span>{US_CONTENT.firstReviewExcerpt.date}</span>
          </div>
          <p className="font-medium text-sm sm:text-base text-pink-50/95 leading-relaxed">
            "{US_CONTENT.firstReviewExcerpt.excerpt}"
          </p>
        </div>

        {/* Real Verbatim Love-Letter Chat Bubbles */}
        <div className="space-y-3.5">
          {US_CONTENT.firstCommentThread.map((msg, idx) => {
            const isNaadia = msg.sender === 'naadia';
            return (
              <div
                key={idx}
                className={`flex flex-col ${isNaadia ? 'items-start' : 'items-end'}`}
              >
                <div
                  className={`max-w-2xl rounded-2xl p-4 sm:p-5 space-y-1.5 border ${
                    isNaadia
                      ? 'bg-pink-500/[0.12] border-pink-400/35 rounded-tl-sm'
                      : 'bg-white/[0.05] border-pink-200/20 rounded-tr-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 font-tabular text-[10px]">
                    <span className={isNaadia ? 'text-pink-300 font-semibold' : 'text-amber-300 font-semibold'}>
                      {isNaadia ? 'Naadia ✨' : 'Rath 🐅'}
                      {msg.label ? ` · ${msg.label}` : ''}
                    </span>
                    <span className="text-pink-200/45">{msg.date}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-pink-50/95 leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payoff Banner: Before Sunrise 4 Days Later */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-black/60 border border-pink-400/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="font-tabular text-[10px] uppercase tracking-widest text-pink-300">
              {US_CONTENT.firstCommentPayoff.date}
            </span>
            <h4 className="font-semibold tracking-tight text-xl text-pink-50">
              {US_CONTENT.firstCommentPayoff.title}
            </h4>
            <p className="text-xs sm:text-sm text-pink-200/85 max-w-2xl">
              {US_CONTENT.firstCommentPayoff.caption}
            </p>
          </div>
          <Sparkles className="w-6 h-6 text-pink-300 shrink-0 hidden sm:block" />
        </div>
      </section>

      {/* ==================== II · SHARED NIGHTS & OFF-LETTERBOXD MEMORY ==================== */}
      <section
        id="us-shared-nights"
        className="us-plate rounded-3xl p-5 sm:p-8 space-y-6 scroll-mt-28"
      >
        <div>
          <p className="font-tabular text-[11px] uppercase tracking-[0.2em] text-pink-400 mb-1.5">
            II · Shared Nights — Watched Together in Real Time
          </p>
          <h2 className="font-semibold tracking-tight text-2xl sm:text-4xl text-pink-50 tracking-tight">
            Movie Nights &amp; Our Off-Letterboxd Ritual
          </h2>
          <p className="text-xs sm:text-sm text-pink-200/75 mt-1 max-w-2xl">
            The nights we actually pressed play together — from 3 AM horror behind a teddy bear to the movie that started it all, plus forty episodes of peak television.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {us.sharedNights.map((night) => {
            const naduLog =
              night.rathLogs.find((l) => l.tags.some((t) => t.toLowerCase().includes('nadu'))) ||
              night.rathLogs[0];
            return (
              <div
                key={night.key}
                className="p-5 rounded-2xl bg-black/50 border border-pink-400/30 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-tabular uppercase bg-pink-500/20 text-pink-200 border border-pink-400/35">
                      Shared Night 🌙
                    </span>
                    <span className="font-tabular text-xs text-pink-300">
                      {naduLog?.watchedDate}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold tracking-tight text-2xl text-pink-50">
                      {night.title}{' '}
                      <span className="font-tabular text-xs text-pink-200/50">({night.year})</span>
                    </h3>
                    <p className="text-xs text-pink-200/65">
                      {night.director} · 🐅 {night.rathRating ?? '—'}★ · ✨ {night.naadiaRating ?? '—'}★
                    </p>
                  </div>

                  {naduLog?.review && (
                    <div className="p-3.5 rounded-xl bg-pink-500/[0.06] border border-pink-400/20 max-h-52 overflow-y-auto">
                      <p className="text-xs text-pink-50/90 leading-relaxed whitespace-pre-line">
                        {naduLog.review}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-1 pt-2 border-t border-pink-400/15">
                  {(naduLog?.tags || []).slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full text-[10px] font-tabular bg-white/[0.05] text-pink-200/75"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Off-Letterboxd Memory: Game of Thrones Seasons 1-4 */}
          {US_CONTENT.offLetterboxdMemories.map((mem) => (
            <div
              key={mem.id}
              className="p-5 rounded-2xl bg-gradient-to-b from-pink-500/14 to-black/65 border border-pink-400/40 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-tabular uppercase bg-rose-500/25 text-rose-100 border border-rose-300/40 inline-flex items-center gap-1">
                    <Tv className="w-3 h-3" />
                    <span>{mem.badge}</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold tracking-tight text-2xl text-pink-50">{mem.title}</h3>
                  <p className="text-xs text-pink-200/70">
                    {mem.subtitle} · {mem.when}
                  </p>
                </div>

                <p className="text-xs text-pink-50/90 leading-relaxed">{mem.note}</p>

                <div className="p-3 rounded-xl bg-black/50 border border-pink-400/20">
                  <span className="font-tabular text-[9px] uppercase tracking-widest text-pink-300 block mb-0.5">
                    How We Watched · Favourite Moment
                  </span>
                  <p className="text-xs italic text-pink-200/85">
                    {mem.how} — {mem.favoriteMoment}
                  </p>
                </div>
              </div>

              <span className="font-tabular text-[10px] text-pink-300/65 pt-2 border-t border-pink-400/15">
                Hand-written outside Letterboxd (editable in usContent.ts)
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== III · LOVE-LETTER RECS (nadu !) ==================== */}
      <section id="us-recs" className="us-plate rounded-3xl p-5 sm:p-8 space-y-6 scroll-mt-28">
        <div>
          <p className="font-tabular text-[11px] uppercase tracking-[0.2em] text-pink-400 mb-1.5">
            III · Love-Letter Recs — The "nadu !" Shelf
          </p>
          <h2 className="font-semibold tracking-tight text-2xl sm:text-4xl text-pink-50 tracking-tight">
            "nadu kutty you never miss w your movie recs"
          </h2>
          <p className="text-xs sm:text-sm text-pink-200/75 mt-1 max-w-2xl">
            Every film you put me onto under the <code className="text-pink-300">#nadu !</code> tag — from Valentine’s week with Jesse &amp; Céline to crying over your #1 Patron Saint, <em>Highway</em>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {us.loveLetterRecs.map((rec) => {
            const rLog =
              rec.rathLogs.find((l) => l.tags.some((t) => t.toLowerCase().includes('nadu'))) ||
              rec.rathLogs[0];
            return (
              <div
                key={rec.key}
                className="p-5 rounded-2xl bg-black/50 border border-pink-400/25 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-tabular text-[10px]">
                    <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/35">
                      Love-Letter Rec 💌
                    </span>
                    <span className="text-pink-200/55">{rLog?.watchedDate}</span>
                  </div>

                  <h4 className="font-semibold tracking-tight text-xl text-pink-50">
                    {rec.title}{' '}
                    <span className="font-tabular text-xs text-pink-200/50">({rec.year})</span>
                  </h4>

                  <div className="flex items-center gap-3 font-tabular text-xs">
                    <span className="text-amber-300">
                      Rath: {rec.rathRating !== null ? `${rec.rathRating}★` : '—'}
                    </span>
                    <span className="text-pink-400/40">·</span>
                    <span className="text-pink-300">
                      Naadia: {rec.naadiaRating !== null ? `${rec.naadiaRating}★` : '—'}
                    </span>
                  </div>

                  {rLog?.review && (
                    <p className="text-xs text-pink-100/85 leading-relaxed line-clamp-5 whitespace-pre-line pt-1">
                      {rLog.review}
                    </p>
                  )}
                </div>

                <div className="text-[10px] font-tabular text-pink-300/70 pt-2 border-t border-pink-400/15">
                  {rec.director} · {rec.language}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== IV · PARALLEL CANON & SYNC % ==================== */}
      <section
        id="us-parallel"
        className="us-plate rounded-3xl p-5 sm:p-8 space-y-6 scroll-mt-28"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-tabular text-[11px] uppercase tracking-[0.2em] text-pink-400 mb-1.5">
              IV · Parallel Canon &amp; Taste Sync
            </p>
            <h2 className="font-semibold tracking-tight text-2xl sm:text-4xl text-pink-50 tracking-tight">
              Two Archives, One Heartbeat
            </h2>
          </div>
        </div>

        {/* Sync % Banner */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-pink-500/18 via-rose-500/10 to-black/65 border border-pink-400/40 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-4 text-center lg:text-left">
            <span className="font-tabular text-[10px] uppercase tracking-widest text-pink-300">
              Across {us.coRatedCount} Co-Rated Films
            </span>
            <p className="font-semibold tracking-tight text-5xl sm:text-6xl text-pink-50 mt-1">
              {us.syncPct}% <span className="italic text-pink-300 text-3xl">in sync</span>
            </p>
          </div>

          <div className="lg:col-span-8 space-y-2.5">
            <p className="font-medium text-base sm:text-lg text-pink-100">
              "{us.syncCaption}"
            </p>
            <div className="flex flex-wrap items-center gap-3 font-tabular text-xs text-pink-200/80">
              <span>Rath avg on shared: {us.rathAvgOnShared}★</span>
              <span className="text-pink-400/40">·</span>
              <span>Naadia avg on shared: {us.naadiaAvgOnShared}★</span>
              <span className="text-pink-400/40">·</span>
              <span className="text-pink-300 font-semibold">
                Harsher critic:{' '}
                {us.harsherCritic === 'naadia'
                  ? 'Naadia ✨ (zero mercy on bad movies)'
                  : us.harsherCritic === 'rath'
                  ? 'Rath 🐅'
                  : 'Exact tie!'}
              </span>
            </div>
          </div>
        </div>

        {/* 4 Unanimous 5-Star Soul Films */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-pink-300 font-tabular text-xs uppercase tracking-widest">
            <Crown className="w-4 h-4 text-pink-400" />
            <span>The {us.unanimousFives.length} Unanimous 5.0★ Soul Films</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {us.unanimousFives.map((f) => (
              <div
                key={f.key}
                className="p-4 rounded-2xl bg-black/55 border border-pink-400/35 space-y-1.5"
              >
                <div className="flex items-center justify-between font-tabular text-[10px] text-pink-300">
                  <span>PARALLEL CANON</span>
                  <span>5.0★ / 5.0★</span>
                </div>
                <h4 className="font-semibold tracking-tight text-xl text-pink-50">{f.title}</h4>
                <p className="text-xs text-pink-200/65">
                  {f.director} · {f.year}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Shared 4.5★+ Shelf + Same-Day Watch Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 p-4 sm:p-5 rounded-2xl bg-black/45 border border-pink-400/20 space-y-3">
            <span className="font-tabular text-[10px] uppercase tracking-widest text-pink-300">
              All {us.sharedHighs.length} Shared 4.5★+ Favourites
            </span>
            <div className="flex flex-wrap gap-2">
              {us.sharedHighs.map((f) => (
                <span
                  key={f.key}
                  className="px-3 py-1 rounded-full text-xs bg-pink-500/10 border border-pink-400/25 text-pink-100"
                >
                  {f.title}{' '}
                  <span className="font-tabular text-[10px] text-pink-300/80">
                    ({f.rathRating}★ / {f.naadiaRating}★)
                  </span>
                </span>
              ))}
            </div>
          </div>

          {us.sameDayWatches.length > 0 && (
            <div className="lg:col-span-4 p-4 sm:p-5 rounded-2xl bg-pink-500/[0.08] border border-pink-400/30 space-y-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-pink-300 font-tabular text-[10px] uppercase tracking-widest mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Watched on the Exact Same Day</span>
                </div>
                {us.sameDayWatches.map((f) => (
                  <div key={f.key} className="space-y-1">
                    <h5 className="font-semibold tracking-tight text-xl text-pink-50">
                      {f.title} ({f.year})
                    </h5>
                    <p className="font-tabular text-[11px] text-pink-300">
                      {f.rathLatestDate} · 🐅 {f.rathRating}★ vs ✨ {f.naadiaRating}★
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] italic text-pink-200/70">
                Same date, wildly different verdicts — pure Us energy.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ==================== V · LETTERS IN THE MARGINS ==================== */}
      <section id="us-margins" className="us-plate rounded-3xl p-5 sm:p-8 space-y-6 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-tabular text-[11px] uppercase tracking-[0.2em] text-pink-400 mb-1.5">
              V · Letters in the Margins — Real Boxd Comment Exchanges
            </p>
            <h2 className="font-semibold tracking-tight text-2xl sm:text-4xl text-pink-50 tracking-tight">
              From "RATH riddle" to "i love you endlessly da"
            </h2>
            <p className="text-xs sm:text-sm text-pink-200/75 mt-1 max-w-2xl">
              Your actual Letterboxd comments to each other — half ruthless bullying, half pure poetry.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {US_CONTENT.curatedMarginLetters.map((letter) => (
            <div
              key={letter.id}
              className="p-5 rounded-2xl bg-black/50 border border-pink-400/25 space-y-3"
            >
              <div className="flex items-center justify-between font-tabular text-[10px]">
                <span className="text-pink-300 uppercase tracking-wider">
                  {letter.contextLabel}
                </span>
                <span className="text-pink-200/45">{letter.date}</span>
              </div>

              <div className="space-y-2.5">
                {letter.exchanges.map((ex, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border text-xs leading-relaxed ${
                      ex.sender === 'naadia'
                        ? 'bg-pink-500/[0.08] border-pink-400/25 text-pink-50'
                        : 'bg-white/[0.04] border-pink-200/15 text-pink-100/90'
                    }`}
                  >
                    <span
                      className={`font-tabular text-[10px] font-semibold block mb-1 ${
                        ex.sender === 'naadia' ? 'text-pink-300' : 'text-amber-300'
                      }`}
                    >
                      {ex.sender === 'naadia' ? 'Naadia ✨' : 'Rath 🐅'}
                    </span>
                    <p className="whitespace-pre-line">{ex.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Full Unfiltered Comments Toggle */}
        <div className="pt-2">
          <button
            onClick={() => setShowAllRawComments(!showAllRawComments)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/55 hover:bg-pink-500/15 border border-pink-400/25 font-tabular text-xs text-pink-200 transition-all cursor-pointer"
          >
            <MessageCircleHeart className="w-3.5 h-3.5 text-pink-400" />
            <span>
              {showAllRawComments
                ? 'Hide Full Unfiltered Comment Feed'
                : `View All ${us.allMarginComments.length} Unfiltered Comments Between Us`}
            </span>
            {showAllRawComments ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {showAllRawComments && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              {us.allMarginComments.map((c) => (
                <div
                  key={`${c.sender}-${c.id}`}
                  className="p-3.5 rounded-xl bg-black/45 border border-pink-400/15 space-y-1.5"
                >
                  <div className="flex items-center justify-between font-tabular text-[10px]">
                    <span
                      className={
                        c.sender === 'naadia'
                          ? 'text-pink-300 font-semibold'
                          : 'text-amber-300 font-semibold'
                      }
                    >
                      {c.sender === 'naadia' ? 'Naadia ✨' : 'Rath 🐅'}
                    </span>
                    <span className="text-pink-200/45">{c.date}</span>
                  </div>
                  <p className="text-xs text-pink-50/90 leading-relaxed whitespace-pre-line">
                    "{c.comment}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==================== VI · SPLIT CARDS ==================== */}
      <SplitCardsSection
        sharedFilms={us.sharedFilms}
        sharedHighs={us.sharedHighs}
        spicySplits={us.spicySplits}
        bothReviewed={us.bothReviewed}
      />

      {/* ==================== VII · DATE-NIGHT PICKER ==================== */}
      <DateNightPickerSection
        bothWatchlist={us.pickerPools.bothWatchlist}
        showHer={us.pickerPools.showHer}
        putMeOn={us.pickerPools.putMeOn}
      />

      {/* ==================== CLOSING SIGNED LOVE NOTE ==================== */}
      <section className="us-plate rounded-3xl p-8 sm:p-12 text-center space-y-4 border border-pink-300/30 relative overflow-hidden z-10">
        <Heart className="w-6 h-6 text-pink-300 fill-pink-300/80 mx-auto us-heartbeat" />
        <h3 className="text-2xl sm:text-3xl font-semibold text-pink-100">
          {US_CONTENT.closingNoteTitle}
        </h3>
        <p className="text-xs sm:text-sm text-pink-100/85 max-w-2xl mx-auto leading-relaxed">
          {US_CONTENT.closingNoteBody}
        </p>
        <p className="text-lg font-medium text-pink-200 pt-2">
          {US_CONTENT.closingSignature}
        </p>
      </section>
    </div>
  );
};
