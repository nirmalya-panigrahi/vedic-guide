import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { conceptsById } from '../data/vedicData';
import { uiCopy } from '../i18n/uiCopy';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function stripBasePath(fullPath: string, baseUrl: string = import.meta.env.BASE_URL): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  if (normalizedBase && normalizedBase !== '/' && fullPath.startsWith(normalizedBase)) {
    const stripped = fullPath.slice(normalizedBase.length);
    return stripped.startsWith('/') ? stripped : `/${stripped}`;
  }
  return fullPath || '/';
}

export function withBasePath(routePath: string, baseUrl: string = import.meta.env.BASE_URL): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const cleanRoute = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (normalizedBase && normalizedBase !== '/') {
    return `${normalizedBase}${cleanRoute}`;
  }
  return cleanRoute;
}

interface ExplorerContextValue {
  pathname: string;
  navigate: (to: string) => void;
  skepticMode: boolean;
  toggleSkepticMode: () => void;
  skepticBannerVisible: boolean;
  dismissSkepticBanner: () => void;
  visitedConcepts: Set<string>;
  markConceptVisited: (id: string) => void;
  toggleConceptVisited: (id: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  reducedMotion: boolean;
}

const ExplorerContext = createContext<ExplorerContextValue | null>(null);

export function ExplorerProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return stripBasePath(window.location.pathname || '/');
    }
    return '/';
  });

  const [skepticMode, setSkepticMode] = useState(false);
  const [skepticBannerDismissed, setSkepticBannerDismissed] = useState(false);
  const [hasActivatedSkepticOnce, setHasActivatedSkepticOnce] = useState(false);
  const [visitedConcepts, setVisitedConcepts] = useState<Set<string>>(() => new Set());
  const [searchOpen, setSearchOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onPopState = () => {
      setPathname(stripBasePath(window.location.pathname || '/'));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keyboard shortcut "/" to open search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !searchOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  // Update document title & description dynamically per route (SEO requirement)
  useEffect(() => {
    let title: string = uiCopy.site.fullTitle;
    let description: string = uiCopy.site.tagline;

    if (pathname.startsWith('/concepts/')) {
      const id = pathname.replace('/concepts/', '').split('/')[0];
      const concept = conceptsById[id];
      if (concept) {
        title = `${concept.term_iast} (${concept.term_devanagari}) — ${uiCopy.site.fullTitle}`;
        description = concept.pronunciation_and_tldr.tldr;
      }
    } else if (pathname === '/concepts') {
      title = `Concept Explorer — ${uiCopy.site.fullTitle}`;
    } else if (pathname === '/timeline') {
      title = `Timeline & The Big Jump — ${uiCopy.site.fullTitle}`;
    } else if (pathname.startsWith('/paths')) {
      title = `Reading Paths — ${uiCopy.site.fullTitle}`;
    } else if (pathname === '/pronunciation') {
      title = `Pronunciation Guide — ${uiCopy.site.fullTitle}`;
    } else if (pathname === '/glossary') {
      title = `Glossary — ${uiCopy.site.fullTitle}`;
    } else if (pathname === '/method') {
      title = `Method & Skeptic Audit — ${uiCopy.site.fullTitle}`;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    // Track visited concept automatically when landing on its page
    if (pathname.startsWith('/concepts/')) {
      const id = pathname.replace('/concepts/', '').split('/')[0];
      if (conceptsById[id]) {
        setVisitedConcepts((prev) => {
          if (prev.has(id)) return prev;
          const next = new Set(prev);
          next.add(id);
          return next;
        });
      }
    }
  }, [pathname]);

  const navigate = useCallback(
    (to: string) => {
      const cleanTo = stripBasePath(to);
      const [cleanPath] = cleanTo.split('?');
      const targetPath = cleanPath || '/';
      if (cleanTo === pathname && !cleanTo.includes('?')) {
        window.scrollTo?.({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }
      window.history.pushState({}, '', withBasePath(cleanTo));
      setPathname(targetPath);
      window.scrollTo?.({ top: 0, behavior: 'auto' });
    },
    [pathname, reducedMotion],
  );

  const toggleSkepticMode = useCallback(() => {
    setSkepticMode((prev) => {
      const next = !prev;
      if (next) {
        setHasActivatedSkepticOnce(true);
      }
      return next;
    });
  }, []);

  const dismissSkepticBanner = useCallback(() => {
    setSkepticBannerDismissed(true);
  }, []);

  const markConceptVisited = useCallback((id: string) => {
    setVisitedConcepts((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const toggleConceptVisited = useCallback((id: string) => {
    setVisitedConcepts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const skepticBannerVisible =
    skepticMode && hasActivatedSkepticOnce && !skepticBannerDismissed;

  return (
    <ExplorerContext.Provider
      value={{
        pathname,
        navigate,
        skepticMode,
        toggleSkepticMode,
        skepticBannerVisible,
        dismissSkepticBanner,
        visitedConcepts,
        markConceptVisited,
        toggleConceptVisited,
        searchOpen,
        setSearchOpen,
        reducedMotion,
      }}
    >
      {children}
    </ExplorerContext.Provider>
  );
}

export function useExplorer() {
  const ctx = useContext(ExplorerContext);
  if (!ctx) throw new Error('useExplorer must be used inside ExplorerProvider');
  return ctx;
}
