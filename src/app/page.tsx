import Navbar from '@/components/Navbar';
import { Metadata } from 'next';
import { Suspense } from 'react';
import Hero from '@/components/Hero';
import ChartGeneration from '@/components/ChartGeneration';
import ExpertConsultations from '@/components/ExpertConsultations';
import Testimonials from '@/components/Testimonials';
import DailyPanchang from '@/components/DailyPanchang';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Vedic Astrology Consultation | Pandit Rahul Bali Ji | 5 Star Google Rating",
  description: "Book a Vedic Astrology consultation with Pandit Rahul Bali Ji. 5 star Google rating service offering clear guidance and practical remedies.",
  path: "/",
  keywords: [
    "vedic astrology consultation", "pandit rahul bali ji", "5 star google rating",
    "online kundli reading", "practical remedies", "Janam Kundli", "D9 Navamsha", "Panch Pakshi"
  ],
  ogAlt: "Vedic Astrology Consultation | Pandit Rahul Bali Ji",
});

export default function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "name": "Bali Astrology",
        "alternateName": "Pandit Rahul Bali Ji",
        "url": SITE_URL,
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "Bali Astrology",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/og-image.png`,
        },
        "founder": {
          "@type": "Person",
          "name": "Pandit Rahul Bali",
          "url": `${SITE_URL}/about`,
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": "rahulbaliastrology@gmail.com",
        },
        "sameAs": [
          "https://x.com/baliastrology",
          "https://www.instagram.com/baliastrology",
          "https://www.youtube.com/@RahulBaliAstrology",
          "https://www.linkedin.com/in/rahulbaliastrology/",
          "https://www.threads.net/@baliastrology",
        ],
        "description": "Book a Vedic Astrology consultation with Pandit Rahul Bali Ji. 5 star Google rating offering clear guidance and practical remedies.",
      },
    ],
  };

  return (
    <main className="min-h-screen">
      <JsonLd data={homeSchema} />
      <Navbar />
      <article>
        <Hero />
        <section aria-label="Daily Panchang">
          <DailyPanchang className="-mt-20 z-20" />
        </section>
        <section aria-label="Horoscope Generation">
          <Suspense fallback={<div className="h-32" />}>
            <ChartGeneration className="mt-8" />
          </Suspense>
        </section>
        <section aria-label="Client Testimonials">
          <Testimonials />
        </section>
        <section aria-label="Expert Astrology Consultations">
          <ExpertConsultations />
        </section>
      </article>
      <Footer />
    </main>
  );
}
