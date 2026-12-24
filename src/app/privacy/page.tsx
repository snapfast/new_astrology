import React from 'react';
import { Metadata } from 'next';
import PrivacyContent from './PrivacyContent';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'Read our Privacy Policy to learn how birth details and consultation information are processed securely and confidentially.',
  path: '/privacy',
  keywords: [
    'Privacy Policy', 'Bali Astrology privacy', 'birth data security',
    'confidential astrology consultation', 'user data privacy'
  ],
  ogAlt: 'Privacy Policy - Bali Astrology',
});

export default function PrivacyPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PrivacyContent />
    </>
  );
}
