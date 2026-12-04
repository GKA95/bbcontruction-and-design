import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { RoutePath } from '../config/company';

const VALID_PATHS: ReadonlySet<string> = new Set<RoutePath>([
  '/',
  '/about',
  '/services',
  '/architectural-design',
  '/projects-gallery',
  '/our-approach',
  '/diaspora-enquiries',
  '/resources',
  '/faq',
  '/contact',
  '/request-quotation',
  '/privacy-policy',
]);

function normalizePath(rawPath: string): RoutePath {
  const cleaned = rawPath.replace(/\/+$/, '') || '/';
  return VALID_PATHS.has(cleaned) ? (cleaned as RoutePath) : '/';
}

interface RouterContextValue {
  currentPath: RoutePath;
  navigate: (path: RoutePath, prefill?: Record<string, string>) => void;
  routeState: Record<string, string>;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );
  const [routeState, setRouteState] = useState<Record<string, string>>({});

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: RoutePath, prefill?: Record<string, string>) => {
    const next = normalizePath(path);
    setRouteState(prefill ?? {});
    if (window.location.pathname !== next) {
      window.history.pushState(null, '', next);
    }
    setCurrentPath(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, navigate, routeState }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
