# Changelog - `sithsuwa-website`

Independent Semantic Versioning (`MAJOR.MINOR.PATCH`).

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
