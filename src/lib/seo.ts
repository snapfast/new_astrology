import type { Metadata } from 'next';

export const SITE_URL = "https://baliastrology.com";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function cleanRoutePath(path: string = ""): string {
  const trimmed = (path || "").trim();
  if (trimmed === "/" || trimmed === "") {
    return "";
  }
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function getAlternates(path: string = "") {
  const cleanPath = cleanRoutePath(path);
  const url = `${SITE_URL}${cleanPath}`;

  return {
    canonical: url,
    languages: {
      "en": url,
      "en-US": url,
      "x-default": url,
    },
  };
}

export const PUBLISHER_SCHEMA = {
  "@type": "Organization",
  "name": "Bali Astrology",
  "url": SITE_URL,
  "logo": {
    "@type": "ImageObject",
    "url": `${SITE_URL}/og-image.png`,
  },
};

export function buildBreadcrumbNode(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "item": `${SITE_URL}${cleanRoutePath(item.path)}`,
    })),
  };
}

export const generateBreadcrumbSchema = (
  items: BreadcrumbItem[]
): Record<string, unknown> => ({
  "@context": "https://schema.org",
  ...buildBreadcrumbNode(items),
});

export const generateWebPageSchema = (
  title: string,
  description: string,
  url: string,
  breadcrumbs?: BreadcrumbItem[]
): Record<string, unknown> => {
  const webPageNode: Record<string, unknown> = {
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": url,
    "isPartOf": {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "name": "Bali Astrology",
      "url": SITE_URL,
    },
    "publisher": PUBLISHER_SCHEMA,
  };

  if (breadcrumbs && breadcrumbs.length > 0) {
    return {
      "@context": "https://schema.org",
      "@graph": [webPageNode, buildBreadcrumbNode(breadcrumbs)],
    };
  }

  return {
    "@context": "https://schema.org",
    ...webPageNode,
  };
};

export function generateFAQSchema(
  faqs: ReadonlyArray<{ q: string; a: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  };
}

export function generateStotraSchema({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  const cleanPath = cleanRoutePath(path);
  const url = `${SITE_URL}${cleanPath}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": title,
        "description": description,
        "inLanguage": ["sa", "en"],
        "mainEntityOfPage": url,
        "url": url,
        "author": {
          "@type": "Person",
          "name": "Pandit Rahul Bali",
          "url": `${SITE_URL}/about`,
        },
        "publisher": PUBLISHER_SCHEMA,
        "image": `${SITE_URL}/og-image.png`,
      },
      buildBreadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Stotras & Stutis", path: "/stotras" },
        { name: title, path: cleanPath },
      ]),
    ],
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogAlt,
  ogType = "website",
  robots,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogAlt?: string;
  ogType?: "website" | "profile" | "article";
  robots?: Metadata["robots"];
}): Metadata {
  const cleanPath = cleanRoutePath(path);
  const fullUrl = `${SITE_URL}${cleanPath}`;
  const socialTitle = title.includes("Bali Astrology")
    ? title
    : `${title} | Bali Astrology`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(robots ? { robots } : {}),
    alternates: getAlternates(cleanPath),
    openGraph: {
      title: socialTitle,
      description,
      url: fullUrl,
      siteName: "Bali Astrology",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: ogAlt || socialTitle,
        },
      ],
      locale: "en_US",
      type: ogType,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}
