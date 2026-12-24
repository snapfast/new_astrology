'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import ExploreTools from '@/components/ExploreTools';
import Link from 'next/link';
import { sendGAEvent } from '@next/third-parties/google';
import {
  NumerologySystem,
  calculateMulank,
  calculateBhagyank,
  calculateNamank,
  getLuckyNumbersMatrix,
  NUMEROLOGY_PROFILES
} from '@/lib/numerology';

export default function NumerologyClientPage() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [system, setSystem] = useState<NumerologySystem>('chaldean');
  const [isCalculated, setIsCalculated] = useState(false);

  const [results, setResults] = useState<{
    mulank: number;
    bhagyank: number;
    namank: { total: number; singleDigit: number; breakdown: { letter: string; value: number }[] };
    luckyMatrix: ReturnType<typeof getLuckyNumbersMatrix>;
  } | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !dob) return;

    const mulank = calculateMulank(dob);
    const bhagyank = calculateBhagyank(dob);
    const namank = calculateNamank(name, system);
    const luckyMatrix = getLuckyNumbersMatrix(mulank, bhagyank);

    setResults({
      mulank,
      bhagyank,
      namank,
      luckyMatrix
    });
    setIsCalculated(true);
    sendGAEvent({ event: 'generate_numerology', method: system });
  };

  const handleReset = () => {
    setName('');
    setDob('');
    setIsCalculated(false);
    setResults(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface font-body text-on-surface selection:bg-accent/20">
      <Navbar />

      <main className="flex-grow pt-24 pb-12">
        <PageHeader
          title="Numerology Analysis"
          subtitle="Vedic & Western Anka Jyotish"
          description="Discover your Mulank (Birth), Bhagyank (Destiny), and Namank (Name) numbers to understand your core traits and lucky patterns."
        />

        <div className="max-w-4xl mx-auto px-4 md:px-8 mt-8">
          <form onSubmit={handleCalculate} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-outline/20 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-on-surface/70 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface-bright border border-outline/20 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                  placeholder="e.g. Rahul Bali"
                  required
                />
              </div>

              <div>
                <label htmlFor="dob" className="block text-xs font-semibold text-on-surface/70 uppercase tracking-wider mb-2">
                  Date of Birth
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id="dob"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-surface-bright border border-outline/20 rounded-xl pl-4 pr-10 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                    required
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface/60 pointer-events-none text-base" aria-hidden="true">calendar_month</span>
                </div>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="system" className="block text-xs font-semibold text-on-surface/70 uppercase tracking-wider mb-2">
                  Numerology System
                </label>
                <select
                  id="system"
                  value={system}
                  onChange={(e) => setSystem(e.target.value as NumerologySystem)}
                  className="w-full md:w-1/2 bg-surface-bright border border-outline/20 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                >
                  <option value="chaldean">Chaldean (Vedic Anka Jyotish)</option>
                  <option value="pythagorean">Pythagorean (Western)</option>
                </select>
                <p className="text-[11px] text-on-surface/60 mt-2">
                  Chaldean assigns values 1-8 based on sound vibrations. Pythagorean assigns 1-9 sequentially to the alphabet.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                type="submit"
                className="btn-primary px-8 py-3 text-sm tracking-[0.1em] flex items-center gap-2"
              >
                <span className="material-symbols-outlined !text-[18px]">calculate</span>
                Calculate Numbers
              </button>
              {isCalculated && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 text-sm font-medium text-on-surface/70 hover:text-on-surface hover:bg-black/5 active:bg-black/10 rounded-xl transition-all tracking-[0.05em]"
                >
                  Reset
                </button>
              )}
            </div>
          </form>

          {isCalculated && results && (
            <div className="mt-12 space-y-8 animate-fade-in">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-surface-bright border border-outline/20 rounded-2xl p-6 text-center shadow-sm">
                  <div className="text-xs font-label font-bold text-on-surface/60 uppercase tracking-widest mb-2">Mulank (Birth)</div>
                  <div className="text-5xl font-headline text-accent mb-2">{results.mulank}</div>
                  <div className="text-sm font-medium text-on-surface/80">{NUMEROLOGY_PROFILES[results.mulank]?.rulingPlanet}</div>
                </div>
                <div className="bg-surface-bright border border-outline/20 rounded-2xl p-6 text-center shadow-sm">
                  <div className="text-xs font-label font-bold text-on-surface/60 uppercase tracking-widest mb-2">Bhagyank (Destiny)</div>
                  <div className="text-5xl font-headline text-accent mb-2">{results.bhagyank}</div>
                  <div className="text-sm font-medium text-on-surface/80">{NUMEROLOGY_PROFILES[results.bhagyank]?.rulingPlanet}</div>
                </div>
                <div className="bg-surface-bright border border-outline/20 rounded-2xl p-6 text-center shadow-sm">
                  <div className="text-xs font-label font-bold text-on-surface/60 uppercase tracking-widest mb-2">Namank (Name)</div>
                  <div className="text-5xl font-headline text-accent mb-2">{results.namank.singleDigit}</div>
                  <div className="text-sm font-medium text-on-surface/80">Compound: {results.namank.total}</div>
                </div>
              </div>

              {/* Name Breakdown */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-outline/20">
                <h3 className="text-lg font-headline mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-accent">sort_by_alpha</span>
                  Letter Value Breakdown
                </h3>
                <div className="flex flex-wrap gap-2">
                  {results.namank.breakdown.map((item, idx) => (
                    item.letter.trim() === '' ? (
                      <div key={idx} className="w-4 h-full"></div>
                    ) : (
                      <div key={idx} className="flex flex-col items-center justify-center w-10 h-12 bg-surface rounded-lg border border-outline/10">
                        <span className="text-sm font-bold uppercase">{item.letter}</span>
                        <span className="text-xs text-on-surface/60">{item.value}</span>
                      </div>
                    )
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-outline/10 text-sm text-on-surface/80">
                  <p>System: <span className="font-semibold capitalize">{system}</span></p>
                  <p>Total Value: <span className="font-semibold">{results.namank.total}</span> &rarr; Reduces to: <span className="font-semibold text-accent">{results.namank.singleDigit}</span></p>
                </div>
              </div>

              {/* Lucky Matrix */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-outline/20">
                <h3 className="text-lg font-headline mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-accent">grid_view</span>
                  Personal Lucky Numbers Matrix
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="text-xs font-bold text-on-surface/60 uppercase mb-2">Primary Single Digits</div>
                    <div className="flex flex-wrap gap-2">
                      {results.luckyMatrix.singleDigits.map(num => (
                        <span key={num} className="px-3 py-1 bg-surface-bright border border-outline/20 rounded-lg text-sm font-medium">{num}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-on-surface/60 uppercase mb-2">Lucky 2-Digit Combos</div>
                    <div className="flex flex-wrap gap-2">
                      {results.luckyMatrix.twoDigits.map(num => (
                        <span key={num} className="px-3 py-1 bg-surface-bright border border-outline/20 rounded-lg text-sm font-medium">{num}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-on-surface/60 uppercase mb-2">Vehicle / Core Patterns</div>
                    <div className="flex flex-wrap gap-2">
                      {results.luckyMatrix.vehiclePlatePatterns.map(num => (
                        <span key={num} className="px-3 py-1 bg-surface-bright border border-outline/20 rounded-lg text-sm font-medium">{num}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Profiles */}
              <div className="space-y-6">
                {[
                  { title: "Mulank (Birth Number) Analysis", num: results.mulank, desc: "Represents your inner nature, inherent traits, and day-to-day personality." },
                  { title: "Bhagyank (Destiny Number) Analysis", num: results.bhagyank, desc: "Represents your life path, ultimate destiny, and long-term achievements." }
                ].map(section => {
                  const profile = NUMEROLOGY_PROFILES[section.num];
                  if (!profile) return null;
                  return (
                    <div key={section.title} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-outline/20">
                      <div className="mb-6">
                        <h3 className="text-xl font-headline mb-1">{section.title}</h3>
                        <p className="text-sm text-on-surface/70">{section.desc}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                          <div className="text-xs font-bold text-on-surface/50 uppercase tracking-widest mb-1">Planet & Element</div>
                          <p className="font-medium">{profile.rulingPlanet} • {profile.element}</p>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-on-surface/50 uppercase tracking-widest mb-1">Gemstone</div>
                          <p className="font-medium">{profile.gemstone}</p>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-on-surface/50 uppercase tracking-widest mb-1">Lucky Colors</div>
                          <p className="font-medium">{profile.luckyColors.join(', ')}</p>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-on-surface/50 uppercase tracking-widest mb-1">Lucky Days</div>
                          <p className="font-medium">{profile.luckyDays.join(', ')}</p>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-on-surface/50 uppercase tracking-widest mb-1">Friends & Enemies</div>
                          <p className="font-medium text-sm">Friends: {profile.friendlyNumbers.join(', ')} | Enemies: {profile.enemyNumbers.join(', ')}</p>
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-outline/10">
                        <div className="text-xs font-bold text-on-surface/50 uppercase tracking-widest mb-3">Key Traits</div>
                        <div className="flex flex-wrap gap-2">
                          {profile.traits.map(trait => (
                            <span key={trait} className="px-3 py-1 bg-surface rounded-full text-xs font-medium border border-outline/10">{trait}</span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-outline/10">
                        <div className="text-xs font-bold text-on-surface/50 uppercase tracking-widest mb-3 flex items-center gap-1">
                          <span className="material-symbols-outlined !text-sm text-accent">self_improvement</span>
                          Remedies & Guidance
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-sm text-on-surface/80">
                          {profile.remedies.map((remedy, idx) => (
                            <li key={idx}>{remedy}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA and Mantra */}
              <div className="flex flex-col items-center justify-center pt-8 pb-4 space-y-6">
                <p className="text-xl md:text-2xl text-accent font-hindi text-center mb-4">
                  ॥ ॐ नमो भगवते वासुदेवाय नमः ॥
                </p>
                <div className="bg-surface-bright rounded-2xl p-6 text-center max-w-lg mx-auto border border-outline/20">
                  <h4 className="font-headline text-lg mb-2">Need Deeper Insights?</h4>
                  <p className="text-sm text-on-surface/70 mb-4">
                    Book a personalized session with Pandit Rahul Bali Ji to align your name, numbers, and birth chart for success.
                  </p>
                  <Link href="/book-astrology-reading-online" className="btn-primary px-6 py-2.5 text-sm inline-block">
                    Book Consultation
                  </Link>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Educational Guide for Numerology Systems */}
        <section className="mt-10 bg-white border border-outline/20 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-normal font-headline text-on-surface">
              How Vedic, Chaldean &amp; Pythagorean Numerology Work
            </h2>
            <p className="text-sm text-on-surface/80 font-body">
              Understand the three core numbers derived from your birth date and full name.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-on-surface/90 font-body leading-relaxed">
            <div className="bg-surface-bright rounded-2xl p-5 border border-outline/10 space-y-1.5">
              <h3 className="text-base font-semibold font-headline text-on-surface">Mulank (Root Number)</h3>
              <p>
                Derived solely from your day of birth (1–31 reduced to 1–9). It governs core temperament, daily instinctive habits, and ruling planetary qualities (Surya through Ketu).
              </p>
            </div>
            <div className="bg-surface-bright rounded-2xl p-5 border border-outline/10 space-y-1.5">
              <h3 className="text-base font-semibold font-headline text-on-surface">Bhagyank (Destiny Path)</h3>
              <p>
                Calculated by summing every digit of your full birth date (day, month, and year). It reflects life direction, opportunities, and long-term karmic themes.
              </p>
            </div>
            <div className="bg-surface-bright rounded-2xl p-5 border border-outline/10 space-y-1.5">
              <h3 className="text-base font-semibold font-headline text-on-surface">Namank (Chaldean &amp; Pythagorean)</h3>
              <p>
                Evaluates your name&apos;s sound vibration under both ancient Chaldean (1–8 planetary mapping, widely paired with Vedic Jyotish) and modern Pythagorean (1–9) systems.
              </p>
            </div>
          </div>
        </section>
      </main>

      {isCalculated && (
        <div className="max-w-7xl mx-auto px-4 md:px-8 pb-12 w-full">
            <ExploreTools currentPath="/numerology" />
        </div>
      )}
      {!isCalculated && (
         <ExploreTools currentPath="/numerology" />
      )}
      <Footer />
    </div>
  );
}
