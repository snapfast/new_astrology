import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbNode, buildPageMetadata, PUBLISHER_SCHEMA, SITE_URL } from '@/lib/seo';
import { STOTRAS } from '@/lib/stotras';
import StotrasIndexClientPage from './StotrasIndexClientPage';

export const metadata: Metadata = buildPageMetadata({
  title: 'Stotras & Stutis Library',
  description:
    'Read authentic Sanskrit Stotras and Stutis including Navagraha Stotram, Ganesh Stuti, Ganesha Pancharatnam, Saraswati Stuti, Surya Ashtakam, Shiva Panchakshara Stotram, and Mahalakshmi Ashtakam.',
  path: '/stotras',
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
  ogAlt: 'Stotras & Stutis Library - Bali Astrology',
});

export default function StotrasPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "Stotras & Stutis",
        "description": "Collection of sacred Sanskrit Stotras and Stutis with Devanagari script, transliteration, and English meanings.",
        "url": `${SITE_URL}/stotras`,
        "publisher": PUBLISHER_SCHEMA,
        "mainEntity": {
          "@type": "ItemList",
          "itemListElement": STOTRAS.map((stotra, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": stotra.navLabel,
            "url": `${SITE_URL}${stotra.href}`,
          })),
        },
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Stotras & Stutis", path: "/stotras" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <StotrasIndexClientPage />
    </>
  );
}
