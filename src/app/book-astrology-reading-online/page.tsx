import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { generateWebPageSchema, getAlternates } from '@/lib/seo';
import BookReadingClientPage from './BookReadingClientPage';

export const metadata: Metadata = {
  title: "Booking",
  description: "Book a purely donation-based (pay what you feel) Vedic astrology consultation online with no fixed fee or upfront payment required.",
  keywords: [
    "book astrology reading", "online astrology consultation", "vedic astrology reading",
    "birth chart analysis", "kundli reading", "personalized horoscope", "bali astrology"
  ],
  alternates: getAlternates("/book-astrology-reading-online"),
  openGraph: {
    title: "Booking | Bali Astrology",
    description: "Book a purely donation-based (pay what you feel) Vedic astrology consultation online with no fixed fee or upfront payment required.",
    url: "https://baliastrology.com/book-astrology-reading-online",
    siteName: "Bali Astrology",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Book Astrology Reading Online - Bali Astrology",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Booking | Bali Astrology",
    description: "Book a purely donation-based (pay what you feel) Vedic astrology consultation online.",
    images: ["/og-image.png"],
  },
};

export default function BookAstrologyReadingPage() {
  const schema = generateWebPageSchema(
    "Booking",
    "Book a purely donation-based (pay what you feel) Vedic astrology consultation online with no fixed fee or upfront payment required.",
    "https://baliastrology.com/book-astrology-reading-online"
  );

  return (
    <>
      <JsonLd data={schema} />
      <BookReadingClientPage />
    </>
  );
}
