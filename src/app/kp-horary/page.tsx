import { Metadata } from 'next';
import KPHoraryClientPage from './KPHoraryClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'KP Prashna Kundli (1–249 Horary Astrology)';
const description = 'Cast an online KP Prashna Horary chart using a sacred number from 1 to 249 (Krishnamurti Paddhati) for event timing and specific life questions.';
const path = '/kp-horary';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'KP Prashna Kundli', 'KP Horary Calculator', 'Krishnamurti Paddhati 1 to 249',
    'Horary Astrology Online', 'KP Prashna Chart', 'Bali Astrology'
  ],
  ogAlt: 'KP Prashna Kundli (1-249) - Bali Astrology',
});

export default function KPHoraryPage() {
  const schema = generateWebPageSchema(
    title,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'KP Prashna (1-249)', path },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <KPHoraryClientPage />
    </>
  );
}
