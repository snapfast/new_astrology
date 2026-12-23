'use client';

import { useState, useEffect, useRef } from 'react';

const TRANSLATIONS = {
  en: {
    backToTop: 'Back to Top',
  }
};

const BackToTop = () => {
  const t = TRANSLATIONS.en;
  const [isVisible, setIsVisible] = useState(false);
  const isThrottled = useRef(false);
  const hasPendingScroll = useRef(false);
  const throttleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    const handleScroll = () => {
      if (!isThrottled.current) {
        updateVisibility();
        isThrottled.current = true;
        hasPendingScroll.current = false;
        throttleTimerRef.current = setTimeout(() => {
          isThrottled.current = false;
          if (hasPendingScroll.current) {
            hasPendingScroll.current = false;
            updateVisibility();
          }
        }, 200);
      } else {
        hasPendingScroll.current = true;
      }
    };

    updateVisibility();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (throttleTimerRef.current) {
        clearTimeout(throttleTimerRef.current);
      }
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-all duration-500 active:scale-95 border border-outline/20 shadow-lg z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
      }`}
      aria-label={t.backToTop}
      title={t.backToTop}
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
    >
      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_upward</span>
    </button>
  );
};

export default BackToTop;
