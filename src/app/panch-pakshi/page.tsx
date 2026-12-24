import React from 'react';
import { Metadata } from 'next';
import PanchPakshiClientPage from './PanchPakshiClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'Panch Pakshi Calculator & Daily Bird Muhurta';
const description = 'Calculate your Panch Pakshi birth bird from your Janam Nakshatra and Paksha. Check daily Ruling, Eating, Walking, Sleeping, and Dying states for auspicious timing.';
const path = '/panch-pakshi';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'Panch Pakshi Calculator', 'Five Birds Astrology', 'Nakshatra Bird',
    'Panch Pakshi Muhurta', 'Ruling Bird', 'Janam Nakshatra', 'Vedic Timing Calculator'
  ],
  ogAlt: 'Panch Pakshi Calculator - Bali Astrology',
});

export default function Page() {
  const schema = generateWebPageSchema(
    title,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'Panch Pakshi', path },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <PanchPakshiClientPage />
    </>
  );
}
