import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { generateWebPageSchema, getAlternates } from '@/lib/seo';
import StotrasIndexClientPage from './StotrasIndexClientPage';

export const metadata: Metadata = {
  title: 'Stotras & Stutis',
  description:
    'Read authentic Sanskrit Stotras and Stutis including Navagraha Stotram, Ganesh Stuti, Ganesha Pancharatnam, Saraswati Stuti, Surya Ashtakam, Shiva Panchakshara Stotram, and Mahalakshmi Ashtakam.',
  keywords: [
    'Stotras',
    'Stutis',
    'Navagraha Stotram',
    'Ganesh Stuti',
    'Ganesha Pancharatnam',
    'Saraswati Stuti',
    'Surya Ashtakam',
    'Shiva Panchakshara Stotram',
    'Mahalakshmi Ashtakam',
    'Vedic Hymns Sanskrit',
    'Bali Astrology',
  ],
  alternates: getAlternates('/stotras'),
  openGraph: {
    title: 'Stotras & Stutis | Bali Astrology',
    description:
      'Authentic Sanskrit Stotras and Stutis in Devanagari with IAST transliteration and English meanings for daily prayer and planetary peace.',
    url: 'https://baliastrology.com/stotras',
    siteName: 'Bali Astrology',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Stotras & Stutis - Bali Astrology',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stotras & Stutis | Bali Astrology',
    description:
      'Authentic Sanskrit Stotras and Stutis with Devanagari, IAST transliteration, and English meanings.',
    images: ['/og-image.png'],
  },
};

export default function StotrasPage() {
  const schema = generateWebPageSchema(
    'Stotras & Stutis',
    'Collection of sacred Sanskrit Stotras and Stutis with Devanagari script, transliteration, and English meanings.',
    'https://baliastrology.com/stotras'
  );

  return (
    <>
      <JsonLd data={schema} />
      <StotrasIndexClientPage />
    </>
  );
}
