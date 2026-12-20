import type { MetadataRoute } from 'next';
import { siteDomain } from './lib/site-data';

const baseUrl = siteDomain;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
