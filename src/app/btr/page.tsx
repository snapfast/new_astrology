import { Metadata } from 'next';
import BtrClientPage from './BtrClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

const title = 'Birth Time Rectification (BTR) Tool';
const description = 'Interactive Birth Time Rectification (BTR) tool to fine-tune birth time using Vedic Astrology D1, D9, D24, D60 charts, Pranapada, and Gulika.';
const path = '/btr';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path,
  keywords: [
    'Birth Time Rectification', 'BTR Tool', 'Vedic Astrology BTR',
    'Rectify Birth Time', 'Divisional Charts BTR', 'D60 Shashtiamsha BTR'
  ],
  ogAlt: 'Birth Time Rectification (BTR) - Bali Astrology',
});

export default function BtrPage() {
  const schema = generateWebPageSchema(
    title,
    description,
    `${SITE_URL}${path}`,
    [
      { name: 'Home', path: '/' },
      { name: 'Birth Time Rectification (BTR)', path },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <BtrClientPage />
    </>
  );
}
