'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import ExploreTools from '@/components/ExploreTools';
import StotraSubNav from '@/components/StotraSubNav';
import { getGroupedStotras, StotraDocument, StotraKind } from '@/lib/stotras';

const FILTER_OPTIONS: Array<{ value: 'All' | StotraKind; label: string }> = [
  { value: 'All', label: 'All Hymns' },
  { value: 'Stotram', label: 'Stotras' },
  { value: 'Stuti', label: 'Stutis' },
];

const { stotrams, stutis, all: orderedStotras } = getGroupedStotras();

const StotraCard = ({ item }: { item: StotraDocument }) => {
  const totalVerses = item.verses.length + (item.phalashruti?.length ?? 0);
  return (
    <Link
      href={item.href}
      className="group bg-white border border-outline/20 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-primary/40 transition-all flex flex-col justify-between gap-4"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-accent text-2xl" aria-hidden="true">
              {item.icon}
            </span>
            <span className="text-[11px] font-label uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface/80">
              {item.kind} • {totalVerses} verses
            </span>
          </div>
          <span
            className="material-symbols-outlined text-on-surface/50 group-hover:text-primary group-hover:translate-x-0.5 transition-all text-lg"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </div>

        <div>
          <h2 className="text-lg font-headline text-on-surface group-hover:text-primary transition-colors">
            {item.title}
          </h2>
          <p className="text-xs font-label text-accent mt-0.5">
            {item.deity} • {item.jyotishFocus}
          </p>
        </div>

        <p className="text-xs md:text-sm font-body text-on-surface/80 leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="pt-2 border-t border-outline/10 flex items-center justify-between text-xs font-label text-primary">
        <span className="truncate font-hindi text-on-surface/75 mr-3">
          {item.verses[0]?.sanskrit[0]}
        </span>
        <span className="shrink-0 font-semibold">Read &rarr;</span>
      </div>
    </Link>
  );
};

const StotrasIndexClientPage = () => {
  const [filter, setFilter] = useState<'All' | StotraKind>('All');

  const counts: Record<'All' | StotraKind, number> = {
    All: orderedStotras.length,
    Stotram: stotrams.length,
    Stuti: stutis.length,
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        title="स्तोत्राणि एवं स्तुतयः (Stotras & Stutis)"
        subtitle="Sacred Hymns & Vedic Remedies"
        description="Authentic Sanskrit Stotras and Stutis in Devanagari with IAST transliteration and English meanings for daily prayer, spiritual calm, and planetary propitiation."
      />

      <StotraSubNav currentPath="/stotras" />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10 space-y-6">
        {/* Category Filter */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2" role="group" aria-label="Filter by hymn type">
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-label border transition-all ${
                    active
                      ? 'bg-on-surface text-surface border-on-surface font-semibold'
                      : 'bg-white text-on-surface border-outline/30 hover:border-primary/40'
                  }`}
                >
                  {opt.label} ({counts[opt.value]})
                </button>
              );
            })}
          </div>
          <span className="text-xs font-body text-on-surface/70">
            Sanskrit Devanagari • IAST Transliteration • English Meaning
          </span>
        </div>

        {/* Grouped Grid of Stotras & Stutis */}
        {filter === 'All' ? (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-outline/15 pb-1.5">
                <h2 className="text-base font-headline text-on-surface">
                  Stotras &amp; Ashtakams ({stotrams.length})
                </h2>
                <span className="text-xs font-body text-on-surface/65">
                  Five to nine+ verse classical hymns
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {stotrams.map((item) => (
                  <StotraCard key={item.slug} item={item} />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-outline/15 pb-1.5">
                <h2 className="text-base font-headline text-on-surface">
                  Stutis ({stutis.length})
                </h2>
                <span className="text-xs font-body text-on-surface/65">
                  Concise daily invocatory prayers
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {stutis.map((item) => (
                  <StotraCard key={item.slug} item={item} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {(filter === 'Stotram' ? stotrams : stutis).map((item) => (
              <StotraCard key={item.slug} item={item} />
            ))}
          </div>
        )}
      </section>

      <ExploreTools currentPath="/stotras" className="!py-8" />
      <Footer />
    </main>
  );
};

export default StotrasIndexClientPage;
