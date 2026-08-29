'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './Header';
import LandingView from './LandingView';
import UploadView from './UploadView';
import ProcessingView from './ProcessingView';
import ProfileView from './ProfileView';
import ComparisonView from './ComparisonView';
import Icon from './Icon';
import { candidates } from '../lib/demoData';

export default function DemoApp() {
  const [view, setView] = useState('landing');
  const [fileName, setFileName] = useState('Brian_Okafor_Messy_CV.pdf');
  const [selectedCandidateId, setSelectedCandidateId] = useState(candidates[0].id);

  const selectedCandidate = useMemo(
    () => candidates.find((candidate) => candidate.id === selectedCandidateId) || candidates[0],
    [selectedCandidateId],
  );

  useEffect(() => {
    const syncViewFromUrl = () => {
      const requestedView = window.location.hash.replace('#', '');
      if (['upload', 'profile', 'comparison'].includes(requestedView)) {
        setView(requestedView);
      }
    };

    syncViewFromUrl();
    window.addEventListener('hashchange', syncViewFromUrl);
    return () => window.removeEventListener('hashchange', syncViewFromUrl);
  }, []);

  const navigate = useCallback((nextView) => {
    setView(nextView);
    const nextHash = nextView === 'landing' ? '' : `#${nextView}`;
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${nextHash}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startProcessing = useCallback((nextFileName) => {
    setFileName(nextFileName);
    setSelectedCandidateId(candidates[0].id);
    navigate('processing');
  }, [navigate]);

  const showProfile = useCallback((candidateId = candidates[0].id) => {
    setSelectedCandidateId(candidateId);
    navigate('profile');
  }, [navigate]);

  const completeProcessing = useCallback(() => {
    navigate('profile');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header currentView={view} onNavigate={navigate} />

      {view === 'landing' && (
        <LandingView
          onUpload={() => navigate('upload')}
          onViewProfile={() => showProfile(candidates[0].id)}
          onCompare={() => navigate('comparison')}
        />
      )}

      {view === 'upload' && <UploadView onBack={() => navigate('landing')} onStart={startProcessing} />}

      {view === 'processing' && <ProcessingView fileName={fileName} onComplete={completeProcessing} />}

      {view === 'profile' && (
        <ProfileView
          candidate={selectedCandidate}
          fileName={selectedCandidateId === candidates[0].id ? fileName : `${selectedCandidate.name.replace(' ', '_')}_Resume.pdf`}
          onCompare={() => navigate('comparison')}
          onUpload={() => navigate('upload')}
        />
      )}

      {view === 'comparison' && (
        <ComparisonView
          candidates={candidates}
          onViewProfile={showProfile}
          onUpload={() => navigate('upload')}
        />
      )}

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink text-white"><Icon name="layers" size={14} /></span>
            <span className="text-xs font-semibold text-ink">Resume Intelligence</span>
            <span className="text-xs text-slate-300">·</span>
            <span className="text-xs text-slate-400">Interactive workflow prototype</span>
          </div>
          <p className="text-[11px] text-slate-400">Built to show clearer, faster candidate review.</p>
        </div>
      </footer>
    </div>
  );
}
