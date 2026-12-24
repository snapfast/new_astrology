'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sendGAEvent } from '@next/third-parties/google';

const ALL_CARDS = [
  {
    id: 'kundli',
    href: '/free-horoscope',
    icon: 'auto_stories',
    title: 'Free Kundli Online',
    desc: 'Get accurate Janam Kundli charts and astrological calculations.',
    action: 'Generate Chart',
    gaAction: 'explore_kundli',
    paths: ['/free-horoscope', '/horoscope', '/horoscope/compact']
  },
  {
    id: 'panchang',
    href: '/panchang',
    icon: 'wb_sunny',
    title: 'Daily Panchang',
    desc: "View today's Tithi, Nakshatra, Yoga, and Auspicious Muhurtas.",
    action: 'Check Panchang',
    gaAction: 'explore_panchang',
    paths: ['/panchang']
  },
  {
    id: 'panch-pakshi',
    href: '/panch-pakshi',
    icon: 'flight',
    title: 'Panch Pakshi',
    desc: 'Find your birth bird and understand daily peak activity times.',
    action: 'Find Birth Bird',
    gaAction: 'explore_pakshi',
    paths: ['/panch-pakshi']
  },
  {
    id: 'transits',
    href: '/transits',
    icon: 'sync_alt',
    title: 'Planetary Transits',
    desc: 'Track past and future planetary movements across signs and asterisms.',
    action: 'Track Transits',
    gaAction: 'explore_transits',
    paths: ['/transits']
  },
  {
    id: 'biorhythm',
    href: '/biorhythm',
    icon: 'insights',
    title: 'Personal Biorhythms',
    desc: 'Understand your physical, emotional, and intellectual energy cycles.',
    action: 'Check Biorhythm',
    gaAction: 'explore_biorhythm',
    paths: ['/biorhythm']
  },
  {
    id: 'hora',
    href: '/hora',
    icon: 'hourglass_empty',
    title: 'Planetary Hours (Hora)',
    desc: 'Vedic planetary hours for choosing auspicious timings (muhurtas).',
    action: 'View Hora',
    gaAction: 'explore_hora',
    paths: ['/hora']
  },
  {
    id: 'transits-table',
    href: '/transits-table',
    icon: 'table_chart',
    title: 'Transits Table',
    desc: 'View current live astrological positions of all Vedic planets in a compact table view.',
    action: 'View Table',
    gaAction: 'explore_transits_table',
    paths: ['/transits-table']
  },
  {
    id: 'transits-ascendant',
    href: '/transits-per-ascendant',
    icon: 'grid_view',
    title: 'Transits per Ascendant',
    desc: 'View daily transit Kundli charts rotated for each of the 12 Ascendants when Lagna is 15°.',
    action: 'View Ascendants',
    gaAction: 'explore_transits_ascendant',
    paths: ['/transits-per-ascendant']
  },

  {
    id: 'numerology',
    href: '/numerology',
    icon: 'looks_one',
    title: 'Numerology',
    desc: 'Discover your Mulank, Bhagyank, and Namank with detailed numerological analysis.',
    action: 'Calculate Now',
    gaAction: 'explore_numerology',
    paths: ['/numerology']
  },
  {
    id: 'booking',
    href: '/book-astrology-reading-online',
    icon: 'chat_bubble',
    title: 'Book Personal Session',
    desc: 'Get solutions for career, relationships, remedies & spiritual path.',
    action: 'Connect Now',
    gaAction: 'explore_booking',
    paths: ['/book-astrology-reading-online']
  },
  {
    id: 'kp-prashna',
    href: '/kp-horary',
    icon: 'help_center',
    title: 'KP Prashna Kundli',
    desc: 'Cast a KP Horary chart with a number between 1-249.',
    action: 'Cast Chart',
    gaAction: 'explore_kp_prashna',
    paths: ['/kp-horary', '/kp-horoscope']
  },
  {
    id: 'btr',
    href: '/btr',
    icon: 'schedule',
    title: 'Birth Time Rectification',
    desc: 'Fine-tune and verify your exact birth time using D1, D9, D24, and D60 charts.',
    action: 'Rectify Time',
    gaAction: 'explore_btr',
    paths: ['/btr']
  },
  {
    id: 'navagraha-stotram',
    href: '/navagraha-stotram',
    icon: 'menu_book',
    title: 'Navagraha Stotram',
    desc: 'Vedic hymn of Sage Veda Vyasa to harmonize and propitiate the nine planets.',
    action: 'Chant Stotram',
    gaAction: 'explore_navagraha_stotram',
    paths: ['/navagraha-stotram']
  },
].map(card => ({
  ...card,
  lowerPaths: card.paths.map(p => p.toLowerCase())
}));

interface ExploreToolsProps {
  currentPath?: string;
  className?: string;
}

const ExploreTools: React.FC<ExploreToolsProps> = ({ currentPath = '', className = '' }) => {
  const pathname = usePathname();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  const filteredCards = useMemo(() => {
    const normalizedPath = currentPath.toLowerCase().trim();

    let bookingCard = null;
    const nonBookingCards = [];

    // Single pass to partition cards and exclude current page
    for (let i = 0; i < ALL_CARDS.length; i++) {
      const card = ALL_CARDS[i];

      // Skip if this card matches the current path cleanly
      let matchesPath = false;
      for (let j = 0; j < card.lowerPaths.length; j++) {
        const lp = card.lowerPaths[j];
        if (normalizedPath === lp || normalizedPath.startsWith(`${lp}/`)) {
          matchesPath = true;
          break;
        }
      }
      if (matchesPath) continue;

      if (card.id === 'booking') {
        bookingCard = card;
      } else {
        nonBookingCards.push(card);
      }
    }

    const result: typeof ALL_CARDS = [];
    const limit = bookingCard ? 3 : 4;
    for (let i = 0; i < Math.min(nonBookingCards.length, limit); i++) {
      result.push(nonBookingCards[i]);
    }
    if (bookingCard) {
      result.push(bookingCard); // Put booking card at the end for consistent layout
    }

    return result;
  }, [currentPath]);

  const handleCardClick = (gaAction: string) => {
    sendGAEvent({ event: 'action_click', action_name: gaAction });
  };

  const sectionTitle = "Explore More Vedic Astrology Tools";
  const sectionDesc = "Align your lifestyle and cosmic energies further. Try our precise astronomical tools and personalized services.";

  return (
    <section className={`py-12 bg-surface-bright relative overflow-hidden border-t border-outline/20 rounded-3xl ${className}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
        <h3 className="text-xl md:text-2xl font-normal mb-2 font-headline text-on-surface">
          {sectionTitle}
        </h3>
        <p className="text-xs md:text-sm text-on-surface/90 font-body mb-8 max-w-xl mx-auto">
          {sectionDesc}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {filteredCards.map((card) => {
            const isPending = pendingHref === card.href;
            return (
              <Link
                key={card.id}
                href={card.href || ''}
                prefetch={hoveredHref === card.href ? true : undefined}
                onMouseEnter={() => setHoveredHref(card.href)}
                onFocus={() => setHoveredHref(card.href)}
                onTouchStart={() => setHoveredHref(card.href)}
                onClick={() => {
                  setPendingHref(card.href);
                  handleCardClick(card.gaAction);
                }}
                className={`bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-95 duration-200 ${
                  isPending ? 'border-primary ring-1 ring-primary/30 opacity-85' : 'border-outline/20'
                }`}
              >
                <div>
                  <span className="material-symbols-outlined text-accent text-3xl mb-3 block" aria-hidden="true">
                    {card.icon}
                  </span>
                  <h4 className="text-sm font-headline text-on-surface mb-1">
                    {card.title}
                  </h4>
                  <p className="text-[11px] text-on-surface/70 leading-relaxed font-body">
                    {card.desc}
                  </p>
                </div>
                <span className="text-[10px] uppercase font-label font-bold text-accent tracking-widest mt-4 flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                  {isPending ? (
                    <>
                      <span className="inline-block w-3 h-3 rounded-full border-2 border-accent border-t-transparent animate-spin" aria-hidden="true" />
                      <span>Opening...</span>
                    </>
                  ) : (
                    <span>{card.action} &rarr;</span>
                  )}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExploreTools;
