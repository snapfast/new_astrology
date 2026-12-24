'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import ExploreTools from '@/components/ExploreTools';
import { GENERAL_FAQS, VARGA_CHARTS } from '@/lib/faq-data';

const COPY = {
  title: "Frequently Asked Questions",
  subtitle: "Questions & Answers",
  description: "Explore answers regarding Vedic Astrology, Divisional Charts, the Panch Pakshi system, and Biorhythm.",
  sectionVargaTitle: "1. All 17 Varga (Divisional) Charts Reference",
  sectionVargaDesc: "In Vedic Astrology, divisional charts (Vargas) offer deeper insight into specific facets of a native's life, showing planetary strengths not visible in the primary Lagna chart. Here is the comprehensive list of all 17 charts supported on our platform:",
};

export default function FAQContent() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<'vargas' | 'general'>('vargas');

  return (
    <main className="min-h-screen bg-surface">
      <Navbar />

      <PageHeader
        title={COPY.title}
        subtitle={COPY.subtitle}
        description={COPY.description}
      />

      <section className="py-12 bg-surface">
        <div className="max-w-4xl mx-auto px-8">

          {/* Navigation Tabs for density and micro-UX */}
          <div className="flex justify-center border-b border-outline/20 mb-12 gap-6" role="tablist" aria-label="FAQ Sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'vargas'}
              aria-controls="faq-panel-vargas"
              onClick={() => setActiveTab('vargas')}
              className={cn(
                "pb-4 text-sm font-medium uppercase tracking-wider font-label transition-all duration-300 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                activeTab === 'vargas' ? "text-accent font-bold" : "text-on-surface/60 hover:text-on-surface"
              )}
            >
              {lang === 'en' ? "17 Varga Charts Directory" : "17 वर्ग कुंडली निर्देशिका"}
              {activeTab === 'vargas' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full" />
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'general'}
              aria-controls="faq-panel-general"
              onClick={() => setActiveTab('general')}
              className={cn(
                "pb-4 text-sm font-medium uppercase tracking-wider font-label transition-all duration-300 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                activeTab === 'general' ? "text-accent font-bold" : "text-on-surface/60 hover:text-on-surface"
              )}
            >
              {lang === 'en' ? "General & Systems FAQ" : "सामान्य एवं प्रणालियाँ FAQ"}
              {activeTab === 'general' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full" />
              )}
            </button>
          </div>

          <div
            id="faq-panel-vargas"
            role="tabpanel"
            className={activeTab === 'vargas' ? "space-y-12 animate-in fade-in duration-300" : "hidden"}
          >
            <div className="bg-surface-container-low border border-outline/20 rounded-3xl p-6 md:p-8 text-left">
              <h2 className="text-xl md:text-2xl font-normal font-headline text-on-surface mb-3">{COPY.sectionVargaTitle}</h2>
              <p className="text-sm md:text-base text-on-surface/90 leading-relaxed font-body">{COPY.sectionVargaDesc}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {VARGA_CHARTS.map((chart, idx) => (
                <div key={idx} className="bg-white border border-outline/20 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 text-left">
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <span className="text-xs font-bold text-accent bg-accent/10 px-2.5 py-1 rounded-md uppercase font-label">
                      {chart.id}
                    </span>
                    <div className="text-right">
                      <span className="font-hindi text-sm text-primary block">{chart.hi}</span>
                      <span className="text-[10px] text-on-surface/60 font-medium block">({chart.translit})</span>
                    </div>
                  </div>
                  <h3 className="text-base font-semibold font-headline text-on-surface mb-2">{chart.name}</h3>
                  <p className="text-xs text-on-surface/80 font-body leading-relaxed">{chart.usage}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            id="faq-panel-general"
            role="tabpanel"
            className={activeTab === 'general' ? "max-w-4xl mx-auto space-y-10 animate-in fade-in duration-300 text-left" : "hidden"}
          >
            {GENERAL_FAQS.map((faq, idx) => (
              <div key={idx} className="bg-white border border-outline/20 rounded-2xl p-6 md:p-8 shadow-sm">
                <h3 className="text-lg font-medium font-headline text-on-surface mb-3 flex gap-3 items-start">
                  <span className="text-accent shrink-0 select-none">Q.</span>
                  <span>{faq.q}</span>
                </h3>
                <div className="text-sm md:text-base text-on-surface/90 leading-relaxed font-body pl-7 border-l-2 border-accent/20">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-16">
            <p className="text-sm text-accent font-hindi">
              ॥ ॐ नमो भगवते वासुदेवाय नमः ॥
            </p>
          </div>

        </div>
      </section>

      <ExploreTools currentPath="/faq" className="mb-12" />

      <Footer />
    </main>
  );
}
