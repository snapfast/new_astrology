import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';
import BookReadingClientPage from './BookReadingClientPage';

export const metadata: Metadata = buildPageMetadata({
  title: "Book Online Vedic Astrology Consultation (Pay What You Feel)",
  description: "Book a purely donation-based (pay what you feel) 30-minute Vedic astrology consultation online with Pandit Rahul Bali Ji. No fixed fee or upfront payment required.",
  path: "/book-astrology-reading-online",
  keywords: [
    "book astrology reading", "online astrology consultation", "donation based astrology consultation",
    "vedic astrology reading", "birth chart analysis", "kundli reading", "pay what you feel", "bali astrology"
  ],
  ogAlt: "Book Online Vedic Astrology Consultation - Bali Astrology",
});

export default function BookAstrologyReadingPage() {
  const schema = generateWebPageSchema(
    "Book Online Vedic Astrology Consultation (Pay What You Feel)",
    "Book a purely donation-based (pay what you feel) Vedic astrology consultation online with no fixed fee or upfront payment required.",
    `${SITE_URL}/book-astrology-reading-online`,
    [
      { name: "Home", path: "/" },
      { name: "Book Consultation", path: "/book-astrology-reading-online" },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <BookReadingClientPage />
    </>
  );
}
