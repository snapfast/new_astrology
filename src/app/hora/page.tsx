import { Metadata } from 'next';
import HoraClientPage from './HoraClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'Planetary Hours (Hora) Calculator Today';
const description = 'Calculate Vedic planetary hours (Hora) based on Brihat Parasara Hora Shastra. Find the active Hora lord and favorable daily timings.';
const path = '/hora';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'Planetary Hours', 'Hora Calculator', 'Vedic Hora', 'Hora Lord Today',
    'Brihat Parasara Hora Shastra', 'Auspicious Hours', 'Vedic Muhurta'
  ],
  ogAlt: 'Planetary Hours (Hora) - Bali Astrology',
});

export default function HoraPage() {
  const schema = generateWebPageSchema(
    title,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'Planetary Hours (Hora)', path },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <HoraClientPage />
    </>
  );
}
