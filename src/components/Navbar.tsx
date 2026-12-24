'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Logo from './Logo';
import { sendGAEvent } from '@next/third-parties/google';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { getGroupedStotras } from '@/lib/stotras';

const TRANSLATIONS = {
  en: {
    home: 'Home',
    freeHoroscope: 'Free Horoscope',
    panchang: 'Panchang',
    panchPakshi: 'Panch Pakshi',
    biorhythm: 'Biorhythm',
    tools: 'Tools',
    stotras: 'Stotras',
    about: 'About',
    blog: 'Blog',
    reviews: 'Reviews',
    donate: 'Donate',
    bookNow: 'Book Now',
    bookConsultation: 'Book a Consultation',
    switchLanguage: 'Switch Language / भाषा बदलें',
    openMenu: 'Open Menu',
    closeMenu: 'Close Menu',
    faq: 'FAQ'
  }
};

const Navbar = () => {
  const t = TRANSLATIONS.en;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useFocusTrap(isMenuOpen);
  const pathname = usePathname();
  const router = useRouter();

  const handleBookNowClick = () => {
    sendGAEvent({ event: 'action_click', action_name: 'navbar_book_now' });
    if (pathname !== '/book-astrology-reading-online') {
      setPendingHref('/book-astrology-reading-online');
    }
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const handleLinkClick = (href?: string) => {
    if (href && pathname !== href) {
      setPendingHref(href);
    }
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const closeMenu = () => setIsMenuOpen(false);

  // Close menus on route change
  useEffect(() => {
    closeMenu();
    setOpenDropdown(null);
    setPendingHref(null);
  }, [pathname]);

  // Close dropdown menus and mobile menu on Escape or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Listen for custom openBookingModal event
  useEffect(() => {
    const handleOpenModal = () => router.push('/book-astrology-reading-online');
    window.addEventListener('openBookingModal', handleOpenModal);
    return () => window.removeEventListener('openBookingModal', handleOpenModal);
  }, [router]);

  // Lock scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = originalOverflow || '';
      };
    }
  }, [isMenuOpen]);

  type NavSubLink = {
    name: string;
    href: string;
    highlight?: boolean;
    sectionLabel?: string;
  };

  type NavLink = {
    name: string;
    href?: string;
    highlight?: boolean;
    subLinks?: NavSubLink[];
  };

  const { stotrams, stutis } = getGroupedStotras();

  const navLinks: NavLink[] = [
    { name: t.home, href: '/' },
    { name: t.freeHoroscope, href: '/free-horoscope' },
    { name: t.reviews, href: '/reviews' },
    { name: t.donate, href: '/donate' },
    { name: t.about, href: '/about' },
    {
      name: t.tools,
      subLinks: [
        { name: t.panchang, href: '/panchang' },
        { name: 'Transits (Gochar)', href: '/transits' },
        { name: 'Transits Table', href: '/transits-table' },
        { name: 'Transits per Ascendant', href: '/transits-per-ascendant' },
        { name: 'Planetary Hours (Hora)', href: '/hora' },
        { name: 'KP Prashna', href: '/kp-horary' },
        { name: 'Panch Pakshi', href: '/panch-pakshi' },
        { name: 'Biorhythm', href: '/biorhythm' },
        { name: 'Numerology', href: '/numerology' },
        { name: 'Birth Time Rectification (BTR)', href: '/btr' },
        { name: 'FAQ', href: '/faq' }
      ]
    },
    {
      name: t.stotras,
      subLinks: [
        { name: 'All Stotras & Stutis', href: '/stotras' },
        ...stotrams.map((item, idx) => ({
          name: item.navLabel,
          href: item.href,
          sectionLabel: idx === 0 ? 'Stotras' : undefined,
        })),
        ...stutis.map((item, idx) => ({
          name: item.navLabel,
          href: item.href,
          sectionLabel: idx === 0 ? 'Stutis' : undefined,
        })),
      ],
    },
  ];

  return (
    <>
    <nav className="fixed top-0 w-full z-50 bg-white/95  border-b border-outline/20 antialiased print:hidden">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 py-2 md:px-8 md:py-4 w-full">
        <div className="flex items-center shrink-0">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden p-2 -ml-2 text-on-surface flex items-center justify-center hover:bg-black/5 active:bg-black/10 active:scale-95 rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-label={t.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="material-symbols-outlined !text-2xl" aria-hidden="true">menu</span>
          </button>

          {/* Logo - Hidden on mobile, visible on desktop */}
          <Link href="/" className="hidden md:block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 rounded-lg">
            <Logo />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div ref={navContainerRef} className="hidden md:flex items-center md:gap-5 lg:gap-8 font-medium text-sm text-on-surface font-body">
          {navLinks.filter(link => link.href !== '/').map((link) => {
            if (link.subLinks) {
              const isSubActive = link.subLinks.some(subLink => pathname === subLink.href);
              const isSubPending = link.subLinks.some(subLink => pendingHref === subLink.href);
              const isDropdownOpen = openDropdown === link.name;
              return (
                <div key={link.name} className="relative group">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(prev => (prev === link.name ? null : link.name))}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                    className={`flex items-center gap-1.5 transition-all duration-200 hover:text-on-surface active:scale-95 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm ${
                      isSubPending
                        ? 'text-primary font-semibold'
                        : isSubActive
                          ? 'text-on-surface font-semibold underline underline-offset-8 decoration-accent/40'
                          : 'text-on-surface'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isSubPending && (
                      <span className="inline-block w-3 h-3 rounded-full border-2 border-primary border-t-transparent animate-spin" aria-hidden="true" />
                    )}
                  </button>
                  <div className={`absolute top-full left-0 mt-2 min-w-[14rem] w-auto max-w-xs bg-white rounded-xl shadow-lg border border-outline/20 transition-all duration-200 z-50 ${
                    isDropdownOpen
                      ? 'opacity-100 visible'
                      : 'opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible'
                  }`}>
                    <div className="py-2">
                      {link.subLinks.map(subLink => (
                        <div key={subLink.href}>
                          {subLink.sectionLabel && (
                            <div className="px-4 pt-2 pb-1 mt-1 border-t border-outline/10 text-[10px] font-label uppercase tracking-wider text-on-surface/55 font-semibold">
                              {subLink.sectionLabel}
                            </div>
                          )}
                          <Link
                            href={subLink.href}
                            prefetch={hoveredHref === subLink.href ? true : undefined}
                            onMouseEnter={() => setHoveredHref(subLink.href)}
                            onFocus={() => setHoveredHref(subLink.href)}
                            onTouchStart={() => setHoveredHref(subLink.href)}
                            onClick={() => handleLinkClick(subLink.href)}
                            className={`flex items-center justify-between gap-2 px-4 py-2 text-sm hover:bg-surface-container-high active:bg-surface-container-high/80 active:scale-[0.98] transition-all whitespace-nowrap ${
                              pendingHref === subLink.href
                                ? 'text-primary font-semibold bg-surface-container-low'
                                : pathname === subLink.href
                                  ? 'text-accent font-semibold'
                                  : 'text-on-surface'
                            }`}
                          >
                            <span>{subLink.name}</span>
                            {pendingHref === subLink.href && (
                              <span className="inline-block w-3 h-3 rounded-full border-2 border-primary border-t-transparent animate-spin shrink-0" aria-hidden="true" />
                            )}
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            const isActive = pathname === link.href;
            const isPending = pendingHref === link.href;
            return (
              <Link
                key={link.href || link.name}
                href={link.href || '/'}
                prefetch={true}
                onClick={() => handleLinkClick(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 transition-all duration-200 hover:text-on-surface active:scale-95 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm ${
                  isPending
                    ? 'text-primary font-semibold'
                    : isActive
                      ? 'text-on-surface font-semibold underline underline-offset-8 decoration-accent/40'
                      : link.highlight
                        ? 'text-accent font-medium'
                        : 'text-on-surface'
                }`}
              >
                <span>{link.name}</span>
                {isPending && (
                  <span className="inline-block w-3 h-3 rounded-full border-2 border-primary border-t-transparent animate-spin" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          {/* Reviews Link - Mobile Only */}
          <Link
            href="/reviews"
            className="md:hidden text-on-surface px-3 py-2 rounded-full font-medium text-[11px] tracking-[0.05em] hover:bg-black/5 active:bg-black/10 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            {t.reviews}
          </Link>

          <Link
            prefetch={true}
            href="/book-astrology-reading-online"
            onClick={handleBookNowClick}
            className="btn-primary inline-flex items-center justify-center gap-1.5 px-4 md:px-8 py-2.5 text-[11px] md:text-sm tracking-[0.1em]"
          >
            <span>{t.bookNow}</span>
            {pendingHref === '/book-astrology-reading-online' && (
              <span className="inline-block w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" aria-hidden="true" />
            )}
          </Link>
        </div>
      </div>
    </nav>

    {/* Mobile Menu Overlay - Moved outside nav for better stacking and background control */}
    {isMenuOpen && (
    <div
      id="mobile-menu"
      ref={mobileMenuRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 bg-surface z-[100] md:hidden animate-drawer-in"
    >
      <div className="flex flex-col h-full p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-8 shrink-0">
          <Link href="/" onClick={closeMenu} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg">
            <Logo />
          </Link>
          <button
            onClick={closeMenu}
            className="p-2 -mr-2 text-on-surface hover:bg-black/5 active:bg-black/10 active:scale-95 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-label={t.closeMenu}
          >
            <span className="material-symbols-outlined !text-2xl" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {navLinks.map((link, idx) => {
            if (link.subLinks) {
              const isSubActive = link.subLinks.some(subLink => pathname === subLink.href);
              return (
                <div
                  key={link.name}
                  className="px-1 flex flex-col gap-2 animate-nav-item"
                  style={{ animationDelay: `${idx * 50 + 50}ms` }}
                >
                  <div className={`text-lg font-semibold tracking-wide py-1 block ${isSubActive ? 'text-accent' : 'text-on-surface'}`}>
                    {link.name}
                  </div>
                  <div className="flex flex-col gap-2 pl-4 border-l-2 border-outline/30 my-1">
                    {link.subLinks.map(subLink => {
                      const isActive = pathname === subLink.href;
                      return (
                        <div key={subLink.href}>
                          {subLink.sectionLabel && (
                            <div className="pt-2 pb-0.5 text-[10px] font-label uppercase tracking-wider text-on-surface/55 font-semibold">
                              {subLink.sectionLabel}
                            </div>
                          )}
                          <Link
                            href={subLink.href}
                            onClick={() => handleLinkClick(subLink.href)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`text-base font-normal py-0.5 block transition-all active:scale-[0.98] active:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg ${
                              isActive ? 'text-accent font-medium' : 'text-on-surface/80 hover:text-on-surface'
                            }`}
                          >
                            {subLink.name}
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            }

            const isActive = pathname === link.href;
            return (
              <div
                key={link.href || link.name}
                className="px-1 animate-nav-item"
                style={{ animationDelay: `${idx * 50 + 50}ms` }}
              >
                <Link
                  href={link.href || '/'}
                  onClick={() => handleLinkClick(link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-lg font-medium tracking-wide py-1 block transition-all active:scale-[0.98] active:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg ${
                    isActive ? 'text-accent font-semibold' : link.highlight ? 'text-accent' : 'text-on-surface hover:text-accent'
                  }`}
                >
                  {link.name}
                </Link>
              </div>
            );
          })}
        </div>

        <div
          className="mt-auto pt-6 pb-6 border-t border-outline/20 shrink-0 animate-nav-item"
          style={{ animationDelay: `${navLinks.length * 50 + 100}ms` }}
        >
          <Link
            href="/book-astrology-reading-online"
            onClick={handleBookNowClick}
            className="btn-primary block w-full py-3.5 text-xs tracking-[0.1em] text-center shadow-lg"
          >
            {t.bookConsultation}
          </Link>

          <div className="flex flex-col items-center mt-6 gap-2">
            <p className="text-base text-accent font-hindi">
              ॥ ॐ नमो भगवते वासुदेवाय नमः ॥
            </p>
          </div>
        </div>
      </div>
    </div>
    )}

  </>
  );
};

export default Navbar;
