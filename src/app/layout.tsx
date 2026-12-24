import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { HOSPITAL_SITE } from '@/config/hospital';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  metadataBase: new URL(HOSPITAL_SITE.siteUrl),
  title: `${HOSPITAL_SITE.nameEn} | ${HOSPITAL_SITE.nameSi}`,
  description: HOSPITAL_SITE.seoDescriptionEn,
  keywords: HOSPITAL_SITE.seoKeywords,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_LK',
    alternateLocale: 'si_LK',
    url: HOSPITAL_SITE.siteUrl,
    siteName: HOSPITAL_SITE.nameEn,
    title: `${HOSPITAL_SITE.nameEn} | Matara & Katuwana`,
    description: HOSPITAL_SITE.seoDescriptionEn,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${HOSPITAL_SITE.nameEn} | Matara & Katuwana`,
    description: HOSPITAL_SITE.seoDescriptionEn,
  },
  robots: {
    index: true,
    follow: true,
  },
};

function buildStructuredData() {
  const clinicLocations = HOSPITAL_SITE.branches.map((br) => ({
    '@type': 'MedicalClinic',
    '@id': `${HOSPITAL_SITE.siteUrl}/#${br.code.toLowerCase()}`,
    name: `${HOSPITAL_SITE.nameEn}, ${br.titleEn}`,
    url: HOSPITAL_SITE.siteUrl,
    telephone: HOSPITAL_SITE.phoneDisplay,
    email: HOSPITAL_SITE.email,
    image: `${HOSPITAL_SITE.siteUrl}${HOSPITAL_SITE.badgeLogo}`,
    medicalSpecialty: 'TraditionalMedicine',
    address: {
      '@type': 'PostalAddress',
      streetAddress: br.streetAddress,
      addressLocality: br.addressLocality,
      addressRegion: br.addressRegion,
      postalCode: br.postalCode,
      addressCountry: 'LK',
    },
    openingHoursSpecification: br.schedule.map((rule) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: rule.schemaDays,
      opens: rule.opens,
      closes: rule.closes,
    })),
    sameAs: [HOSPITAL_SITE.facebookUrl],
  }));

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: HOSPITAL_SITE.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.qEn,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.aEn,
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [...clinicLocations, faqSchema],
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = buildStructuredData();

  return (
    <html lang="en" className={`${jakarta.variable} ${cormorant.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Sinhala:wght@400;500;600;700&family=Noto+Serif+Sinhala:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
