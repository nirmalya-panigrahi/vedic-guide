import React, { useState } from 'react';
import { Search, Menu, X, Clock, Network, Compass, MoreHorizontal, Scale } from 'lucide-react';
import { useExplorer } from '../../context/ExplorerContext';
import { uiCopy } from '../../i18n/uiCopy';

export const TopBar: React.FC = () => {
  const {
    pathname,
    navigate,
    skepticMode,
    toggleSkepticMode,
    skepticBannerVisible,
    dismissSkepticBanner,
    setSearchOpen,
  } = useExplorer();

  const navItems = [
    { label: uiCopy.nav.timeline, href: '/timeline' },
    { label: uiCopy.nav.concepts, href: '/concepts' },
    { label: uiCopy.nav.paths, href: '/paths' },
    { label: uiCopy.nav.glossary, href: '/glossary' },
  ];

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href + '/'));

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#EDEBF3]/95 backdrop-blur-sm border-b border-[#161A3D]/12 text-[#161A3D]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="font-serif-latin font-semibold text-base md:text-lg tracking-tight text-[#161A3D] whitespace-nowrap shrink-0 hover:text-[#3A3F7A] transition-colors"
          >
            {uiCopy.site.brand}
          </a>

          {/* Zone 2: Clean single-line text navigation (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-sans-ui"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'border-[#D99A00] text-[#161A3D] font-bold'
                      : 'border-transparent text-[#161A3D]/75 hover:text-[#161A3D] hover:border-[#161A3D]/30'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Search + Persistent Skeptic Mode Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search (Press /)"
              className="w-10 h-10 flex items-center justify-center text-[#161A3D]/80 hover:text-[#161A3D] hover:bg-[#161A3D]/8 rounded-full transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleSkepticMode}
              aria-pressed={skepticMode}
              aria-label={`${uiCopy.nav.skepticMode}: ${skepticMode ? uiCopy.skeptic.on : uiCopy.skeptic.off}`}
              title={`${uiCopy.nav.skepticMode}: ${skepticMode ? uiCopy.skeptic.on : uiCopy.skeptic.off}`}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer border ${
                skepticMode
                  ? 'bg-[#161A3D] text-[#D99A00] border-[#161A3D]'
                  : 'bg-transparent text-[#161A3D]/80 border-[#161A3D]/25 hover:text-[#161A3D] hover:border-[#161A3D]'
              }`}
            >
              <Scale className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Dismissible once-per-session Skeptic Mode banner */}
      {skepticBannerVisible && (
        <div
          role="status"
          className="bg-[#161A3D] text-[#EDEBF3] border-b border-[#D99A00]/40 px-4 py-2.5"
        >
          <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4 text-xs md:text-sm font-sans-ui">
            <p>{uiCopy.skeptic.banner}</p>
            <button
              type="button"
              onClick={dismissSkepticBanner}
              className="px-3 py-1 rounded-full border border-[#EDEBF3]/30 text-xs font-bold hover:bg-[#EDEBF3]/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {uiCopy.skeptic.dismiss}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const MobileBottomBar: React.FC = () => {
  const { pathname, navigate, setSearchOpen } = useExplorer();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href + '/'));

  const go = (to: string) => {
    setMoreOpen(false);
    navigate(to);
  };

  return (
    <>
      {moreOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-[#161A3D]/60 flex items-end"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full bg-[#EDEBF3] text-[#161A3D] border-t border-[#161A3D]/25 p-5 pb-20 space-y-2"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="More pages"
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#161A3D]/12">
              <span className="font-sans-ui font-bold text-sm">More sections</span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {[
              { label: uiCopy.nav.glossary, href: '/glossary' },
              { label: uiCopy.nav.pronunciation, href: '/pronunciation' },
              { label: uiCopy.nav.method, href: '/method' },
            ].map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => go(item.href)}
                className="w-full text-left px-3 py-3 min-h-[44px] font-serif-latin text-base hover:bg-[#161A3D]/8 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMoreOpen(false);
                setSearchOpen(true);
              }}
              className="w-full text-left px-3 py-3 min-h-[44px] font-sans-ui font-bold text-sm text-[#3A3F7A] hover:bg-[#161A3D]/8 cursor-pointer"
            >
              Search concepts & glossary
            </button>
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#EDEBF3] border-t border-[#161A3D]/15 h-14 grid grid-cols-4 text-[11px] font-sans-ui"
      >
        <button
          type="button"
          onClick={() => go('/timeline')}
          className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
            isActive('/timeline') ? 'text-[#161A3D] font-bold' : 'text-[#161A3D]/70'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>{uiCopy.nav.timeline}</span>
        </button>

        <button
          type="button"
          onClick={() => go('/concepts')}
          className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
            isActive('/concepts') ? 'text-[#161A3D] font-bold' : 'text-[#161A3D]/70'
          }`}
        >
          <Network className="w-4 h-4" />
          <span>{uiCopy.nav.concepts}</span>
        </button>

        <button
          type="button"
          onClick={() => go('/paths')}
          className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
            isActive('/paths') ? 'text-[#161A3D] font-bold' : 'text-[#161A3D]/70'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>{uiCopy.nav.paths}</span>
        </button>

        <button
          type="button"
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
          className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
            moreOpen || isActive('/glossary') || isActive('/method') || isActive('/pronunciation')
              ? 'text-[#161A3D] font-bold'
              : 'text-[#161A3D]/70'
          }`}
        >
          {moreOpen ? <Menu className="w-4 h-4" /> : <MoreHorizontal className="w-4 h-4" />}
          <span>{uiCopy.nav.more}</span>
        </button>
      </nav>
    </>
  );
};

export const SiteFooter: React.FC = () => {
  const { navigate } = useExplorer();

  const links = [
    { label: uiCopy.nav.timeline, href: '/timeline' },
    { label: uiCopy.nav.concepts, href: '/concepts' },
    { label: uiCopy.nav.paths, href: '/paths' },
    { label: uiCopy.nav.pronunciation, href: '/pronunciation' },
    { label: uiCopy.nav.glossary, href: '/glossary' },
    { label: uiCopy.nav.method, href: '/method' },
  ];

  return (
    <footer className="bg-[#161A3D] text-[#EDEBF3] border-t border-[#EDEBF3]/15 py-12 pb-24 md:pb-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2 max-w-md">
          <div className="font-serif-latin text-lg font-semibold">{uiCopy.site.fullTitle}</div>
          <p className="text-xs font-sans-ui text-[#EDEBF3]/75 leading-relaxed">
            {uiCopy.site.footerNote}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-sans-ui">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                navigate(link.href);
              }}
              className="text-[#EDEBF3]/85 hover:text-[#D99A00] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};
