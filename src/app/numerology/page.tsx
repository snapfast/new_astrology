import { Metadata } from 'next';
import NumerologyClientPage from './NumerologyClientPage';
import JsonLd from '@/components/JsonLd';
import { generateWebPageSchema, getAlternates } from '@/lib/seo';

const title = 'Numerology';
const description = 'Discover your Mulank, Bhagyank, and Namank with detailed numerological analysis using Chaldean and Pythagorean systems.';
const url = 'https://baliastrology.com/numerology';

export const metadata: Metadata = {
  title,
  description,
  alternates: getAlternates('/numerology'),
  openGraph: {
    title: `${title} | Bali Astrology`,
    description,
    url,
    siteName: 'Bali Astrology',
    type: 'website',
    images: [
      {
        url: 'https://baliastrology.com/og-image.png',
        width: 1200,
        height: 630,
        alt: `${title} | Bali Astrology`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Bali Astrology`,
    description,
    images: ['https://baliastrology.com/og-image.png'],
  },
};

export default function NumerologyPage() {
  const jsonLd = generateWebPageSchema(
    `${title} | Bali Astrology`,
    description,
    url
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <NumerologyClientPage />
    </>
  );
}
