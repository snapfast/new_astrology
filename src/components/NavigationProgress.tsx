'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export const NAVIGATION_START_EVENT = 'app:navigation-start';

export function dispatchNavigationStart(href?: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(NAVIGATION_START_EVENT, { detail: href }));
  }
}

export default function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const stepTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRouteKey = `${pathname}?${searchParams.toString()}`;
  const lastRouteKeyRef = useRef(activeRouteKey);

  const clearTimers = useCallback(() => {
    for (const timer of stepTimersRef.current) {
      clearTimeout(timer);
    }
    stepTimersRef.current = [];
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const startProgress = useCallback(() => {
    clearTimers();
    setVisible(true);
    setProgress(22);

    stepTimersRef.current.push(
      setTimeout(() => setProgress((prev) => (prev > 0 && prev < 58 ? 58 : prev)), 90),
      setTimeout(() => setProgress((prev) => (prev > 0 && prev < 84 ? 84 : prev)), 320)
    );

    // Clear bar automatically if navigation is canceled or fails to commit.
    safetyTimerRef.current = setTimeout(() => {
      setProgress(100);
      stepTimersRef.current.push(
        setTimeout(() => {
          setVisible(false);
          setProgress(0);
        }, 180)
      );
    }, 8000);
  }, [clearTimers]);

  const finishProgress = useCallback(() => {
    clearTimers();
    setProgress(100);
    stepTimersRef.current.push(
      setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 180)
    );
  }, [clearTimers]);

  useEffect(() => {
    if (lastRouteKeyRef.current !== activeRouteKey) {
      lastRouteKeyRef.current = activeRouteKey;
      finishProgress();
    }
  }, [activeRouteKey, finishProgress]);

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        const currentPathAndSearch = `${window.location.pathname}${window.location.search}`;
        const nextPathAndSearch = `${nextUrl.pathname}${nextUrl.search}`;
        if (currentPathAndSearch === nextPathAndSearch) return;
        startProgress();
      } catch {
        // Ignore malformed href strings cleanly.
      }
    };

    const handleCustomStart = () => startProgress();
    const handlePopState = () => startProgress();

    document.addEventListener('click', handleDocumentClick, true);
    window.addEventListener(NAVIGATION_START_EVENT, handleCustomStart);
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
      window.removeEventListener(NAVIGATION_START_EVENT, handleCustomStart);
      window.removeEventListener('popstate', handlePopState);
      clearTimers();
    };
  }, [startProgress, clearTimers]);

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 z-[1000] h-[3px] pointer-events-none transition-opacity duration-200 print:hidden ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className="h-full bg-gradient-to-r from-primary via-accent to-primary transition-[width] duration-200 ease-out shadow-[0_0_8px_rgba(255,89,0,0.45)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
