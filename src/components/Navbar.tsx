import React from 'react';
import { APP_VERSION } from '../version';
import {
  Waves,
  Upload,
  BookOpen,
  Compass,
  BarChart3,
  Flame,
  Film,
  Heart,
  Sparkles
} from 'lucide-react';
import { ArchiveStats, ArchiveProfileBundle, VaultMode, SurfaceTheme } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: SurfaceTheme;
  setTheme: (theme: SurfaceTheme) => void;
  stats: ArchiveStats;
  vaultMode: VaultMode;
  onSwitchVaultMode: (mode: VaultMode) => void;
  isUsUnlocked: boolean;
  onOpenUsUnlock: () => void;
  archiveBundle: ArchiveProfileBundle;
  isCustomData: boolean;
  onOpenUpload: () => void;
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  theme,
  setTheme,
  stats,
  vaultMode,
  onSwitchVaultMode,
  isUsUnlocked,
  onOpenUsUnlock,
  archiveBundle,
  isCustomData,
  onOpenUpload,
  onResetData
}) => {
  const isUsMode = vaultMode === 'us';
  const tabs = [
    { id: 'river', label: 'River', fullLabel: 'River of Cinema', icon: Waves },
    { id: 'sanctuary', label: 'Sanctuary', fullLabel: 'Rewatch Sanctuary', icon: Flame },
    { id: 'ledger', label: 'Reviews', fullLabel: 'Review Ledger', icon: BookOpen },
    { id: 'directors', label: 'Directors', fullLabel: 'The Rabbit Hole', icon: Compass },
    { id: 'lens', label: 'Velocity', fullLabel: 'Velocity Lens', icon: BarChart3 }
  ];

  return (
    <>
      {/* Top Archival Masthead */}
      <header className="sticky top-0 z-30 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/88 backdrop-blur-xl transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Left: Editorial Masthead + Complete Boxd Telemetry */}
          <div className="flex flex-wrap items-baseline justify-between lg:justify-start gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <h1 className="font-editorial text-xl sm:text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                Cinema Chronicle
              </h1>
              <span className="font-tabular text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                {isUsMode
                  ? '@rathhh & @naadia_777 · Us <3'
                  : `@${archiveBundle.profile.username} · ${archiveBundle.yearRangeLabel}`}
              </span>
              {/* Hidden Secret Heart Trigger — ONLY visible in Naadia's mode before Us <3 is unlocked */}
              {vaultMode === 'naadia' && !isUsUnlocked && (
                <button
                  onClick={onOpenUsUnlock}
                  aria-label="Open secret vault"
                  title="♡"
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full text-pink-300/75 hover:text-pink-200 hover:bg-pink-500/15 transition-all cursor-pointer us-heartbeat"
                >
                  <span className="text-sm leading-none">♡</span>
                </button>
              )}
              <span
                id="header-beta-badge"
                className={`font-tabular text-[10px] uppercase px-2 py-0.5 rounded-full border tracking-wider ${
                  isUsMode || theme === 'noir-rose'
                    ? 'bg-pink-500/15 text-pink-300 border-pink-400/30'
                    : 'bg-amber-500/10 text-amber-300/90 border-amber-500/25'
                }`}
              >
                {APP_VERSION}
              </span>
            </div>

            {/* Inline Archival Telemetry (Hidden in Us mode since Us has its own romantic telemetry hero) */}
            {!isUsMode && (
              <div className="flex items-center flex-wrap gap-3 sm:gap-4 text-xs border-l border-[var(--border-hairline)] pl-3 sm:pl-5">
                <div>
                  <span className="font-tabular font-semibold text-[var(--text-primary)]">
                    {stats.totalBoxdFilms}
                  </span>
                  <span className="text-[var(--text-muted)] ml-1">films on Boxd</span>
                </div>
                <span className="text-[var(--text-muted)]">·</span>
                <div>
                  <span className="font-tabular font-semibold text-[var(--text-primary)]">
                    {stats.totalDiaryScreenings}
                  </span>
                  <span className="text-[var(--text-muted)] ml-1">screenings</span>
                </div>
                <span className="text-[var(--text-muted)]">·</span>
                <div>
                  <span className="font-tabular font-semibold text-[var(--accent-foil)]">
                    {stats.totalWrittenReviews}
                  </span>
                  <span className="text-[var(--text-muted)] ml-1">reviews</span>
                  <span className="text-[var(--text-muted)] ml-1 hidden md:inline font-tabular text-[11px]">
                    ({(stats.totalReviewWords / 1000).toFixed(1)}k words)
                  </span>
                </div>
                <span className="text-[var(--text-muted)] hidden sm:inline">·</span>
                <div className="hidden sm:flex items-center gap-1">
                  <Heart className="w-3 h-3 text-rose-400 fill-rose-400/80" />
                  <span className="font-tabular font-semibold text-[var(--text-primary)]">
                    {stats.totalLikedFilms}
                  </span>
                  <span className="text-[var(--text-muted)]">loved</span>
                </div>
              </div>
            )}

            {/* Instrument-Style Editorial Breadcrumb Capsule */}
            {!isUsMode && (
              <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-[var(--border-specular)] font-tabular text-[11px] shadow-sm">
                <span className="text-[var(--text-muted)] font-medium">{archiveBundle.handleBadge}</span>
                <span className="text-white/20">›</span>
                <span className="text-[var(--text-secondary)]">{stats.totalBoxdFilms} Films</span>
                <span className="text-white/20">›</span>
                <span className="text-[var(--accent-foil)] font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-foil)] animate-pulse" />
                  {tabs.find((t) => t.id === activeTab)?.fullLabel}
                </span>
              </div>
            )}
          </div>

          {/* Right: Vault Mode Switcher, Noir Rose / 35mm Switcher & CSV Ingest */}
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-2.5 flex-wrap">
            {/* Vault Mode Switcher (Us <3 stays hidden until Naadia solves the secret quiz!) */}
            <div
              className="flex items-center p-0.5 rounded-full bg-white/[0.04] border border-[var(--border-specular)] shadow-sm"
              role="group"
              aria-label="Active Vault Mode"
            >
              <button
                onClick={() => onSwitchVaultMode('rath')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  vaultMode === 'rath'
                    ? 'bg-[#d4a359]/22 text-[#f4f0ea] border border-[#d4a359]/40 shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] border border-transparent'
                }`}
                title="View Rath's Archive (@rathhh)"
              >
                <span>Rath</span>
                <span className="text-[10px]">🐅</span>
              </button>

              {isUsUnlocked && (
                <button
                  onClick={() => onSwitchVaultMode('us')}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                    vaultMode === 'us'
                      ? 'bg-pink-500/28 text-pink-50 border border-pink-400/55 shadow-[0_0_16px_rgba(244,114,182,0.28)]'
                      : 'text-pink-300/80 hover:text-pink-200 border border-transparent'
                  }`}
                  title="Open Us <3"
                >
                  <span>Us &lt;3</span>
                </button>
              )}

              <button
                onClick={() => onSwitchVaultMode('naadia')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  vaultMode === 'naadia'
                    ? 'bg-[#e87a90]/22 text-[#f4f0ea] border border-[#e87a90]/40 shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] border border-transparent'
                }`}
                title="View Naadia's Archive (@naadia_777)"
              >
                <span>Naadia</span>
                <span className="text-[10px]">✨</span>
              </button>
            </div>

            {/* Dual Surface Mode Switcher: Noir Rose vs 35mm (Hidden in Us mode since Us always wears Noir Rose) */}
            {!isUsMode && (
              <div
                className="flex items-center p-0.5 rounded-full bg-white/[0.03] border border-[var(--border-hairline)]"
                role="group"
                aria-label="Surface aesthetic mode"
              >
                <button
                  onClick={() => setTheme('noir-rose')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                    theme === 'noir-rose'
                      ? 'bg-pink-500/20 text-pink-100 border border-pink-400/40 shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] border border-transparent'
                  }`}
                  title="Noir Rose — Pitch-Black & Blush-Pink Glow"
                >
                  <Sparkles className="w-3 h-3 text-pink-300" />
                  <span>Noir Rose</span>
                </button>
                <button
                  onClick={() => setTheme('criterion')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                    theme === 'criterion'
                      ? 'bg-[#d4a359]/20 text-[#f4f0ea] border border-[#d4a359]/30 shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] border border-transparent'
                  }`}
                  title="Warm #0d0c0a Criterion 35mm Celluloid Archive"
                >
                  <Film className="w-3 h-3 text-[#d4a359]" />
                  <span>35mm</span>
                </button>
              </div>
            )}

            {/* Upload CSV Button (Solo modes only) */}
            {!isUsMode && (
              <>
                <button
                  onClick={onOpenUpload}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-[var(--border-specular)] text-[11px] font-medium text-[var(--text-primary)] transition-all cursor-pointer"
                >
                  <Upload className="w-3 h-3 text-[var(--accent-foil)]" />
                  <span>{isCustomData ? 'Update Boxd' : 'Import Boxd'}</span>
                </button>

                {isCustomData && (
                  <button
                    onClick={onResetData}
                    className="text-[11px] text-[#e05a47] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Mobile / Tablet Instrument-Style Editorial Breadcrumb Strip */}
        {!isUsMode && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-2 pt-0.5 flex xl:hidden items-center justify-between text-[11px] font-tabular border-t border-[var(--border-hairline)]/50 mt-1">
            <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
              <span className="text-[var(--text-secondary)] font-medium">{archiveBundle.handleBadge}</span>
              <span className="text-white/20">›</span>
              <span>{stats.totalBoxdFilms} Films</span>
              <span className="text-white/20">›</span>
              <span className="text-[var(--accent-foil)] font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-foil)] animate-pulse" />
                {tabs.find((t) => t.id === activeTab)?.label}
              </span>
            </div>
            <span className="text-[10px] text-[var(--text-muted)] font-tabular">
              {stats.totalWrittenReviews} reviews
            </span>
          </div>
        )}
      </header>

      {/* Floating Liquid-Glass Bottom Pill Dock (Hidden in Us mode — replaced by sticky chapter pills) */}
      {!isUsMode && (
        <nav
          aria-label="Primary Chronicle Navigation"
          className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 p-1.5 rounded-full liquid-dock flex items-center gap-1 sm:gap-1.5 max-w-[96vw] overflow-x-auto scrollbar-none shadow-[0_16px_40px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] border border-white/12 backdrop-blur-2xl"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center justify-center gap-2 px-3.5 sm:px-4 min-h-[44px] rounded-full text-xs font-medium whitespace-nowrap transition-all duration-150 active:scale-[0.95] select-none cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-white/[0.18] to-white/[0.08] text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_16px_rgba(212,163,89,0.15)] border border-white/20'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.05] active:bg-white/[0.08]'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 transition-colors ${
                    isActive ? 'text-[var(--accent-foil)]' : 'text-[var(--text-muted)]'
                  }`}
                />
                <span className="hidden sm:inline">{tab.fullLabel}</span>
                <span className="sm:hidden">{tab.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-foil)] shadow-[0_0_8px_var(--accent-foil)] animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
};
