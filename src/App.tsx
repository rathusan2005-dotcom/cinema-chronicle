import React, { useState, useMemo, useEffect } from 'react';
import { FilmRecord, ProfileId, VaultMode, SurfaceTheme } from './types';
import { getProfileBundle } from './lib/profiles';
import { computeArchiveStats } from './lib/analytics';
import { Navbar } from './components/Navbar';
import { EraStreamgraph } from './components/EraStreamgraph';
import { ReviewLedger } from './components/ReviewLedger';
import { DiscoverySpikes } from './components/DiscoverySpikes';
import { RewatchSanctuary } from './components/RewatchSanctuary';
import { GranularTimeline } from './components/GranularTimeline';
import { UploadModal } from './components/UploadModal';
import { UsView } from './components/us/UsView';
import { UsUnlockModal } from './components/us/UsUnlockModal';
import {
  loadArchiveFromDB,
  saveArchiveToDB,
  clearArchiveFromDB,
  loadActiveProfileId,
  saveActiveProfileId,
  loadUsUnlocked,
  saveUsUnlocked
} from './lib/storage';

export function App() {
  const [vaultMode, setVaultMode] = useState<VaultMode>(() => loadActiveProfileId());
  const [isUsUnlocked, setIsUsUnlocked] = useState<boolean>(() => loadUsUnlocked());
  const [isUsUnlockOpen, setIsUsUnlockOpen] = useState<boolean>(false);

  const soloProfileId: ProfileId = vaultMode === 'naadia' ? 'naadia' : 'rath';
  const archiveBundle = useMemo(() => getProfileBundle(soloProfileId), [soloProfileId]);

  const [records, setRecords] = useState<FilmRecord[]>(() =>
    getProfileBundle(loadActiveProfileId()).records
  );
  const [isCustomData, setIsCustomData] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('river');
  const [theme, setTheme] = useState<SurfaceTheme>(() => {
    try {
      const saved = localStorage.getItem('cinema_chronicle_theme');
      if (saved === 'noir-rose' || saved === 'oled') return 'noir-rose';
      if (saved === 'criterion') return 'criterion';
    } catch {}
    return 'criterion';
  });

  const [isUploadOpen, setIsUploadOpen] = useState<boolean>(false);
  const [reviewJumpTitle, setReviewJumpTitle] = useState<string | null>(null);

  // Sync active archive records & check per-profile IndexedDB override on solo profile switch
  useEffect(() => {
    if (vaultMode === 'us') return;
    let isMounted = true;
    saveActiveProfileId(soloProfileId);
    setRecords(archiveBundle.records);
    setIsCustomData(false);

    loadArchiveFromDB(soloProfileId).then((saved) => {
      if (isMounted && saved && saved.records.length > 0) {
        setRecords(saved.records);
        setIsCustomData(true);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [vaultMode, soloProfileId, archiveBundle]);

  // Us mode always wears Noir Rose automatically; solo modes respect user's chosen theme
  useEffect(() => {
    const appliedTheme: SurfaceTheme = vaultMode === 'us' ? 'noir-rose' : theme;
    document.documentElement.setAttribute('data-theme', appliedTheme);
    try {
      localStorage.setItem('cinema_chronicle_theme', theme);
    } catch {}
  }, [theme, vaultMode]);

  const stats = useMemo(() => {
    return computeArchiveStats(records);
  }, [records]);

  const handleSwitchVaultMode = (nextMode: VaultMode) => {
    if (nextMode === 'us' && !isUsUnlocked) {
      setIsUsUnlockOpen(true);
      return;
    }
    if (nextMode === vaultMode) return;
    setReviewJumpTitle(null);
    setVaultMode(nextMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUsUnlocked = () => {
    setIsUsUnlocked(true);
    saveUsUnlocked(true);
    setIsUsUnlockOpen(false);
    setVaultMode('us');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCustomDataLoaded = (newRecords: FilmRecord[], filename: string = 'Letterboxd Export') => {
    setRecords(newRecords);
    setIsCustomData(true);
    saveArchiveToDB(newRecords, filename, soloProfileId);
  };

  const handleResetData = () => {
    setRecords(archiveBundle.records);
    setIsCustomData(false);
    clearArchiveFromDB(soloProfileId);
  };

  const handleJumpToFilmReview = (filmTitle: string) => {
    setReviewJumpTitle(filmTitle);
    setActiveTab('ledger');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col font-sans transition-colors duration-300 selection:bg-[#d4a359]/30 selection:text-[#f4f0ea]">
      {/* Archival Masthead + Floating Liquid-Glass Dock */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        setTheme={setTheme}
        stats={stats}
        vaultMode={vaultMode}
        onSwitchVaultMode={handleSwitchVaultMode}
        isUsUnlocked={isUsUnlocked}
        onOpenUsUnlock={() => setIsUsUnlockOpen(true)}
        archiveBundle={archiveBundle}
        isCustomData={isCustomData}
        onOpenUpload={() => setIsUploadOpen(true)}
        onResetData={handleResetData}
      />

      {/* Main Content Area — Immediate First-Viewport Immersion */}
      <main
        className={`flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6 space-y-8 sm:space-y-12 relative ${
          vaultMode === 'us' ? 'pb-16 sm:pb-20' : 'pb-36 sm:pb-40'
        }`}
      >
        {vaultMode === 'us' ? (
          <UsView />
        ) : (
          <>
            {activeTab === 'river' && (
              <EraStreamgraph
                key={`river-${soloProfileId}`}
                records={records}
                archiveBundle={archiveBundle}
                onSelectFilmReview={handleJumpToFilmReview}
              />
            )}

            {activeTab === 'ledger' && (
              <ReviewLedger
                key={`ledger-${soloProfileId}`}
                records={records}
                archiveBundle={archiveBundle}
                initialSearchTitle={reviewJumpTitle}
                onClearInitialSearch={() => setReviewJumpTitle(null)}
              />
            )}

            {activeTab === 'directors' && (
              <DiscoverySpikes
                key={`directors-${soloProfileId}`}
                records={records}
                archiveBundle={archiveBundle}
                onOpenReview={handleJumpToFilmReview}
              />
            )}

            {activeTab === 'sanctuary' && (
              <RewatchSanctuary
                key={`sanctuary-${soloProfileId}`}
                records={records}
                archiveBundle={archiveBundle}
                onOpenReview={handleJumpToFilmReview}
              />
            )}

            {activeTab === 'lens' && (
              <GranularTimeline
                key={`lens-${soloProfileId}`}
                records={records}
                archiveBundle={archiveBundle}
                onOpenReview={handleJumpToFilmReview}
              />
            )}
          </>
        )}
      </main>

      {/* Secret 2-Question Relationship Quiz Modal */}
      <UsUnlockModal
        isOpen={isUsUnlockOpen}
        onClose={() => setIsUsUnlockOpen(false)}
        onUnlocked={handleUsUnlocked}
      />

      {/* Letterboxd CSV Ingest Modal */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onDataLoaded={handleCustomDataLoaded}
        archiveBundle={archiveBundle}
      />

      {/* Archival Colophon Footer */}
      <footer
        className={`border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] pt-6 text-xs text-[var(--text-muted)] ${
          vaultMode === 'us' ? 'pb-12' : 'pb-36 sm:pb-32'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-foil)]" />
            <span
              className={`text-sm text-[var(--text-secondary)] ${
                vaultMode === 'us' ? 'font-sans font-medium' : 'font-editorial italic'
              }`}
            >
              {vaultMode === 'us'
                ? 'Cinema Chronicle — Us <3 · Rath (@rathhh 🐅) & Naadia (@naadia_777 ✨)'
                : archiveBundle.footerTagline}
            </span>
          </div>

          <div className="flex items-center gap-4 font-tabular text-[11px]">
            <span>{vaultMode === 'us' ? '2025 – Forever' : archiveBundle.yearRangeLabel}</span>
            <span>·</span>
            <span>
              {vaultMode === 'us'
                ? '189 Shared Films · 4 Unanimous 5★s'
                : `${stats.totalBoxdFilms} Films · ${stats.totalWrittenReviews} Written Reviews`}
            </span>
            {vaultMode !== 'us' && (
              <>
                <span>·</span>
                <span>100% Local-First Execution</span>
              </>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
