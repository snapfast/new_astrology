import { Metadata } from 'next';
import NavagrahaStotramClientPage from './NavagrahaStotramClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateStotraSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Navagraha Stotram",
  description: "Complete Navagraha Stotram composed by Sage Veda Vyasa with original Sanskrit verses in Devanagari, English transliteration, word meaning, and planetary benefits.",
  path: "/navagraha-stotram",
  keywords: [
    "Navagraha Stotram", "Navagraha Stotra", "Navgrah Stotra Sanskrit", "Veda Vyasa Navagraha",
    "Surya Stotram", "Chandra Stotram", "Mangal Stotram", "Budha Stotram", "Guru Stotram",
    "Shukra Stotram", "Shani Stotram", "Rahu Stotram", "Ketu Stotram", "Japa Kusuma Samkasam",
    "Navagraha Shanti", "Navagraha Mantra", "Vedic Astrology Remedies", "Bali Astrology"
  ],
  ogAlt: "Navagraha Stotram - Bali Astrology",
});

export default function NavagrahaStotramPage() {
  const schema = generateStotraSchema({
    title: "Navagraha Stotram",
    description:
      "Complete Navagraha Stotram composed by Sage Veda Vyasa with original Sanskrit verses in Devanagari, English transliteration, word meaning, and planetary benefits.",
    path: "/navagraha-stotram",
  });

  return (
    <>
      <JsonLd data={schema} />
      <NavagrahaStotramClientPage />
    </>
  );
}
