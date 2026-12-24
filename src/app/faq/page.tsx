import React from 'react';
import { Metadata } from 'next';
import FAQContent from './FAQContent';
import JsonLd from '@/components/JsonLd';
import { GENERAL_FAQS } from '@/lib/faq-data';
import { buildPageMetadata, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Vedic Astrology FAQ & 17 Varga Charts Guide",
  description: "Explore frequently asked questions about Vedic Astrology, all 17 Divisional Varga charts, the Panch Pakshi system, Biorhythm cycles, and chart accuracy.",
  path: "/faq",
  keywords: [
    "Vedic Astrology FAQ", "all 17 varga charts", "divisional charts explained",
    "Panch Pakshi system", "Biorhythm cycles", "D9 Navamsha usage",
    "D10 Dashamsha career", "Rahul Bali FAQ"
  ],
  ogAlt: "Vedic Astrology FAQ & 17 Varga Charts Guide - Bali Astrology",
});

export default function FAQPage() {
  const faqSchema = generateFAQSchema(GENERAL_FAQS);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <FAQContent />
    </>
  );
}
