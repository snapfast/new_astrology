'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import ExploreTools from '@/components/ExploreTools';
import StotraSubNav from '@/components/StotraSubNav';
import { STOTRAS_BY_SLUG, StotraDocument, StotraVerse } from '@/lib/stotras';

interface StotraVerseCardProps {
  idAttr: string;
  verse: StotraVerse;
  headingAs?: 'h2' | 'h3';
}

const StotraVerseCard: React.FC<StotraVerseCardProps> = ({
  idAttr,
  verse,
  headingAs = 'h2',
}) => {
  const HeadingTag = headingAs;
  return (
    <article
      id={idAttr}
      className="scroll-mt-24 bg-white border border-outline/20 rounded-2xl p-4 md:p-5 shadow-sm transition-all hover:shadow-md"
    >
      <div className="flex items-center justify-between mb-2.5 border-b border-outline/10 pb-2">
        <div className="flex items-center gap-2">
          {verse.icon && (
            <span className="material-symbols-outlined text-accent text-xl" aria-hidden="true">
              {verse.icon}
            </span>
          )}
          <HeadingTag className="text-base md:text-lg font-headline text-on-surface">
            {verse.title}{' '}
            {verse.subtitleHindi && (
              <span className="font-hindi text-on-surface/70 text-sm">({verse.subtitleHindi})</span>
            )}
          </HeadingTag>
        </div>
        <span className="text-xs font-label uppercase px-2.5 py-0.5 bg-surface-container-high rounded-full text-on-surface/80">
          {verse.id}
        </span>
      </div>

      {/* Sanskrit Shloka */}
      <div className="my-2.5 p-3 md:p-4 bg-surface-bright/70 rounded-xl text-center border border-outline/10">
        {verse.sanskrit.map((line, idx) => (
          <p
            key={idx}
            className="text-lg md:text-2xl text-on-surface font-hindi font-medium leading-snug tracking-wide"
          >
            {line}
          </p>
        ))}
      </div>

      {/* Transliteration */}
      <div className="my-2 text-center text-xs md:text-sm text-on-surface/80 italic font-mono space-y-0.5">
        {verse.transliteration.map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>

      {/* Meaning */}
      <div className="mt-3 pt-2.5 border-t border-outline/10 text-xs md:text-sm">
        <p className="text-on-surface/90 leading-relaxed font-body">
          {verse.meaning}
        </p>
      </div>
    </article>
  );
};

interface StotraPageClientProps {
  slug: StotraDocument['slug'];
}

const StotraPageClient: React.FC<StotraPageClientProps> = ({ slug }) => {
  const stotra = STOTRAS_BY_SLUG[slug];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title={stotra.title}
        subtitle={stotra.subtitle}
        description={stotra.description}
      />

      <StotraSubNav currentPath={stotra.href} />

      {/* Optional Planet / Verse Quick-Jump Strip */}
      {stotra.showQuickJump && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-3">
          <div className="flex flex-wrap items-center gap-1.5 bg-white border border-outline/20 rounded-2xl px-3 py-2 shadow-sm">
            <span className="text-[11px] font-label uppercase tracking-wider text-on-surface/70 mr-1">
              Jump to:
            </span>
            {stotra.verses.map((verse) => (
              <a
                key={verse.id}
                href={`#${stotra.versePrefix}-${verse.id}`}
                className="px-2.5 py-0.5 rounded-full text-xs font-body bg-surface-container-lowest hover:bg-primary/10 hover:text-primary transition-colors text-on-surface/90"
              >
                {verse.planetLabel || verse.id}
              </a>
            ))}
            {stotra.phalashruti && stotra.phalashruti.length > 0 && (
              <a
                href={`#${stotra.phalashrutiPrefix}-${stotra.phalashruti[0].id}`}
                className="px-2.5 py-0.5 rounded-full text-xs font-body bg-surface-container-lowest hover:bg-primary/10 hover:text-primary transition-colors text-on-surface/90"
              >
                Phalashruti
              </a>
            )}
          </div>
        </div>
      )}

      {/* Main Verses */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 mb-7">
        <div className="space-y-3.5 md:space-y-4">
          {stotra.verses.map((verse) => (
            <StotraVerseCard
              key={verse.id}
              idAttr={`${stotra.versePrefix}-${verse.id}`}
              verse={verse}
              headingAs="h2"
            />
          ))}
        </div>
      </section>

      {/* Optional Phalashruti */}
      {stotra.phalashruti && stotra.phalashruti.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5 md:space-y-4 mb-7">
          {stotra.phalashrutiHeading && (
            <div className="flex items-center gap-2 border-b border-outline/20 pb-1.5">
              <h2 className="text-xl md:text-2xl font-headline text-on-surface">
                {stotra.phalashrutiHeading}
              </h2>
            </div>
          )}

          <div className="space-y-3.5 md:space-y-4">
            {stotra.phalashruti.map((verse) => (
              <StotraVerseCard
                key={verse.id}
                idAttr={`${stotra.phalashrutiPrefix || 'phala'}-${verse.id}`}
                verse={verse}
                headingAs="h3"
              />
            ))}
          </div>
        </section>
      )}

      {/* Concluding Signature */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-7">
        <div className="text-center p-4 bg-white border border-outline/20 rounded-2xl shadow-sm">
          <p className="text-base md:text-lg text-on-surface font-hindi font-semibold">
            {stotra.closingLine}
          </p>
        </div>
      </section>

      {/* Sacred Mantra & Links */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-white border border-outline/20 rounded-2xl p-5 md:p-6 shadow-sm text-center">
          <p className="text-base md:text-lg text-accent font-hindi">
            ॥ ॐ नमो भगवते वासुदेवाय नमः ॥
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link prefetch={true} href="/stotras" className="btn-secondary px-5 py-2 text-xs">
              All Stotras &amp; Stutis
            </Link>
            <Link prefetch={true} href="/panchang" className="btn-secondary px-5 py-2 text-xs">
              Check Today&apos;s Panchang
            </Link>
            <Link prefetch={true} href="/free-horoscope" className="btn-secondary px-5 py-2 text-xs">
              Generate Free Kundli
            </Link>
            <Link prefetch={true} href="/book-astrology-reading-online" className="btn-primary px-5 py-2 text-xs">
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Explore More Tools Section */}
      <ExploreTools currentPath={stotra.href} className="!py-8" />
      <Footer />
    </main>
  );
};

export default StotraPageClient;
