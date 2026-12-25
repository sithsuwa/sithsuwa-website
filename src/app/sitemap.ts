import type { MetadataRoute } from 'next';
import { HOSPITAL_SITE } from '@/config/hospital';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: HOSPITAL_SITE.siteUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${HOSPITAL_SITE.siteUrl}/shop`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${HOSPITAL_SITE.siteUrl}/panchakarma-matara`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${HOSPITAL_SITE.siteUrl}/orthopedic-ayurveda`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${HOSPITAL_SITE.siteUrl}/katuwana-dispensary`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];
}
