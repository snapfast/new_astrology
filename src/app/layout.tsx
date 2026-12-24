import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import { GoogleAnalytics } from '@next/third-parties/google'
import JsonLd from "@/components/JsonLd";
import BackToTop from "@/components/BackToTop";
import NavigationProgress from "@/components/NavigationProgress";
import { headers } from "next/headers";
import { LanguageProvider } from "@/context/LanguageContext";
import { getAlternates } from "@/lib/seo";
import "./globals.css";

const akshar = localFont({
  src: [
    { path: "../fonts/akshar-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/akshar-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/akshar-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/akshar-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-akshar",
  display: "swap",
});

const sen = localFont({
  src: [
    { path: "../fonts/sen-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/sen-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/sen-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/sen-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sen",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://baliastrology.com"),
  title: {
    default: "Bali Astrology",
    template: "%s | Bali Astrology",
  },
  description: "Vedic Astrology guidance by Rahul Bali. Get horoscopes, birth chart readings, and consultations.",
  keywords: [
    "bali", "astro", "astrology", "india", "haryana", "miracle", "dharma", "remedy", "happiness",
    "Vedic Astrology", "Horoscope", "Birth Chart", "Spiritual Consultation", "Pandit Rahul Bali",
    "Astrology Readings", "Kundli", "Jyotish"
  ],
  authors: [{ name: "Pandit Rahul Bali" }],
  creator: "Pandit Rahul Bali",
  publisher: "Bali Astrology",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  alternates: getAlternates(""),
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Bali Astrology",
    description: "Vedic Astrology guidance by Rahul Bali. Get horoscopes, birth chart readings, and consultations.",
    url: "https://baliastrology.com",
    siteName: "Bali Astrology",
    images: [
      {
        url: "/og-image.png", // Assuming an OG image will be provided or exists
        width: 1200,
        height: 630,
        alt: "Bali Astrology",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bali Astrology",
    description: "Vedic Astrology guidance by Rahul Bali. Get horoscopes, birth chart readings, and consultations.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const nonce = headersList.get("x-nonce") || "";

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Speed Optimizations: DNS Prefetch to establish early analytics connections */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

      </head>
      <body
        className={`${akshar.variable} ${sen.variable} bg-surface text-on-surface font-body selection:bg-primary-fixed selection:text-on-primary-fixed antialiased`}
      >
        <LanguageProvider>
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <JsonLd
            nonce={nonce}
            data={{
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Pandit Rahul Bali",
              "url": "https://baliastrology.com",
              "image": "https://baliastrology.com/og-image.png",
              "sameAs": [
                "https://x.com/baliastrology",
                "https://www.instagram.com/baliastrology",
                "https://www.youtube.com/@RahulBaliAstrology",
                "https://www.linkedin.com/in/rahulbaliastrology/",
                "https://www.threads.net/@baliastrology"
              ],
              "jobTitle": "Vedic Astrologer",
              "worksFor": {
                "@type": "Organization",
                "name": "Bali Astrology"
              },
              "description": "Pandit Rahul Bali Ji is a renowned expert in Vedic Astrology, providing personalized horoscopes and spiritual consultations."
            }}
          />
          {children}
          <BackToTop />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <GoogleAnalytics gaId="G-CXNZQJTRVS" nonce={nonce} />}
      </body>
    </html>
  );
}
