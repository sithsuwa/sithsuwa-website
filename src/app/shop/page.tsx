import type { Metadata } from 'next';
import { HOSPITAL_SITE } from '@/config/hospital';
import { ShopClient } from './ShopClient';

export const metadata: Metadata = {
  title: `Herbal Dispensary & Shop | ${HOSPITAL_SITE.nameEn}`,
  description:
    'Browse classical Gampaha Siddhayurveda formulations including Prathishakthi Peyawa, medicated oils, balms, Churna powders, and Kashaya packs. Inquire directly on WhatsApp or email.',
  alternates: {
    canonical: '/shop',
  },
  openGraph: {
    title: `Herbal Dispensary & Shop | ${HOSPITAL_SITE.nameEn}`,
    description:
      'Classical Ayurvedic immunity brews, herbal oils, balms, and decoction packs dispensed from Matara and Katuwana.',
    url: `${HOSPITAL_SITE.siteUrl}/shop`,
  },
};

export default function ShopPage() {
  return <ShopClient />;
}
