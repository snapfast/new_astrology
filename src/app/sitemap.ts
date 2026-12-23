import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://baliastrology.com';

  const staticRoutes = [
    '',
    '/about',
    '/reviews',
    '/book-astrology-reading-online',
    '/horoscope',
    '/kp-horary',
    '/kp-horoscope',
    '/free-horoscope',
    '/panchang',
    '/hora',
    '/transits',
    '/transits-table',
    '/transits-per-ascendant',
    '/biorhythm',
    '/numerology',
    '/panch-pakshi',
    '/btr',
    '/stotras',
    '/navagraha-stotram',
    '/ganesh-stuti',
    '/ganesha-pancharatnam',
    '/saraswati-stuti',
    '/surya-ashtakam',
    '/shiva-panchakshara-stotram',
    '/mahalakshmi-ashtakam',
    '/faq',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return staticRoutes;
}
