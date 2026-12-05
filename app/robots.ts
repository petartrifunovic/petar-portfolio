import type { MetadataRoute } from 'next';
import { SITE_URL } from './utils/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // the unlinked lab and draft pages, and the API, stay out of search
      disallow: [
        '/api/',
        '/art-lab',
        '/contact-lab',
        '/design',
        '/development',
        '/expertise-lab',
        '/hero-lab',
        '/sea-lab',
        '/stack-lab',
        '/tools-lab',
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
