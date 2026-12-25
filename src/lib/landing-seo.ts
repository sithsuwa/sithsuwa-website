import type { Metadata } from 'next';
import { HOSPITAL_SITE, type ServiceLandingPage } from '@/config/hospital';

export function buildLandingMetadata(page: ServiceLandingPage): Metadata {
  const url = `${HOSPITAL_SITE.siteUrl}/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: {
      canonical: `/${page.slug}`,
    },
    openGraph: {
      type: 'website',
      locale: 'en_LK',
      alternateLocale: 'si_LK',
      url,
      siteName: HOSPITAL_SITE.nameEn,
      title: page.metaTitle,
      description: page.metaDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export function buildLandingJsonLd(page: ServiceLandingPage) {
  const url = `${HOSPITAL_SITE.siteUrl}/${page.slug}`;
  const branch =
    page.branchIndex !== undefined ? HOSPITAL_SITE.branches[page.branchIndex] : HOSPITAL_SITE.branches[0];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: HOSPITAL_SITE.nameEn,
            item: HOSPITAL_SITE.siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.titleEn,
            item: url,
          },
        ],
      },
      {
        '@type': 'MedicalWebPage',
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: ['en', 'si'],
        about: {
          '@type': 'MedicalClinic',
          name: `${HOSPITAL_SITE.nameEn}, ${branch.titleEn}`,
          url: HOSPITAL_SITE.siteUrl,
          telephone: HOSPITAL_SITE.phoneDisplay,
          address: {
            '@type': 'PostalAddress',
            streetAddress: branch.streetAddress,
            addressLocality: branch.addressLocality,
            addressRegion: branch.addressRegion,
            postalCode: branch.postalCode,
            addressCountry: 'LK',
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.qEn,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.aEn,
          },
        })),
      },
    ],
  };
}
