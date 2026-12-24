import type { MetadataRoute } from 'next';
import { HOSPITAL_SITE } from '@/config/hospital';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${HOSPITAL_SITE.siteUrl}/sitemap.xml`,
  };
}
