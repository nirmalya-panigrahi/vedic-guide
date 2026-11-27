import React from 'react';
import { ExplorerProvider, useExplorer } from './context/ExplorerContext';
import { TopBar, MobileBottomBar, SiteFooter } from './components/layout/SiteChrome';
import { SearchModal } from './components/search/SearchModal';
import { HomePage } from './pages/HomePage';
import { TimelinePage } from './pages/TimelinePage';
import { ConceptsExplorerPage } from './pages/ConceptsExplorerPage';
import { ConceptDetailPage } from './pages/ConceptDetailPage';
import { ReadingPathsPage } from './pages/ReadingPathsPage';
import { PronunciationPage } from './pages/PronunciationPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { MethodPage } from './pages/MethodPage';

function AppRoutes() {
  const { pathname } = useExplorer();

  let page: React.ReactNode;
  if (pathname === '/' || pathname === '') {
    page = <HomePage />;
  } else if (pathname === '/timeline') {
    page = <TimelinePage />;
  } else if (pathname === '/concepts') {
    page = <ConceptsExplorerPage />;
  } else if (pathname.startsWith('/concepts/')) {
    const id = pathname.replace('/concepts/', '').split('/')[0];
    page = <ConceptDetailPage conceptId={id} />;
  } else if (pathname === '/paths') {
    page = <ReadingPathsPage />;
  } else if (pathname.startsWith('/paths/')) {
    const id = pathname.replace('/paths/', '').split('/')[0];
    page = <ReadingPathsPage selectedPathId={id} />;
  } else if (pathname === '/pronunciation') {
    page = <PronunciationPage />;
  } else if (pathname === '/glossary') {
    page = <GlossaryPage />;
  } else if (pathname === '/method') {
    page = <MethodPage />;
  } else {
    page = <HomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#161A3D] focus:text-[#EDEBF3] focus:px-4 focus:py-2 focus:text-sm focus:font-sans-ui"
      >
        Skip to main content
      </a>
      <TopBar />
      <main id="main-content" className="flex-1">
        {page}
      </main>
      <SiteFooter />
      <MobileBottomBar />
      <SearchModal />
    </div>
  );
}

export default function App() {
  return (
    <ExplorerProvider>
      <AppRoutes />
    </ExplorerProvider>
  );
}
