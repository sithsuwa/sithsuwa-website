'use client';

import React, { useEffect, useRef, useState } from 'react';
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
  Leaf,
  Sparkles,
} from 'lucide-react';
import { HOSPITAL_SITE, getWhatsAppHref, type BranchScheduleRule } from '@/config/hospital';
import { PanchakarmaSection } from '@/components/PanchakarmaSection';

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

function Reveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`ws-scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}

function BotanicalRule({ align = 'left' }: { align?: 'left' | 'center' }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
    >
      <span className="h-px w-10 bg-[var(--site-gold)]/70" />
      <Leaf className="h-3.5 w-3.5 text-[var(--site-gold)]" strokeWidth={1.6} />
      <span className="h-px w-16 bg-[var(--site-rule)]" />
    </div>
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
  const herbs = HOSPITAL_SITE.featuredProduct.ingredientsEn
    .split('·')
    .map((h) => h.trim())
    .filter(Boolean);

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
    { href: '#panchakarma', label: si ? 'පංචකර්ම' : 'Panchakarma' },
    { href: '#doctors', label: si ? 'වෛද්‍යවරුන්' : 'Physicians' },
    { href: '#herbal', label: si ? 'ඖෂධ' : 'Herbal Care' },
    { href: '#locations', label: si ? 'ශාඛා' : 'Branches' },
    { href: '#faq', label: si ? 'ප්‍රශ්න' : 'FAQ' },
  ];

  const headingClass = si
    ? 'sinhala-display text-[1.85rem] font-semibold sm:text-[2.35rem]'
    : 'font-editorial text-[2.25rem] font-semibold leading-[1.1] sm:text-[3rem]';

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[var(--site-bg)] text-[var(--site-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--site-accent)] focus:px-3 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        {si ? 'ප්‍රධාන අන්තර්ගතයට යන්න' : 'Skip to main content'}
      </a>

      {/* Serene Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--site-rule)]/80 bg-[var(--site-bg)]/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-[var(--site-section-max)] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10 2xl:px-12">
          <a href="#" className="flex min-w-0 items-center gap-3 lg:shrink-0">
            <img
              src={HOSPITAL_SITE.emblemLogo}
              alt={si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}
              className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11"
            />
            <div className="min-w-0">
              <div
                className={`truncate text-[var(--site-hero-bg)] lg:whitespace-nowrap ${
                  si
                    ? 'sinhala-display text-[14.5px] font-semibold leading-[1.4]'
                    : 'font-editorial text-[19px] font-semibold leading-tight'
                }`}
              >
                {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.shortEn}
              </div>
              <div
                className={`truncate text-[11px] font-medium text-[var(--site-ink-muted)] ${
                  si ? 'sinhala-safe' : ''
                }`}
              >
                {si ? HOSPITAL_SITE.taglineSi : HOSPITAL_SITE.taglineEn}
              </div>
            </div>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 text-[13.5px] font-medium text-[var(--site-ink-body)] lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap transition-colors hover:text-[var(--site-accent)] ${
                  si ? 'sinhala-safe' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(si ? 'en' : 'si')}
              aria-label={
                si
                  ? 'Switch website language to English'
                  : 'වෙබ් අඩවිය සිංහල භාෂාවට මාරු කරන්න'
              }
              className="ws-interactive whitespace-nowrap rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
            >
              {si ? 'English' : 'සිංහල'}
            </button>

            <a
              href={HOSPITAL_SITE.phoneHref}
              className="ws-interactive hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-4 py-2 text-xs font-semibold text-white shadow-[0_2px_10px_-2px_rgba(9,45,29,0.28)] hover:bg-[var(--site-accent-hover)] sm:inline-flex"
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
              className="inline-flex rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white/80 p-2 text-[var(--site-ink)] lg:hidden"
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
            className="border-t border-[var(--site-rule)] bg-[var(--site-bg)] px-4 py-3.5 lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium text-[var(--site-ink-body)] hover:bg-[var(--site-bg-soft)] hover:text-[var(--site-accent)] ${
                    si ? 'sinhala-safe' : ''
                  }`}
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
                className="inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--site-hero-bg)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span className={si ? 'sinhala-safe' : ''}>
                  {si ? 'WhatsApp පණිවිඩයක්' : 'WhatsApp Us'}
                </span>
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* Tranquil Botanical Sanctuary Hero */}
        <section
          className="relative overflow-hidden text-white"
          style={{
            background:
              'linear-gradient(160deg, var(--site-hero-bg) 0%, #072518 60%, var(--site-hero-deep) 100%)',
          }}
        >
          {/* Full-bleed Local Sanctuary Photo blended softly under emerald gradient */}
          <img
            src={HOSPITAL_SITE.heroImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.26] mix-blend-luminosity"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(5, 29, 19, 0.94) 0%, rgba(9, 45, 29, 0.82) 52%, rgba(5, 29, 19, 0.72) 100%)',
            }}
          />
          {/* Breathing Canopy Glow + Warm Sandalwood Aura */}
          <div
            aria-hidden="true"
            className="ws-canopy-breathe pointer-events-none absolute -top-28 right-[-8%] h-[560px] w-[560px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(111, 211, 130, 0.3) 0%, rgba(9, 45, 29, 0) 68%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 h-[420px] w-[420px] rounded-full opacity-20"
            style={{
              background:
                'radial-gradient(circle, rgba(216, 190, 137, 0.45) 0%, rgba(5, 29, 19, 0) 70%)',
            }}
          />

          {/* Delicate Botanical Frond Watermark */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 560"
            fill="none"
            className="pointer-events-none absolute right-0 bottom-0 hidden h-[92%] w-auto opacity-[0.06] md:block"
          >
            <path
              d="M360 540C325 385 245 260 95 115M255 340C300 282 350 250 400 236M220 286C160 262 114 278 72 316M186 226C232 174 282 142 334 126M145 180C96 150 58 164 24 196"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="95" cy="115" r="52" stroke="currentColor" strokeWidth="1" />
            <circle
              cx="95"
              cy="115"
              r="88"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="4 7"
            />
          </svg>

          <div className="relative mx-auto grid max-w-[var(--site-section-max)] items-center gap-10 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-10 lg:pt-24 lg:pb-28 2xl:gap-16 2xl:px-12">
            <div className="max-w-2xl">
              <div className="ws-hero-enter inline-flex items-center gap-2 rounded-full border border-[var(--site-gold)]/35 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-emerald-100/95">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--site-gold-light)]" aria-hidden="true" />
                <span>{HOSPITAL_SITE.registrationNo}</span>
              </div>

              {/* Dual-script brand harmony: Sinhala in Noto Serif Sinhala, English in Cormorant Garamond */}
              <p className="ws-hero-enter-delay-1 sinhala-display mt-6 text-[1.45rem] font-medium text-[var(--site-gold-light)] sm:text-[1.95rem]">
                {HOSPITAL_SITE.nameSi}
              </p>

              <h1
                className={`ws-hero-enter-delay-1 mt-2 text-white ${
                  si
                    ? 'sinhala-display text-[2rem] font-semibold leading-[1.38] sm:text-[2.75rem] lg:text-[3.1rem]'
                    : 'font-editorial text-[2.6rem] font-semibold leading-[1.06] sm:text-[3.75rem] 2xl:text-[4.25rem]'
                }`}
              >
                {si ? HOSPITAL_SITE.taglineSi : HOSPITAL_SITE.nameEn}
              </h1>

              {/* Delicate Gold-Emerald Botanical Rule */}
              <div className="ws-hero-enter-delay-2 my-6 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-12 bg-[var(--site-gold)]/80" />
                <Leaf className="h-3.5 w-3.5 text-[var(--site-gold-light)]" strokeWidth={1.6} />
                <span className="h-px w-20 bg-white/20" />
              </div>

              {!si && (
                <p className="ws-hero-enter-delay-2 font-editorial text-xl italic text-emerald-100/95 sm:text-2xl">
                  {HOSPITAL_SITE.taglineEn}
                </p>
              )}

              <p
                className={`ws-hero-enter-delay-2 mt-3 max-w-[58ch] text-sm leading-relaxed text-emerald-50/80 sm:text-[15.5px] ${
                  si ? 'sinhala-safe leading-[1.7]' : ''
                }`}
              >
                {si ? HOSPITAL_SITE.heritageSi : HOSPITAL_SITE.heritageEn}
              </p>

              <div className="ws-hero-enter-delay-3 mt-9 flex flex-wrap gap-3">
                <a
                  href={HOSPITAL_SITE.phoneHref}
                  className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] bg-white px-5 py-3 text-sm font-semibold text-[var(--site-hero-bg)] shadow-[0_8px_24px_rgba(4,24,14,0.28)] hover:bg-emerald-50"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className={si ? 'sinhala-safe' : ''}>
                    {si ? 'වෛද්‍ය උපදේශන සඳහා අමතන්න' : 'Call for Consultation'}
                  </span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(4,24,14,0.2)] hover:brightness-95"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="#locations"
                  className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] border border-white/25 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
                >
                  <MapPin className="h-4 w-4 text-[var(--site-gold-light)]" aria-hidden="true" />
                  <span className={si ? 'sinhala-safe' : ''}>
                    {si ? 'ශාඛා සහ වේලාවන්' : 'Branches & Hours'}
                  </span>
                </a>
              </div>
            </div>

            {/* Floating Sacred Emblem Crest */}
            <div className="ws-hero-enter-delay-2 flex flex-col items-center lg:items-end">
              <div className="ws-float-slow rounded-full border border-[var(--site-gold)]/30 bg-white/[0.03] p-3.5">
                <div className="rounded-full border border-emerald-200/20 bg-white/[0.05] p-3">
                  <div className="flex flex-col items-center rounded-full border border-[var(--site-gold)]/45 bg-[var(--site-bg)]/95 p-7 shadow-[0_28px_70px_rgba(4,24,14,0.45)] sm:p-9">
                    <img
                      src={HOSPITAL_SITE.badgeLogo}
                      alt={HOSPITAL_SITE.nameEn}
                      className="h-36 w-36 object-contain sm:h-44 sm:w-44"
                    />
                  </div>
                </div>
              </div>
              <div
                className={`mt-5 text-center text-xs font-medium text-emerald-100/80 lg:text-right ${
                  si ? 'sinhala-safe' : 'tracking-[0.06em] uppercase'
                }`}
              >
                {si ? HOSPITAL_SITE.shortEn : 'Matara · Katuwana'}
              </div>
            </div>
          </div>

          {/* Gentle Botanical Curve Transition */}
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="block h-12 w-full sm:h-16"
            aria-hidden="true"
          >
            <path d="M0,22 Q720,86 1440,20 L1440,80 L0,80 Z" fill="var(--site-gold)" opacity="0.22" />
            <path d="M0,38 Q720,88 1440,32 L1440,80 L0,80 Z" fill="var(--site-bg)" />
          </svg>
        </section>

        {/* Quiet Editorial Trust Strip */}
        <div className="border-b border-[var(--site-rule)] bg-[var(--site-bg)]">
          <div className="mx-auto grid max-w-[var(--site-section-max)] grid-cols-2 divide-x divide-y divide-[var(--site-rule)]/70 px-4 sm:px-6 md:divide-y-0 lg:grid-cols-4 lg:px-10 2xl:px-12">
            {[
              {
                title: si ? 'ලියාපදිංචි රෝහල' : 'Registered Hospital',
                sub: HOSPITAL_SITE.registrationNo,
              },
              {
                title: si ? 'මාතර සහ කටුවන' : 'Matara & Katuwana',
                sub: si ? 'දකුණු පළාතේ ශාඛා දෙකක්' : 'Two Southern Province branches',
              },
              {
                title: si ? 'බාහිර සහ නේවාසික' : 'OPD & Inpatient Care',
                sub: si ? 'පංචකර්ම සහ පත්‍ය ආහාර' : 'Panchakarma & Pathya meals',
              },
              {
                title: si ? 'සිංහල සහ ඉංග්‍රීසි' : 'English & සිංහල',
                sub: si ? 'දුරකථන සහ WhatsApp විමසීම්' : 'Phone & WhatsApp guidance',
              },
            ].map((item) => (
              <div key={item.title} className="px-4 py-6 text-center">
                <div
                  className={`text-[var(--site-hero-bg)] ${
                    si ? 'sinhala-display text-sm font-semibold' : 'font-editorial text-lg font-semibold'
                  }`}
                >
                  {item.title}
                </div>
                <div
                  className={`mt-1 text-[11.5px] text-[var(--site-ink-muted)] ${
                    si ? 'sinhala-safe' : ''
                  }`}
                >
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Specialties - Serene Botanical Card Grid */}
        <section
          id="treatments"
          className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12"
        >
          <Reveal className="max-w-2xl">
            <BotanicalRule />
            <h2 className={`mt-4 text-[var(--site-ink)] ${headingClass}`}>
              {si
                ? 'සාම්ප්‍රදායික ගම්පහ සිද්ධායුර්වේද ප්‍රතිකාර'
                : 'Authentic Gampaha Siddhayurveda Care'}
            </h2>
            <p
              className={`mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--site-ink-muted)] sm:text-[15.5px] ${
                si ? 'sinhala-safe leading-[1.7]' : ''
              }`}
            >
              {si
                ? 'පාරම්පරික වෛද්‍ය දැනුම හා ක්‍රමානුකූල නේවාසික සහ බාහිර රෝගී ප්‍රතිකාර පද්ධතියක් යටතේ සුවසේවාව සපයයි.'
                : 'Individualized herbal regimens, Panchakarma therapies, and orthopedic bone-setting administered under qualified physicians.'}
            </p>
          </Reveal>

          <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {HOSPITAL_SITE.specialties.map((sp, idx) => (
              <Reveal key={sp.en} delayMs={idx * 55}>
                <article className="ws-card-lift group flex h-full flex-col overflow-hidden rounded-[var(--site-card-radius)] border border-[var(--site-rule)] bg-white/90 shadow-[0_4px_18px_-10px_rgba(9,45,29,0.12)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--site-bg-soft)]">
                    <img
                      src={sp.image}
                      alt={si ? sp.si : sp.en}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="font-editorial absolute top-3.5 left-3.5 rounded-full border border-white/30 bg-[#051d13]/65 px-2.5 py-0.5 text-sm font-medium text-[var(--site-gold-light)] tabular-nums backdrop-blur-sm">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3
                      className={`text-[var(--site-ink)] ${
                        si
                          ? 'sinhala-display text-[1.15rem] font-semibold'
                          : 'font-editorial text-[1.5rem] font-semibold leading-snug'
                      }`}
                    >
                      {si ? sp.si : sp.en}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed text-[var(--site-ink-muted)] ${
                        si ? 'sinhala-safe leading-[1.65]' : ''
                      }`}
                    >
                      {si ? sp.descSi : sp.descEn}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Panchakarma Packages, Booking Modal & Printable Brochures */}
        <PanchakarmaSection lang={lang} />

        {/* Consultant Physicians */}
        <section
          id="doctors"
          className="border-y border-[var(--site-rule)] bg-[var(--site-surface)]"
        >
          <div className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12">
            <Reveal className="max-w-2xl">
              <BotanicalRule />
              <h2 className={`mt-4 text-[var(--site-ink)] ${headingClass}`}>
                {si ? 'වෛද්‍ය මණ්ඩලය' : 'Consultant Physicians'}
              </h2>
            </Reveal>

            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
              {HOSPITAL_SITE.doctors.map((doc, idx) => (
                <Reveal key={doc.nameEn} delayMs={idx * 80}>
                  <article className="ws-card-lift group flex h-full flex-col overflow-hidden rounded-[var(--site-card-radius)] border border-[var(--site-rule)] bg-[var(--site-bg)] sm:flex-row sm:items-stretch">
                    <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-[var(--site-bg-soft)] sm:aspect-auto sm:w-44 lg:w-48">
                      <img
                        src={doc.photo}
                        alt={si ? doc.nameSi : doc.nameEn}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-center p-6 sm:p-7">
                      <div
                        className={`inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--site-accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--site-accent)] ${
                          si ? 'sinhala-safe' : ''
                        }`}
                      >
                        <Stethoscope className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{si ? doc.roleSi : doc.roleEn}</span>
                      </div>
                      <h3
                        className={`mt-3 text-[var(--site-ink)] ${
                          si
                            ? 'sinhala-display text-[1.28rem] font-semibold'
                            : 'font-editorial text-[1.75rem] font-semibold leading-tight'
                        }`}
                      >
                        {si ? doc.nameSi : doc.nameEn}
                      </h3>
                      <p className="mt-1 text-sm italic text-[var(--site-gold)]">
                        {doc.qualification}
                      </p>
                      <p
                        className={`mt-3 text-sm leading-relaxed text-[var(--site-ink-body)] ${
                          si ? 'sinhala-safe leading-[1.68]' : ''
                        }`}
                      >
                        {si ? doc.focusSi : doc.focusEn}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Signature Herbal Formulation Spotlight */}
        <section
          id="herbal"
          className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12"
        >
          <Reveal>
            <div
              className="relative grid overflow-hidden rounded-[1.25rem] text-white shadow-[0_26px_64px_-22px_rgba(9,45,29,0.5)] lg:grid-cols-[0.82fr_1.18fr_0.58fr]"
              style={{
                background:
                  'linear-gradient(145deg, var(--site-hero-bg) 0%, #072317 70%, var(--site-hero-deep) 100%)',
              }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:min-h-[340px]">
                <img
                  src={HOSPITAL_SITE.featuredProduct.image}
                  alt={si ? HOSPITAL_SITE.featuredProduct.nameSi : HOSPITAL_SITE.featuredProduct.nameEn}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#051d13]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#092d1d]/70"
                />
              </div>

              <div className="relative flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <div
                  className={`inline-flex items-center gap-2 rounded-full border border-[var(--site-gold)]/35 bg-white/[0.05] px-3 py-1 text-xs font-medium text-[var(--site-gold-light)] ${
                    si ? 'sinhala-safe' : ''
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{si ? 'සිත්සුව ඖෂධීය නිෂ්පාදන' : 'Signature Herbal Formulation'}</span>
                </div>

                <h2
                  className={`mt-4 text-white ${
                    si
                      ? 'sinhala-display text-[2rem] font-semibold'
                      : 'font-editorial text-[2.5rem] font-semibold leading-[1.08] sm:text-[3.2rem]'
                  }`}
                >
                  {si ? HOSPITAL_SITE.featuredProduct.nameSi : HOSPITAL_SITE.featuredProduct.nameEn}
                </h2>
                <div
                  className={`mt-1.5 text-base text-[var(--site-gold-light)]/90 ${
                    si ? 'font-editorial italic text-lg' : 'sinhala-display'
                  }`}
                >
                  {si ? HOSPITAL_SITE.featuredProduct.nameEn : HOSPITAL_SITE.featuredProduct.nameSi}
                </div>

                <p
                  className={`mt-5 max-w-[56ch] text-sm leading-relaxed text-emerald-50/88 sm:text-[15.5px] ${
                    si ? 'sinhala-safe leading-[1.7]' : ''
                  }`}
                >
                  {si
                    ? HOSPITAL_SITE.featuredProduct.descSi
                    : HOSPITAL_SITE.featuredProduct.descEn}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {herbs.map((herb) => (
                    <span
                      key={herb}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-emerald-100/90"
                    >
                      {herb}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative flex flex-col items-center justify-center border-t border-white/12 bg-[var(--site-hero-deep)]/75 p-8 text-center lg:border-t-0 lg:border-l lg:p-11">
                <div
                  className={`text-xs font-medium text-[var(--site-gold-light)]/85 ${
                    si ? 'sinhala-safe' : 'tracking-[0.08em] uppercase'
                  }`}
                >
                  {si ? 'පැකට්ටුවක මිල' : 'Per pouch'}
                </div>
                <div className="mt-2 font-editorial text-5xl font-semibold text-white">
                  {HOSPITAL_SITE.featuredProduct.priceLkr}
                </div>
                <div className="my-4 h-px w-12 bg-[var(--site-gold)]/55" aria-hidden="true" />
                <div
                  className={`text-xs text-emerald-100/75 ${si ? 'sinhala-safe' : ''}`}
                >
                  {si
                    ? 'මාතර සහ කටුවන ශාඛාවලින් ලබාගත හැක'
                    : 'Available directly at our dispensaries'}
                </div>
                <div className="mt-7 flex w-full max-w-[220px] flex-col gap-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="ws-interactive inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className={si ? 'sinhala-safe' : ''}>
                      {si ? 'WhatsApp විමසන්න' : 'Inquire on WhatsApp'}
                    </span>
                  </a>
                  <a
                    href={HOSPITAL_SITE.phoneHref}
                    className="ws-interactive inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] border border-white/25 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className={si ? 'sinhala-safe' : ''}>
                      {si ? 'දුරකථනයෙන් අමතන්න' : 'Call Dispensary'}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Branches & Hours */}
        <section
          id="locations"
          className="border-t border-[var(--site-rule)] bg-[var(--site-surface)]"
        >
          <div className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12">
            <Reveal className="max-w-2xl">
              <BotanicalRule />
              <h2 className={`mt-4 text-[var(--site-ink)] ${headingClass}`}>
                {si ? 'මාතර ප්‍රධාන රෝහල සහ කටුවන ශාඛාව' : 'Locations & Clinic Hours'}
              </h2>
            </Reveal>

            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:gap-8">
              {HOSPITAL_SITE.branches.map((br, idx) => {
                const isOpen = openMap ? openMap[br.code] : null;
                return (
                  <Reveal key={br.code} delayMs={idx * 80}>
                    <article className="ws-card-lift group flex h-full flex-col justify-between overflow-hidden rounded-[var(--site-card-radius)] border border-[var(--site-rule)] bg-[var(--site-bg)]">
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--site-bg-soft)]">
                        <img
                          src={br.image}
                          alt={si ? br.titleSi : br.titleEn}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        {isOpen !== null && (
                          <span
                            className={`absolute top-3.5 right-3.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-[#051d13]/72 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm ${
                              si ? 'sinhala-safe' : ''
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isOpen
                                  ? 'ws-open-dot bg-[var(--site-accent-leaf)]'
                                  : 'bg-stone-300'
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

                      <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                        <div>
                          <h3
                            className={`text-[var(--site-hero-bg)] ${
                              si
                                ? 'sinhala-display text-[1.2rem] font-semibold'
                                : 'font-editorial text-[1.65rem] font-semibold leading-snug'
                            }`}
                          >
                            {si ? br.titleSi : br.titleEn}
                          </h3>

                          <div className="my-4 h-px bg-[var(--site-rule)]" aria-hidden="true" />

                          <div className="space-y-3 text-sm text-[var(--site-ink-body)]">
                            <div className="flex items-start gap-3">
                              <MapPin
                                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent)]"
                                aria-hidden="true"
                              />
                              <span className={si ? 'sinhala-safe leading-[1.6]' : ''}>
                                {si ? br.addressSi : br.addressEn}
                              </span>
                            </div>
                            <div className="flex items-start gap-3">
                              <Clock
                                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent)]"
                                aria-hidden="true"
                              />
                              <span className={si ? 'sinhala-safe leading-[1.6]' : ''}>
                                {si ? br.hoursSi : br.hoursEn}
                              </span>
                            </div>
                          </div>

                          <p
                            className={`mt-4 text-xs leading-relaxed text-[var(--site-ink-muted)] ${
                              si ? 'sinhala-safe leading-[1.65]' : ''
                            }`}
                          >
                            {si ? br.noteSi : br.noteEn}
                          </p>
                        </div>

                        <div className="mt-auto flex flex-wrap gap-2.5 pt-7">
                          <a
                            href={HOSPITAL_SITE.phoneHref}
                            className="ws-interactive inline-flex items-center gap-1.5 rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--site-accent-hover)]"
                          >
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            {HOSPITAL_SITE.phoneDisplay}
                          </a>
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noreferrer"
                            className="ws-interactive inline-flex items-center gap-1.5 rounded-[var(--site-btn-radius)] border border-[var(--site-accent)] bg-white px-4 py-2 text-xs font-semibold text-[var(--site-accent)] hover:bg-[var(--site-accent-soft)]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            WhatsApp
                          </a>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${br.mapQuery}`}
                            target="_blank"
                            rel="noreferrer"
                            className="ws-interactive inline-flex items-center gap-1.5 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-4 py-2 text-xs font-semibold text-[var(--site-ink)] hover:border-[var(--site-gold)]"
                          >
                            Google Maps <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section
          id="faq"
          className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12"
        >
          <Reveal className="max-w-2xl">
            <BotanicalRule />
            <h2 className={`mt-4 text-[var(--site-ink)] ${headingClass}`}>
              {si ? 'නිතර අසන ප්‍රශ්න' : 'Frequently Asked Questions'}
            </h2>
          </Reveal>

          <Reveal delayMs={70} className="mt-9 max-w-4xl border-t border-[var(--site-rule)]">
            {HOSPITAL_SITE.faqs.map((faq) => (
              <details
                key={faq.qEn}
                className="group border-b border-[var(--site-rule)] py-4 sm:py-5"
              >
                <summary
                  className={`ws-interactive flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left text-[var(--site-ink)] hover:text-[var(--site-accent)] [&::-webkit-details-marker]:hidden ${
                    si
                      ? 'sinhala-display text-base font-semibold sm:text-[1.08rem]'
                      : 'font-editorial text-xl font-semibold sm:text-[1.45rem]'
                  }`}
                >
                  <span>{si ? faq.qSi : faq.qEn}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--site-gold)] transition-transform duration-[var(--dur-base)] ease-[var(--ease-standard)] group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p
                  className={`ws-faq-body mt-3 max-w-[66ch] text-sm leading-relaxed text-[var(--site-ink-body)] sm:text-[15px] ${
                    si ? 'sinhala-safe leading-[1.7]' : ''
                  }`}
                >
                  {si ? faq.aSi : faq.aEn}
                </p>
              </details>
            ))}
          </Reveal>
        </section>
      </main>

      {/* Quiet Sanctuary Footer */}
      <footer className="relative overflow-hidden bg-[var(--site-hero-deep)] py-12 text-emerald-100">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--site-gold)]/45 to-transparent"
        />
        <div className="mx-auto flex max-w-[var(--site-section-max)] flex-wrap items-center justify-between gap-6 px-4 sm:px-6 lg:px-10 2xl:px-12">
          <div className="flex items-center gap-3.5">
            <img
              src={HOSPITAL_SITE.emblemLogo}
              alt={si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}
              className="h-10 w-10 rounded-full bg-white/95 object-contain p-0.5"
            />
            <div>
              <div
                className={`text-white ${
                  si
                    ? 'sinhala-display text-sm font-semibold'
                    : 'font-editorial text-xl font-semibold leading-tight'
                }`}
              >
                {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-emerald-200/75">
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
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="ws-interactive rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-4 py-2 text-xs font-semibold text-white hover:brightness-95"
            >
              WhatsApp
            </a>
            <a
              href={HOSPITAL_SITE.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="ws-interactive rounded-[var(--site-btn-radius)] border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
