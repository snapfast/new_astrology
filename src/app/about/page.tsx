import React from 'react';
import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AboutClient from '@/components/AboutClient';
import PageHeader from '@/components/PageHeader';
import JsonLd from '@/components/JsonLd';
import ExploreTools from '@/components/ExploreTools';
import { buildPageMetadata, generateBreadcrumbSchema, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "About Pandit Rahul Bali Ji — Vedic Astrologer",
  description: "Discover the journey of Pandit Rahul Bali Ji, offering serene insights, traditional Vedic Jyotish wisdom, and practical life remedies.",
  path: "/about",
  keywords: [
    "About Rahul Bali", "Pandit Rahul Bali Ji", "Vedic Astrologer",
    "Jyotish Shastra practitioner", "astrology life remedies", "Bali Astrology bio"
  ],
  ogAlt: "About Pandit Rahul Bali Ji - Bali Astrology",
  ogType: "profile",
});

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "url": `${SITE_URL}/about`,
    "mainEntity": {
      "@type": "Person",
      "name": "Pandit Rahul Bali",
      "url": `${SITE_URL}/about`,
      "image": `${SITE_URL}/og-image.png`,
      "sameAs": [
        "https://x.com/baliastrology",
        "https://www.instagram.com/baliastrology",
        "https://www.youtube.com/@RahulBaliAstrology",
        "https://www.linkedin.com/in/rahulbaliastrology/",
        "https://www.threads.net/@baliastrology"
      ],
      "jobTitle": "Vedic Astrologer",
      "worksFor": {
        "@type": "Organization",
        "name": "Bali Astrology"
      },
      "description": "Pandit Rahul Bali Ji is a renowned expert in Vedic Astrology providing personalized horoscopes and spiritual consultations."
    }
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <main className="min-h-screen bg-surface">
      <JsonLd data={aboutSchema} />
      <JsonLd data={breadcrumbSchema} />
      <Navbar />
      <PageHeader
        title="Pandit Rahul Bali Ji"
        subtitle="The Practitioner"
      />
      <div className="py-16 max-w-4xl mx-auto px-8">
        <AboutClient />
      </div>

      <ExploreTools currentPath="/about" className="mb-12" />

      <Footer />
    </main>
  );
}
