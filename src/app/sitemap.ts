import type { MetadataRoute } from 'next';
import { HOSPITAL_SITE } from '@/config/hospital';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: HOSPITAL_SITE.siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${HOSPITAL_SITE.siteUrl}/shop`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];
}
