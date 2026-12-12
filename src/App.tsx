import React, { useState, useMemo, useEffect } from 'react';
import { FilmRecord, ProfileId } from './types';
import { getProfileBundle } from './lib/profiles';
import { computeArchiveStats } from './lib/analytics';
import { Navbar } from './components/Navbar';
import { EraStreamgraph } from './components/EraStreamgraph';
import { ReviewLedger } from './components/ReviewLedger';
import { DiscoverySpikes } from './components/DiscoverySpikes';
import { RewatchSanctuary } from './components/RewatchSanctuary';
import { GranularTimeline } from './components/GranularTimeline';
import { UploadModal } from './components/UploadModal';
import {
  loadArchiveFromDB,
  saveArchiveToDB,
  clearArchiveFromDB,
  loadActiveProfileId,
  saveActiveProfileId
} from './lib/storage';

export function App() {
  const [activeProfileId, setActiveProfileId] = useState<ProfileId>(() => loadActiveProfileId());
  const archiveBundle = useMemo(() => getProfileBundle(activeProfileId), [activeProfileId]);

  const [records, setRecords] = useState<FilmRecord[]>(() =>
    getProfileBundle(loadActiveProfileId()).records
  );
  const [isCustomData, setIsCustomData] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('river');
  const [theme, setTheme] = useState<'oled' | 'criterion'>(() => {
    try {
      const saved = localStorage.getItem('cinema_chronicle_theme');
      if (saved === 'oled' || saved === 'criterion') return saved;
    } catch {}
    return 'criterion';
  });

  const [isUploadOpen, setIsUploadOpen] = useState<boolean>(false);
  const [reviewJumpTitle, setReviewJumpTitle] = useState<string | null>(null);

  // Sync active archive records & check per-profile IndexedDB override on profile switch
  useEffect(() => {
    let isMounted = true;
    saveActiveProfileId(activeProfileId);
    setRecords(archiveBundle.records);
    setIsCustomData(false);

    loadArchiveFromDB(activeProfileId).then((saved) => {
      if (isMounted && saved && saved.records.length > 0) {
        setRecords(saved.records);
        setIsCustomData(true);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [activeProfileId, archiveBundle]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('cinema_chronicle_theme', theme);
    } catch {}
  }, [theme]);

  const stats = useMemo(() => {
    return computeArchiveStats(records);
  }, [records]);

  const handleSwitchProfile = (nextId: ProfileId) => {
    if (nextId === activeProfileId) return;
    setReviewJumpTitle(null);
    setActiveProfileId(nextId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCustomDataLoaded = (newRecords: FilmRecord[], filename: string = 'Letterboxd Export') => {
    setRecords(newRecords);
    setIsCustomData(true);
    saveArchiveToDB(newRecords, filename, activeProfileId);
  };

  const handleResetData = () => {
    setRecords(archiveBundle.records);
    setIsCustomData(false);
    clearArchiveFromDB(activeProfileId);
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
        activeProfileId={activeProfileId}
        onSwitchProfile={handleSwitchProfile}
        archiveBundle={archiveBundle}
        isCustomData={isCustomData}
        onOpenUpload={() => setIsUploadOpen(true)}
        onResetData={handleResetData}
      />

      {/* Main Content Area — Immediate First-Viewport Immersion */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6 pb-36 sm:pb-40 space-y-8 sm:space-y-12">
        {activeTab === 'river' && (
          <EraStreamgraph
            key={`river-${activeProfileId}`}
            records={records}
            archiveBundle={archiveBundle}
            onSelectFilmReview={handleJumpToFilmReview}
          />
        )}

        {activeTab === 'ledger' && (
          <ReviewLedger
            key={`ledger-${activeProfileId}`}
            records={records}
            archiveBundle={archiveBundle}
            initialSearchTitle={reviewJumpTitle}
            onClearInitialSearch={() => setReviewJumpTitle(null)}
          />
        )}

        {activeTab === 'directors' && (
          <DiscoverySpikes
            key={`directors-${activeProfileId}`}
            records={records}
            archiveBundle={archiveBundle}
            onOpenReview={handleJumpToFilmReview}
          />
        )}

        {activeTab === 'sanctuary' && (
          <RewatchSanctuary
            key={`sanctuary-${activeProfileId}`}
            records={records}
            archiveBundle={archiveBundle}
            onOpenReview={handleJumpToFilmReview}
          />
        )}

        {activeTab === 'lens' && (
          <GranularTimeline
            key={`lens-${activeProfileId}`}
            records={records}
            archiveBundle={archiveBundle}
            onOpenReview={handleJumpToFilmReview}
          />
        )}
      </main>

      {/* Letterboxd CSV Ingest Modal */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onDataLoaded={handleCustomDataLoaded}
        archiveBundle={archiveBundle}
      />

      {/* Archival Colophon Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] pt-6 pb-36 sm:pb-32 text-xs text-[var(--text-muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a359]" />
            <span className="font-editorial italic text-sm text-[var(--text-secondary)]">
              {archiveBundle.footerTagline}
            </span>
          </div>

          <div className="flex items-center gap-4 font-tabular text-[11px]">
            <span>{archiveBundle.yearRangeLabel}</span>
            <span>·</span>
            <span>
              {stats.totalBoxdFilms} Films · {stats.totalWrittenReviews} Written Reviews
            </span>
            <span>·</span>
            <span>100% Local-First Execution</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
