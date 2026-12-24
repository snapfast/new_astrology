import React from 'react';
import { Metadata } from 'next';
import TermsContent from './TermsContent';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service',
  description: 'Read our Terms of Service covering astrological disclaimers, birth details accuracy, and voluntary donation consultations.',
  path: '/terms',
  keywords: [
    'Terms of Service', 'astrological disclaimers', 'Bali Astrology terms',
    'consultation guidelines', 'pay what you feel terms'
  ],
  ogAlt: 'Terms of Service - Bali Astrology',
});

export default function TermsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Terms of Service', path: '/terms' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <TermsContent />
    </>
  );
}
