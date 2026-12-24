import { Metadata } from 'next';
import HoroscopeClientPage from './HoroscopeClientPage';
import { getAlternates } from '@/lib/seo';

export const metadata: Metadata = {
  title: "Vedic Birth Chart Report",
  robots: { index: false, follow: true },
  description: "View your generated Vedic astrology birth chart (Kundli), planetary positions, divisional charts, and Vimshottari Dasha.",
  alternates: getAlternates("/horoscope"),
  openGraph: {
    title: "Vedic Birth Chart Report | Bali Astrology",
    description: "View your generated Vedic astrology birth chart (Kundli), planetary positions, divisional charts, and Vimshottari Dasha.",
    url: "https://baliastrology.com/horoscope",
    siteName: "Bali Astrology",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Free Vedic Horoscope & Birth Chart - Bali Astrology",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedic Birth Chart Report | Bali Astrology",
    description: "View your generated Vedic astrology birth chart (Kundli), planetary positions, divisional charts, and Vimshottari Dasha.",
    images: ["/og-image.png"],
  },
};

export default function HoroscopePage() {
  return <HoroscopeClientPage />;
}
