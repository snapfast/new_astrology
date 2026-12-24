import { Metadata } from 'next';
import NumerologyClientPage from './NumerologyClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'Vedic, Chaldean & Pythagorean Numerology Calculator';
const description = 'Discover your Mulank (Birth Number), Bhagyank (Destiny Number), and Namank (Name Number) with detailed Chaldean and Pythagorean numerology analysis.';
const path = '/numerology';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'Numerology Calculator', 'Chaldean Numerology', 'Pythagorean Numerology',
    'Mulank Calculator', 'Bhagyank Calculator', 'Namank Name Numerology', 'Vedic Numerology'
  ],
  ogAlt: `${title} | Bali Astrology`,
});

export default function NumerologyPage() {
  const jsonLd = generateWebPageSchema(
    `${title} | Bali Astrology`,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'Numerology Calculator', path },
    ]
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <NumerologyClientPage />
    </>
  );
}
