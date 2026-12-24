"use client";

import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ExploreTools from "@/components/ExploreTools";
import KPHoraryGeneration from "@/components/KPHoraryGeneration";

export default function KPHoraryClientPage() {
  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <PageHeader
        title="KP Prashna Kundli"
        description="Cast a Horary chart based on Krishnamurti Paddhati (KP) using a number from 1 to 249."
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Suspense fallback={<div className="p-8 text-center">Loading form...</div>}>
            <KPHoraryGeneration />
          </Suspense>
        </div>
      </section>

      <section className="py-10 bg-surface border-t border-outline/20">
        <div className="max-w-4xl mx-auto px-8 space-y-6">
          <h2 className="text-2xl md:text-3xl font-normal font-headline text-on-surface text-center">
            Understanding KP Prashna (Horary Numbers 1–249)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-on-surface/90 font-body leading-relaxed">
            <div className="bg-white border border-outline/20 rounded-2xl p-6 shadow-sm space-y-2">
              <h3 className="text-base font-semibold font-headline text-on-surface">
                How the 1–249 System Works
              </h3>
              <p>
                Krishnamurti Paddhati (KP) divides the 360-degree zodiac into 249 unequal Sub-Lord segments across signs, nakshatras, and subs. Each horary number maps to a precise Ascendant degree (Prashna Lagna) anchored at the exact time and place of judgment.
              </p>
            </div>
            <div className="bg-white border border-outline/20 rounded-2xl p-6 shadow-sm space-y-2">
              <h3 className="text-base font-semibold font-headline text-on-surface">
                Asking a Clear Question
              </h3>
              <p>
                Hold one sincere question in mind without distraction and enter the first intuitive number between 1 and 249. The tool casts both the Standard D1 chart and the rotated KP Horary Lagna chart side by side for Sub-Lord analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-surface">
        <ExploreTools currentPath="/kp-horary" />
      </section>

      <Footer />
    </main>
  );
}