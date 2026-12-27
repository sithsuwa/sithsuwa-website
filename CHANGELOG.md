# Changelog - `sithsuwa-website`

Independent Semantic Versioning (`MAJOR.MINOR.PATCH`).

## [1.5.5] - 2026-12-27
### Updated
- Updated physician portraits (`public/assets/doctor-ajith.jpg`, `public/assets/doctor-lakshmi.jpg`) to include natural modern spectacles matching both doctors' real everyday appearance.
- Removed the 2-card secondary branch photo strip from the homepage Locations section (keeping the clean 2-card primary Matara and Katuwana branch showcase) and removed unused `secondaryImage`/`secondaryCaption*` config fields.
- Added modular `googleReviewUrl` (`https://g.page/r/CUY1NUoaUH-pEBM/review`) in `src/config/hospital.ts` and a **Google Reviews** button in the homepage footer alongside WhatsApp and Facebook.

## [1.5.4] - 2026-12-27
### Improved
- Upgraded `public/assets/branch-katuwana.jpg` (`315 KB`, 1344x756) from the old closed-shutter Street View capture to a retouched 2026 sunlit open-storefront photograph of Katuwana Outpatient Dispensary (scuffs, rebar, PVC stub, dangling wires, roof antenna, glass reflections, posters, and adjacent shop clutter removed while preserving the exact building and pixel-faithful 3D Sinhala signboard).
- Added `public/assets/branch-katuwana-interior.jpg` (`217 KB`, 1344x756), a retouched 2026 photograph of the real Katuwana waiting lounge and glass Ayurvedic medicine dispensing counter (people and clutter cleared for privacy and cleanliness), wired to `/katuwana-dispensary` as its `locationImage`.
- Added a clean 2-card secondary branch photo strip in the homepage Locations section showcasing `branch-matara-facade.jpg` and `branch-katuwana-interior.jpg` with bilingual captions.

## [1.5.3] - 2026-12-26
### Changed
- Removed the hero eyebrow pill (`Gampaha Siddhayurveda · Southern Sri Lanka`) from `src/app/page.tsx` for a cleaner dual-script hospital title opening.

## [1.5.2] - 2026-12-26
### Improved
- Elevated `public/assets/branch-matara.jpg` (`299 KB`) with a clean freshly washed concrete bridge, crisp white-and-terracotta walls, golden morning sky, tidy tropical canal bank, and pixel-exact original 2026 green-and-red hospital signboard.
- Elevated `public/assets/branch-matara-facade.jpg` (`305 KB`) to editorial architectural photography (removed dangling porch wires, glass notices, and wheelchair; added subtle warm recessed ceiling lights and lush planters while preserving the exact real Matara building).

## [1.5.1] - 2026-12-26
### Updated
- Replaced `public/assets/branch-matara.jpg` with the new 2026 Matara hospital entrance bridge and green-and-red signboard photograph (overhead wires removed, soft morning sky, original signboard pixels preserved cleanly).
- Added `public/assets/branch-matara-facade.jpg` (golden-hour blue-sky Matara hospital pillars and glass reception facade, cropped and color-graded with zero AI alteration) and wired it to `/panchakarma-matara`.

## [1.5.0] - 2026-12-26
### Added
- Added 3 bilingual (English / සිංහල) static SEO landing pages powered by modular `HOSPITAL_SITE.landingPages` config and shared `ServiceLandingClient`:
  - `/panchakarma-matara`: residential & outpatient 3/7/14/21-day Panchakarma packages, overseas family coordination, and targeted FAQs.
  - `/orthopedic-ayurveda`: traditional Kadum Bidum bone-setting, fractures, sciatica, spine, arthritis, and inpatient recovery guide.
  - `/katuwana-dispensary`: ancestral Katuwana branch guide (Middeniya Road, Mon/Wed/Sat 8 AM - 6 PM pola-day hours, directions, and Matara inpatient link).
- Added per-page canonical metadata, OpenGraph tags, and `BreadcrumbList` + `MedicalWebPage` + `FAQPage` JSON-LD structured data (`src/lib/landing-seo.ts`).
- Added all 3 routes to `sitemap.ts`, internal footer links on the homepage, and automated HTTP/CSP/leak/em-dash assertions in `scripts/smoke-test.mjs`.

## [1.4.1] - 2026-12-25
### Security & Operations
- Added `Content-Security-Policy` header in `next.config.ts` tailored for Next.js static rendering, Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`), and same-origin Vercel Analytics with production `upgrade-insecure-requests`.
- Added zero-dependency automated smoke test (`scripts/smoke-test.mjs`, `npm run smoke`) verifying homepage, `/shop`, `/robots.txt`, `/sitemap.xml`, custom `404`, CSP/security headers, zero ERP leaks, zero em dashes, and `www.sithsuwa.com` `308` permanent redirect.

## [1.4.0] - 2026-12-25
### Security & Performance
- Added HTTP security headers (`Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, `Permissions-Policy`) and asset caching headers in `next.config.ts`.
- Compressed all 18 local photographs in `public/assets/` to progressive web-optimized JPEGs (total asset payload reduced from 13.1 MB to 2.4 MB, an 81.5% reduction for fast Sri Lankan mobile loading).
### Improved
- Split `/shop` into a Server Component wrapper (`shop/page.tsx`) with dedicated SEO metadata and `/shop` canonical URL plus `ShopClient.tsx`.
- Added Escape-key dismissal and scroll locking to the `/shop` inquiry drawer and Escape dismissal to the mobile navigation menu; synced `<html lang>` dynamically when switching between English and Sinhala.
- Added a branded custom `not-found.tsx` 404 page matching the sanctuary design.

## [1.3.5] - 2026-12-25
### Improved
- Removed `REG NO. MTR/1/9516` from the hero badge and editorial trust strip so it appears only in the bottom footer.
- Retouched and perspective-corrected both real branch exterior photos (`public/assets/branch-matara.jpg` and `public/assets/branch-katuwana.jpg`) to clean 16:9 daylight architectural framing with clutter, wires, stains, and stickers removed.

## [1.3.4] - 2026-12-25
### Updated
- Replaced placeholder branch photos (`public/assets/branch-matara.jpg` and `public/assets/branch-katuwana.jpg`) with real public Google Maps exterior photographs showing both branch facades and signboards.
- Updated `public/assets/README.md` status for both branch photos.

## [1.3.3] - 2026-12-25
### Updated
- Refreshed both consultant physician portraits (`public/assets/doctor-ajith.jpg` and `public/assets/doctor-lakshmi.jpg`) from the original photos with a cleaner matte skin finish, brighter soft daylight, modern tailored white consultant coats over coordinated sage attire, and a bright contemporary clinic interior while preserving exact facial identity.

## [1.3.2] - 2026-12-25
### Updated
- Replaced placeholder physician portraits (`public/assets/doctor-ajith.jpg` and `public/assets/doctor-lakshmi.jpg`) with retouched real portraits of Dr. Ajith Upali Ranaweera and Dr. D. P. L. N. Nimalsooriya in cohesive Ayurvedic clinic lighting and attire.
- Updated `public/assets/README.md` status for both physician portraits.

## [1.3.1] - 2026-12-24
### Improved
- Removed the Play/Pause button from `ProductCarousel` so the herbal product slideshow advances continuously and smoothly every `4.8s` with stacked crossfade image transitions (`scale-[1.03]` / `opacity` over `700ms`) and gentle text entrance (`ws-hero-enter`). Manual clicks reset the timer cleanly so slides never double-jump.

## [1.3.0] - 2026-12-24
### Added
- Expanded `src/config/hospital.ts` with 7 bilingual herbal dispensary products (`SS-001` through `SS-007`), local photo paths, ingredients, usage notes, and editable pricing labels.
- Added interactive auto-cycling `ProductCarousel` (`#herbal`) with pause-on-hover/focus, `prefers-reduced-motion` support, prev/next/play-pause controls, slide dots, clickable thumbnails, and direct WhatsApp inquiry links.
- Added dedicated `/shop` page (`src/app/shop/page.tsx`) with category filter tabs, search, bilingual toggle, and a lightweight order inquiry list drawer (WhatsApp and email, no payment gateway required).
- Added `/shop` to `sitemap.ts` and documented all 6 new product placeholder filenames in `public/assets/README.md`.

## [1.2.0] - 2026-12-24
### Added
- Saved 12 cohesive local editorial placeholder photographs in `public/assets/` (`hero-sanctuary.jpg`, `panchakarma-shirodhara.jpg`, 6 specialty photos, `product-prathishakthi.jpg`, `doctor-ajith.jpg`, `doctor-lakshmi.jpg`, `branch-matara.jpg`, `branch-katuwana.jpg`) with a drop-in replacement guide at `public/assets/README.md`.
- Added Panchakarma Programs & Brochures section (`#panchakarma`) with 4 curated bilingual therapy packages (3, 7, 14, and 21 days), an accessible Booking Request modal (pre-filled WhatsApp and email inquiry), and a printable/downloadable A4 brochure viewer using portal-safe print CSS.
### Improved
- Integrated all local photos across the hero, specialties, Panchakarma suite, consultant physicians, Prathishakthi Peyawa showcase, and Matara/Katuwana branch cards with responsive aspect ratios, lazy loading, subtle gradient scrims, and gentle hover depth.

## [1.1.0] - 2026-12-24
### Improved
- Replaced `Source Serif 4` with `Cormorant Garamond` and added `Noto Serif Sinhala` alongside `Noto Sans Sinhala` for an authentic botanical-heritage typographic pairing across English and Sinhala headings.
- Fixed Sinhala word and letter spacing (`letter-spacing: 0`, `word-spacing: -0.02em`, generous line-height) and fixed the `.sinhala-safe` collision that previously overrode English serif physician names.
- Elevated the whole layout with warm parchment, soft sage-mist alternating bands, deep apothecary pine, restrained sandalwood-gold hairline rules and botanical dividers, breathing canopy illumination, floating emblem crest, gentle scroll-reveal fades (`prefers-reduced-motion` safe), herb chips for Prathishakthi Peyawa, physician monogram crests, and pulsing live open-branch indicators.

## [1.0.3] - 2026-12-24
### Improved
- Elevated heritage hero framing (subtle radial botanical illumination and double-ring emblem seal), added quiet editorial trust strip, replaced repeated leaf icons with serif monograph numerals, refined depth on the Prathishakthi Peyawa focal card, removed all em dashes across source copy, and enabled Vercel Web Analytics with `sin1` region.

## [1.0.2] - 2026-12-24
### Improved
- Fluid widescreen container (`clamp(72rem, 88vw, 96rem)`) and section vertical padding (`clamp(3.5rem, 5.5vw, 5.5rem)`), balanced `xl:grid-cols-3` specialties grid, aligned branch card action bars, unified motion tokens with smooth FAQ accordion reveal, and `44px+` touch targets on coarse pointers.

## [1.0.1] - 2026-12-24
### Fixed
- Loaded `Noto Sans Sinhala` via Google Fonts stylesheet (`display=swap`) instead of `next/font/google` to fix the Next.js 15 Vercel production build error (`8a60c6b`).
### Docs
- Added `CHANGELOG.md` and aligned `package.json` version to `1.0.1` (`docs(release)`).

## [1.0.0] - 2026-12-24
### Added
- Initial bilingual (English / සිංහල) public hospital website with modular `src/config/hospital.ts`, WhatsApp CTAs, live `Asia/Colombo` branch status, 5-item bilingual FAQ, `sitemap.xml`, `robots.txt`, dynamic OpenGraph share card, and `MedicalClinic` + `FAQPage` JSON-LD (`3e66350`).
- Live at `https://sithsuwa.com` via Vercel + Cloudflare DNS.
