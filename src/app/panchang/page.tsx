import { Metadata } from 'next';
import PanchangClientPage from './PanchangClientPage';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, generateWebPageSchema, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Daily Panchang Today — Tithi, Nakshatra, Yoga & Muhurta",
  description: "View Today's Vedic Daily Panchang with live Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, Abhijit Muhurta, sunrise/sunset timings, and Hindu festivals.",
  path: "/panchang",
  keywords: [
    "Daily Panchang", "Today Panchang", "Vedic Panchang", "Tithi Today", "Nakshatra Today",
    "Rahu Kaal Today", "Abhijit Muhurta", "Vedic Calendar", "Hindu Calendar", "Auspicious Timings"
  ],
  ogAlt: "Daily Panchang - Bali Astrology",
});

export default function PanchangPage() {
  const schema = generateWebPageSchema(
    "Daily Panchang Today",
    "View Today's Vedic Daily Panchang with live Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, Abhijit Muhurta, and Hindu festivals.",
    `${SITE_URL}/panchang`,
    [
      { name: "Home", path: "/" },
      { name: "Daily Panchang", path: "/panchang" },
    ]
  );

  return (
    <>
      <JsonLd data={schema} />
      <PanchangClientPage />
    </>
  );
}
