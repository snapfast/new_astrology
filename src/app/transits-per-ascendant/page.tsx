import { Metadata } from 'next';
import TransitsPerAscendantClientPage from './TransitsPerAscendantClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'Transits per Ascendant (12 Lagnas Gochar)';
const description = 'View daily transit Kundli charts rotated for each of the 12 Ascendants (Lagnas) calculated when the Ascendant reaches 15 degrees.';
const path = '/transits-per-ascendant';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'Transits per Ascendant', 'Gochar per Lagna', 'Rotated Transit Kundli',
    '12 Ascendants Gochar', 'Lagna 15 degrees transits', 'Vedic Astrology Transits'
  ],
  ogAlt: 'Transits per Ascendant - Bali Astrology',
});

export default function TransitsPerAscendantPage() {
  const schema = generateWebPageSchema(
    title,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'Transits per Ascendant', path },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <TransitsPerAscendantClientPage />
    </>
  );
}
