import { Metadata } from 'next';
import TransitsClientPage from './TransitsClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'Planetary Transits (Gochar) Tracker';
const description = 'Track the live movements (Gochara) of all Vedic planets across Rashi (Signs) and Nakshatras (Asterisms), including retrograde and combust dates.';
const path = '/transits';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'Planetary Transits', 'Gochar Tracker', 'Vedic Astrology Transits',
    'Gochara online', 'Rashi transit details', 'Nakshatra transit', 'Graha Gochar'
  ],
  ogAlt: 'Planetary Transits - Bali Astrology',
});

export default function TransitsPage() {
  const schema = generateWebPageSchema(
    title,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'Planetary Transits (Gochar)', path },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <TransitsClientPage />
    </>
  );
}
