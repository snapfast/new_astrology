import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

const LAST_MODIFIED = new Date('2026-12-24T00:00:00.000Z');

const SITEMAP_GROUPS: Array<{
  routes: string[];
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  {
    routes: [''],
    changeFrequency: 'daily',
    priority: 1.0,
  },
  {
    routes: [
      '/panchang',
      '/hora',
      '/transits',
      '/transits-table',
      '/transits-per-ascendant',
      '/panch-pakshi',
    ],
    changeFrequency: 'daily',
    priority: 0.9,
  },
  {
    routes: [
      '/book-astrology-reading-online',
      '/free-horoscope',
      '/kp-horary',
      '/stotras',
      '/navagraha-stotram',
    ],
    changeFrequency: 'weekly',
    priority: 0.9,
  },
  {
    routes: [
      '/about',
      '/reviews',
      '/faq',
      '/numerology',
      '/biorhythm',
      '/btr',
      '/ganesh-stuti',
      '/ganesha-pancharatnam',
      '/saraswati-stuti',
      '/surya-ashtakam',
      '/shiva-panchakshara-stotram',
      '/mahalakshmi-ashtakam',
    ],
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    routes: ['/privacy', '/terms'],
    changeFrequency: 'yearly',
    priority: 0.3,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_GROUPS.flatMap(({ routes, changeFrequency, priority }) =>
    routes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: LAST_MODIFIED,
      changeFrequency,
      priority,
    }))
  );
}
