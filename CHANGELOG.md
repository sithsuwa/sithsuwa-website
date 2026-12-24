# Changelog — `sithsuwa-website`

Independent Semantic Versioning (`MAJOR.MINOR.PATCH`) following the rules in workspace `AGENTS.md` Section 8.

## [1.0.1] — 2026-12-24
### Fixed
- Loaded `Noto Sans Sinhala` via Google Fonts stylesheet (`display=swap`) instead of `next/font/google` to fix the Next.js 15 Vercel production build error (`8a60c6b`).
### Docs
- Added `CHANGELOG.md` and aligned `package.json` version to `1.0.1` (`docs(release)`).

## [1.0.0] — 2026-12-24
### Added
- Initial bilingual (English / සිංහල) public hospital website with modular `src/config/hospital.ts`, WhatsApp CTAs, live `Asia/Colombo` branch status, 5-item bilingual FAQ, `sitemap.xml`, `robots.txt`, dynamic OpenGraph share card, and `MedicalClinic` + `FAQPage` JSON-LD (`3e66350`).
- Live at `https://sithsuwa.com` via Vercel + Cloudflare DNS.
