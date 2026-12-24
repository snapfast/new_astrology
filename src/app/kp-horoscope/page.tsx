import { Metadata } from 'next';
import KPHoroscopeClientPage from './KPHoroscopeClientPage';
import { getAlternates } from '@/lib/seo';

export const metadata: Metadata = {
  title: "KP Prashna Chart Report",
  robots: { index: false, follow: true },
  description: "View your calculated KP Prashna Kundli chart based on Horary number.",
  alternates: getAlternates("/kp-horoscope"),
  openGraph: {
    title: "KP Prashna Chart Report | Bali Astrology",
    description: "View your calculated KP Prashna Kundli chart based on Horary number.",
    url: "https://baliastrology.com/kp-horoscope",
    siteName: "Bali Astrology",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KP Prashna Kundli - Bali Astrology",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KP Prashna Chart Report | Bali Astrology",
    description: "View your calculated KP Prashna Kundli chart based on Horary number.",
    images: ["/og-image.png"],
  },
};

export default function KPHoroscopePage() {
  return <KPHoroscopeClientPage />;
}