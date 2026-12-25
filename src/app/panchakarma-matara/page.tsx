import { HOSPITAL_SITE } from '@/config/hospital';
import { ServiceLandingClient } from '@/components/ServiceLandingClient';
import { buildLandingJsonLd, buildLandingMetadata } from '@/lib/landing-seo';

const pageData = HOSPITAL_SITE.landingPages['panchakarma-matara'];

export const metadata = buildLandingMetadata(pageData);

export default function PanchakarmaMataraPage() {
  const jsonLd = buildLandingJsonLd(pageData);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceLandingClient page={pageData} />
    </>
  );
}
