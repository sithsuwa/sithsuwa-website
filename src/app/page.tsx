'use client';

import React, { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Stethoscope,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { HOSPITAL_SITE, getWhatsAppHref, type BranchScheduleRule } from '@/config/hospital';

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function isBranchOpenNow(schedule: BranchScheduleRule[], timezone: string): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const wk = parts.find((p) => p.type === 'weekday')?.value ?? '';
  const day = WEEKDAY_INDEX[wk] ?? -1;
  let hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  if (hour === 24) hour = 0;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const nowMin = hour * 60 + minute;

  return schedule.some(
    (rule) => rule.days.includes(day) && nowMin >= rule.openMin && nowMin < rule.closeMin
  );
}

/**
 * Standalone bilingual public hospital website.
 * All hospital-specific copy, branches, physicians, treatments, FAQs, and assets come strictly from src/config/hospital.ts.
 * Intentionally contains zero links or references to internal clinic software.
 */
export default function HospitalPublicWebsite() {
  const [lang, setLang] = useState<'en' | 'si'>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMap, setOpenMap] = useState<Record<string, boolean> | null>(null);
  const si = lang === 'si';
  const waHref = getWhatsAppHref(lang);

  useEffect(() => {
    const compute = () => {
      const next: Record<string, boolean> = {};
      for (const br of HOSPITAL_SITE.branches) {
        next[br.code] = isBranchOpenNow(br.schedule, HOSPITAL_SITE.timezone);
      }
      setOpenMap(next);
    };
    compute();
    const timer = window.setInterval(compute, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const navItems = [
    { href: '#treatments', label: si ? 'ප්‍රතිකාර' : 'Treatments' },
    { href: '#doctors', label: si ? 'වෛද්‍යවරුන්' : 'Physicians' },
    { href: '#herbal', label: si ? 'ඖෂධ' : 'Herbal Formulations' },
    { href: '#locations', label: si ? 'ශාඛා සහ වේලාවන්' : 'Branches & Hours' },
    { href: '#faq', label: si ? 'ප්‍රශ්න' : 'FAQ' },
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[var(--site-bg)] text-[var(--site-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--site-accent)] focus:px-3 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        {si ? 'ප්‍රධාන අන්තර්ගතයට යන්න' : 'Skip to main content'}
      </a>

      {/* Clean Sticky Header - Zero internal system links */}
      <header className="sticky top-0 z-30 border-b border-[var(--site-rule)] bg-white/95 shadow-[0_1px_3px_rgba(8,30,21,0.04)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[var(--site-section-max)] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10 2xl:px-12">
          <a href="#" className="flex min-w-0 items-center gap-2.5 lg:shrink-0 lg:gap-3">
            <img
              src={HOSPITAL_SITE.emblemLogo}
              alt={si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}
              className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11"
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold leading-snug text-[var(--site-hero-bg)] lg:whitespace-nowrap lg:text-[15px] sinhala-safe">
                {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.shortEn}
              </div>
              <div className="truncate text-[11px] font-medium text-[var(--site-ink-muted)] sinhala-safe">
                {si ? HOSPITAL_SITE.taglineSi : HOSPITAL_SITE.taglineEn}
              </div>
            </div>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-medium text-[var(--site-ink-body)] lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-[var(--site-accent)] sinhala-safe"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(si ? 'en' : 'si')}
              aria-label={si ? 'Switch website language to English' : 'වෙබ් අඩවිය සිංහල භාෂාවට මාරු කරන්න'}
              className="whitespace-nowrap rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-[var(--site-bg)] px-2.5 py-1.5 text-xs font-semibold text-[var(--site-hero-bg)] transition hover:border-[var(--site-accent)] sm:px-3"
            >
              {si ? 'English' : 'සිංහල'}
            </button>

            <a
              href={HOSPITAL_SITE.phoneHref}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[var(--site-accent-hover)] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {HOSPITAL_SITE.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-site-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] p-2 text-[var(--site-ink)] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <nav
            id="mobile-site-menu"
            aria-label="Mobile navigation"
            className="border-t border-[var(--site-rule)] bg-white px-4 py-3 lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-[var(--site-ink-body)] hover:bg-[var(--site-bg)] hover:text-[var(--site-accent)] sinhala-safe"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={HOSPITAL_SITE.phoneHref}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> {HOSPITAL_SITE.phoneDisplay}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-[var(--site-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--site-hero-bg)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span className="sinhala-safe">{si ? 'WhatsApp පණිවිඩයක්' : 'WhatsApp Us'}</span>
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* Heritage Sanctuary Hero */}
        <section className="relative overflow-hidden bg-[var(--site-hero-bg)] text-white">
          {/* Subtle atmospheric botanical illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full opacity-25"
            style={{
              background:
                'radial-gradient(circle, rgba(95, 209, 116, 0.32) 0%, rgba(8, 52, 30, 0) 70%)',
            }}
          />
          <div className="relative mx-auto grid max-w-[var(--site-section-max)] items-center gap-10 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.35fr_0.65fr] lg:px-10 lg:pt-20 lg:pb-24 2xl:gap-16 2xl:px-12 2xl:pt-24 2xl:pb-28">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/[0.06] px-3 py-1 text-xs font-medium text-emerald-100">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#5fd174]" aria-hidden="true" />
                <span>{HOSPITAL_SITE.registrationNo}</span>
              </div>

              <h1
                className={`mt-5 text-3xl font-semibold leading-[1.12] tracking-tight sm:text-5xl 2xl:text-[54px] ${
                  si ? 'sinhala-safe leading-[1.3]' : 'font-editorial'
                }`}
              >
                {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}
              </h1>

              <p className="mt-5 text-lg font-normal text-emerald-100 sm:text-xl sinhala-safe">
                {si ? HOSPITAL_SITE.taglineSi : HOSPITAL_SITE.taglineEn}
              </p>

              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-emerald-50/85 sm:text-base sinhala-safe">
                {si ? HOSPITAL_SITE.heritageSi : HOSPITAL_SITE.heritageEn}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={HOSPITAL_SITE.phoneHref}
                  className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] bg-white px-5 py-3 text-sm font-bold text-[var(--site-hero-bg)] shadow-[0_6px_18px_rgba(4,24,14,0.22)] hover:bg-emerald-50"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="sinhala-safe">
                    {si ? 'වෛද්‍ය උපදේශන සඳහා අමතන්න' : 'Call for Consultation'}
                  </span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(4,24,14,0.18)] hover:bg-[#258237]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span className="sinhala-safe">{si ? 'WhatsApp' : 'WhatsApp'}</span>
                </a>
                <a
                  href="#locations"
                  className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] border border-white/30 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span className="sinhala-safe">
                    {si ? 'රෝහල් ලිපින සහ වේලාවන්' : 'View Branches & Hours'}
                  </span>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-end">
              <div className="rounded-full border border-emerald-200/15 bg-white/[0.03] p-3">
                <div className="flex flex-col items-center rounded-full border border-emerald-200/25 bg-white/[0.06] p-7 shadow-[0_24px_60px_rgba(4,24,14,0.35)] sm:p-9">
                  <img
                    src={HOSPITAL_SITE.badgeLogo}
                    alt={HOSPITAL_SITE.nameEn}
                    className="h-36 w-36 object-contain sm:h-44 sm:w-44"
                  />
                </div>
              </div>
              <div className="mt-4 text-center text-xs font-medium text-emerald-100/85 sinhala-safe lg:text-right">
                {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.shortEn}
              </div>
            </div>
          </div>

          {/* Subtle Letterhead-Echoing Curved Ribbon Transition */}
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-14"
            aria-hidden="true"
          >
            <path d="M0,24 Q720,78 1440,18 L1440,72 L0,72 Z" fill="var(--site-accent-leaf)" opacity="0.35" />
            <path d="M0,40 Q720,82 1440,30 L1440,72 L0,72 Z" fill="var(--site-bg)" />
          </svg>
        </section>

        {/* Quiet Editorial Heritage Strip */}
        <div className="border-b border-[var(--site-rule)] bg-[var(--site-bg)]">
          <div className="mx-auto grid max-w-[var(--site-section-max)] grid-cols-2 gap-4 px-4 py-5 text-center sm:px-6 lg:grid-cols-4 lg:px-10 2xl:px-12">
            <div className="text-xs font-medium text-[var(--site-ink-body)] sinhala-safe">
              <div className="font-editorial text-sm font-semibold text-[var(--site-hero-bg)]">
                {si ? 'ලියාපදිංචි රෝහල' : 'Registered Hospital'}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--site-ink-muted)]">{HOSPITAL_SITE.registrationNo}</div>
            </div>
            <div className="text-xs font-medium text-[var(--site-ink-body)] sinhala-safe">
              <div className="font-editorial text-sm font-semibold text-[var(--site-hero-bg)]">
                {si ? 'මාතර සහ කටුවන' : 'Matara & Katuwana'}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--site-ink-muted)]">
                {si ? 'දකුණු පළාතේ ශාඛා දෙකක්' : 'Two Southern Province locations'}
              </div>
            </div>
            <div className="text-xs font-medium text-[var(--site-ink-body)] sinhala-safe">
              <div className="font-editorial text-sm font-semibold text-[var(--site-hero-bg)]">
                {si ? 'බාහිර සහ නේවාසික' : 'OPD & Inpatient Care'}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--site-ink-muted)]">
                {si ? 'පංචකර්ම සහ පත්‍ය ආහාර' : 'Panchakarma & Pathya meals'}
              </div>
            </div>
            <div className="text-xs font-medium text-[var(--site-ink-body)] sinhala-safe">
              <div className="font-editorial text-sm font-semibold text-[var(--site-hero-bg)]">
                {si ? 'සිංහල සහ ඉංග්‍රීසි' : 'English & සිංහල'}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--site-ink-muted)]">
                {si ? 'විමසීම් සඳහා දුරකථන / WhatsApp' : 'Phone & WhatsApp inquiries'}
              </div>
            </div>
          </div>
        </div>

        {/* Clinical Specialties - Editorial Ruled Monograph Grid (1 -> 2 -> 3 cols) */}
        <section id="treatments" className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12">
          <div className="max-w-2xl">
            <h2
              className={`text-2xl font-semibold tracking-tight text-[var(--site-ink)] sm:text-4xl ${
                si ? 'sinhala-safe leading-[1.35]' : 'font-editorial'
              }`}
            >
              {si
                ? 'සාම්ප්‍රදායික ගම්පහ සිද්ධායුර්වේද ප්‍රතිකාර සේවා'
                : 'Authentic Gampaha Siddhayurveda Care'}
            </h2>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[var(--site-ink-muted)] sm:text-base sinhala-safe">
              {si
                ? 'පාරම්පරික වෛද්‍ය දැනුම හා ක්‍රමානුකූල නේවාසික සහ බාහිර රෝගී ප්‍රතිකාර පද්ධතියක් යටතේ සුවසේවාව සපයයි.'
                : 'Individualized herbal regimens, Panchakarma therapies, and orthopedic bone-setting administered under qualified physicians.'}
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 md:grid-cols-2 xl:grid-cols-3 2xl:gap-x-14">
            {HOSPITAL_SITE.specialties.map((sp, idx) => (
              <article
                key={sp.en}
                className="flex gap-4 border-t border-[var(--site-rule)] py-7"
              >
                <span className="font-editorial mt-0.5 w-7 shrink-0 text-base font-semibold text-[var(--site-accent)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[var(--site-ink)] sm:text-lg sinhala-safe">
                    {si ? sp.si : sp.en}
                  </h3>
                  <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-[var(--site-ink-muted)] sinhala-safe">
                    {si ? sp.descSi : sp.descEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Consultant Physicians */}
        <section id="doctors" className="border-y border-[var(--site-rule)] bg-[var(--site-surface)]">
          <div className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12">
            <h2
              className={`text-2xl font-semibold tracking-tight text-[var(--site-ink)] sm:text-4xl ${
                si ? 'sinhala-safe leading-[1.35]' : 'font-editorial'
              }`}
            >
              {si ? 'වෛද්‍ය මණ්ඩලය' : 'Consultant Physicians'}
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {HOSPITAL_SITE.doctors.map((doc) => (
                <article
                  key={doc.nameEn}
                  className="border-l-2 border-[var(--site-accent)] pl-6"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--site-accent)] sinhala-safe">
                    <Stethoscope className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{si ? doc.roleSi : doc.roleEn}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[var(--site-ink)] sinhala-safe font-editorial">
                    {si ? doc.nameSi : doc.nameEn}
                  </h3>
                  <p className="mt-0.5 text-sm italic text-[var(--site-ink-muted)]">
                    {doc.qualification}
                  </p>
                  <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[var(--site-ink-body)] sinhala-safe">
                    {si ? doc.focusSi : doc.focusEn}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Single Bold Focal Band: Signature Herbal Formulation */}
        <section id="herbal" className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12">
          <div className="relative grid overflow-hidden rounded-2xl bg-[var(--site-hero-bg)] text-white shadow-[0_20px_50px_-18px_rgba(8,52,30,0.45)] lg:grid-cols-[1.45fr_0.55fr]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-25"
              style={{
                background:
                  'radial-gradient(circle, rgba(95, 209, 116, 0.38) 0%, rgba(8, 52, 30, 0) 70%)',
              }}
            />
            <div className="relative p-7 sm:p-10 lg:p-12">
              <div className="text-xs font-semibold text-emerald-200 sinhala-safe">
                {si ? 'සිත්සුව ඖෂධීය නිෂ්පාදන' : 'Signature Herbal Formulation'}
              </div>
              <h2
                className={`mt-2 text-2xl font-semibold leading-snug sm:text-4xl ${
                  si ? 'sinhala-safe' : 'font-editorial'
                }`}
              >
                {si ? HOSPITAL_SITE.featuredProduct.nameSi : HOSPITAL_SITE.featuredProduct.nameEn}
              </h2>
              <div className="mt-1 text-sm text-emerald-200/90 sinhala-safe">
                {si ? HOSPITAL_SITE.featuredProduct.nameEn : HOSPITAL_SITE.featuredProduct.nameSi}
              </div>
              <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-emerald-50/90 sm:text-base sinhala-safe">
                {si
                  ? HOSPITAL_SITE.featuredProduct.descSi
                  : HOSPITAL_SITE.featuredProduct.descEn}
              </p>
              <p className="mt-5 border-t border-white/15 pt-4 text-xs leading-relaxed text-emerald-100/85">
                {HOSPITAL_SITE.featuredProduct.ingredientsEn}
              </p>
            </div>

            <div className="flex flex-col justify-center border-t border-white/15 bg-[var(--site-hero-deep)] p-7 text-center lg:border-t-0 lg:border-l lg:p-10">
              <div className="text-xs font-medium text-emerald-200/85 sinhala-safe">
                {si ? 'පැකට්ටුවක මිල' : 'Per Pouch'}
              </div>
              <div className="mt-2 font-editorial text-4xl font-semibold text-white">
                {HOSPITAL_SITE.featuredProduct.priceLkr}
              </div>
              <div className="mt-2 text-xs text-emerald-100/75 sinhala-safe">
                {si
                  ? 'මාතර සහ කටුවන ශාඛාවලින් ලබාගත හැක'
                  : 'Available at our dispensaries'}
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#258237]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {si ? 'WhatsApp මඟින් විමසන්න' : 'Inquire on WhatsApp'}
                </a>
                <a
                  href={HOSPITAL_SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {si ? 'විමසීම් සඳහා අමතන්න' : 'Inquire by Phone'}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Branches & Hours */}
        <section id="locations" className="border-t border-[var(--site-rule)] bg-[var(--site-surface)]">
          <div className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12">
            <h2
              className={`text-2xl font-semibold tracking-tight text-[var(--site-ink)] sm:text-4xl ${
                si ? 'sinhala-safe leading-[1.35]' : 'font-editorial'
              }`}
            >
              {si ? 'මාතර ප්‍රධාන රෝහල සහ කටුවන ශාඛාව' : 'Locations & Clinic Hours'}
            </h2>

            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:gap-8">
              {HOSPITAL_SITE.branches.map((br) => {
                const isOpen = openMap ? openMap[br.code] : null;
                return (
                  <article
                    key={br.code}
                    className="flex flex-col justify-between border-t-2 border-[var(--site-accent)] bg-[var(--site-bg)] p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="text-lg font-bold text-[var(--site-hero-bg)] sinhala-safe">
                          {si ? br.titleSi : br.titleEn}
                        </h3>
                        {isOpen !== null && (
                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold sinhala-safe ${
                              isOpen
                                ? 'bg-[var(--site-accent-soft)] text-[var(--site-accent)]'
                                : 'bg-[#efeee6] text-[var(--site-ink-muted)]'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isOpen ? 'bg-[var(--site-accent-leaf)]' : 'bg-stone-400'
                              }`}
                              aria-hidden="true"
                            />
                            {isOpen
                              ? si
                                ? 'දැන් විවෘතයි (පොහොය හැර)'
                                : 'Open now (excl. Poya)'
                              : si
                                ? 'දැන් වසා ඇත'
                                : 'Closed now'}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 space-y-3 text-sm text-[var(--site-ink-body)]">
                        <div className="flex items-start gap-2.5">
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent)]"
                            aria-hidden="true"
                          />
                          <span className="sinhala-safe">{si ? br.addressSi : br.addressEn}</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <Clock
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent)]"
                            aria-hidden="true"
                          />
                          <span className="sinhala-safe">{si ? br.hoursSi : br.hoursEn}</span>
                        </div>
                      </div>

                      <p className="mt-4 text-xs leading-relaxed text-[var(--site-ink-muted)] sinhala-safe">
                        {si ? br.noteSi : br.noteEn}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
                      <a
                        href={HOSPITAL_SITE.phoneHref}
                        className="inline-flex items-center gap-1.5 rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--site-accent-hover)]"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        {HOSPITAL_SITE.phoneDisplay}
                      </a>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[var(--site-btn-radius)] border border-[var(--site-accent)] bg-white px-4 py-2 text-xs font-semibold text-[var(--site-accent)] transition hover:bg-[var(--site-accent-soft)]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${br.mapQuery}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-4 py-2 text-xs font-semibold text-[var(--site-ink)] transition hover:border-[var(--site-accent)]"
                      >
                        Google Maps <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions - Clean Ruled Editorial Accordion */}
        <section id="faq" className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12">
          <div className="max-w-2xl">
            <h2
              className={`text-2xl font-semibold tracking-tight text-[var(--site-ink)] sm:text-4xl ${
                si ? 'sinhala-safe leading-[1.35]' : 'font-editorial'
              }`}
            >
              {si ? 'නිතර අසන ප්‍රශ්න' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="mt-8 border-t border-[var(--site-rule)]">
            {HOSPITAL_SITE.faqs.map((faq) => (
              <details
                key={faq.qEn}
                className="group border-b border-[var(--site-rule)] py-4 sm:py-5"
              >
                <summary className="ws-interactive flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-[var(--site-ink)] hover:text-[var(--site-accent)] sm:text-lg sinhala-safe [&::-webkit-details-marker]:hidden">
                  <span>{si ? faq.qSi : faq.qEn}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--site-accent)] transition-transform duration-[var(--dur-base)] ease-[var(--ease-standard)] group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="ws-faq-body mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--site-ink-body)] sm:text-base sinhala-safe">
                  {si ? faq.aSi : faq.aEn}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* Quiet Public Footer - Strictly public info, zero internal ERP reference */}
      <footer className="bg-[var(--site-hero-deep)] py-10 text-emerald-100">
        <div className="mx-auto flex max-w-[var(--site-section-max)] flex-wrap items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-10 2xl:px-12">
          <div>
            <div className="font-semibold text-white sinhala-safe">
              {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}
            </div>
            <div className="mt-1 space-x-2 text-emerald-200/80">
              <span>{HOSPITAL_SITE.registrationNo}</span>
              <span aria-hidden="true">|</span>
              <a href={`mailto:${HOSPITAL_SITE.email}`} className="hover:underline">
                {HOSPITAL_SITE.email}
              </a>
              <span aria-hidden="true">|</span>
              <a href={HOSPITAL_SITE.phoneHref} className="hover:underline">
                {HOSPITAL_SITE.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-3.5 py-2 font-semibold text-white transition hover:bg-[#258237]"
            >
              WhatsApp
            </a>
            <a
              href={HOSPITAL_SITE.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[var(--site-btn-radius)] border border-white/25 px-3.5 py-2 font-semibold text-white transition hover:bg-white/10"
            >
              Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
