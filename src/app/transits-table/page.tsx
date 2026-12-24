import { Metadata } from 'next';
import TransitsTableClientPage from './TransitsTableClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'Current Planetary Transits Table (Live Gochar)';
const description = 'View the live Vedic planetary positions, signs, Nakshatra padas, retrograde (Vakri), and combust (Asta) status in a clean table view.';
const path = '/transits-table';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'Planetary Transits Table', 'Current Planetary Positions', 'Gochar Table',
    'Vedic Astrology Transits', 'live planets', 'current rashi', 'nakshatra position'
  ],
  ogAlt: 'Planetary Transits Table - Bali Astrology',
});

export default function TransitsTablePage() {
  const schema = generateWebPageSchema(
    title,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'Planetary Transits Table', path },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <TransitsTableClientPage />
    </>
  );
}
