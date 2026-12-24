import { Metadata } from 'next';
import BiorhythmClientPage from './BiorhythmClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'Biorhythm Calculator — Physical, Emotional & Intellectual Cycles';
const description = 'Track your daily physical, emotional, intellectual, and intuitive Biorhythm cycles based on your birth date for self-awareness and planning.';
const path = '/biorhythm';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'Biorhythm Calculator', 'Physical Emotional Intellectual Cycles',
    'Energy Cycle Tracker', 'Biorhythm Chart Online', 'Personal Energy Peaks'
  ],
  ogAlt: 'Biorhythm Calculator - Bali Astrology',
});

export default function BiorhythmPage() {
  const schema = generateWebPageSchema(
    title,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'Biorhythm Calculator', path },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <BiorhythmClientPage />
    </>
  );
}
