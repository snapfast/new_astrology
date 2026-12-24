import { Metadata } from 'next';
import ReviewsClientPage from './ReviewsClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Client Reviews & 5-Star Testimonials",
  description: "Read verified 5-star client reviews and real experiences from Vedic astrology consultations with Pandit Rahul Bali Ji.",
  path: "/reviews",
  keywords: [
    "Rahul Bali reviews", "trusted astrologer reviews",
    "client testimonials", "accurate astrology predictions", "astrologer Google rating"
  ],
  ogAlt: "Client Reviews & Testimonials - Bali Astrology",
});

export default function ReviewsPage() {
  const schema = generateWebPageSchema(
    "Client Reviews & 5-Star Testimonials",
    "Read verified 5-star client reviews and real experiences from Vedic astrology consultations with Pandit Rahul Bali Ji.",
    `${SITE_URL}/reviews`,
    [
      { name: "Home", path: "/" },
      { name: "Reviews", path: "/reviews" },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <ReviewsClientPage />
    </>
  );
}
