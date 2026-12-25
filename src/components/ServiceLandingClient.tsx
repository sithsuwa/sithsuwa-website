'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  HOSPITAL_SITE,
  getCustomWhatsAppHref,
  type ServiceLandingPage,
} from '@/config/hospital';
import { PanchakarmaSection } from './PanchakarmaSection';

export function ServiceLandingClient({ page }: { page: ServiceLandingPage }) {
  const [lang, setLang] = useState<'en' | 'si'>('en');
  const si = lang === 'si';

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const waHref = getCustomWhatsAppHref(si ? page.whatsappPrefillSi : page.whatsappPrefillEn);
  const branch =
    page.branchIndex !== undefined ? HOSPITAL_SITE.branches[page.branchIndex] : HOSPITAL_SITE.branches[0];

  const otherGuides = Object.values(HOSPITAL_SITE.landingPages).filter((p) => p.slug !== page.slug);

  return (
    <div className="min-h-screen bg-[var(--site-bg)] text-[var(--site-ink)]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[var(--site-rule)] bg-[var(--site-bg)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[var(--site-section-max)] items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-10 2xl:px-12">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="ws-interactive inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--site-rule)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--site-ink)] hover:border-[var(--site-accent)] hover:text-[var(--site-accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{si ? 'මුල් පිටුව' : 'Home'}</span>
            </Link>
            <span className="hidden truncate text-xs text-[var(--site-ink-muted)] sm:inline">
              {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/shop"
              className="ws-interactive hidden min-h-[40px] items-center rounded-full border border-[var(--site-rule)] px-3.5 py-1.5 text-xs font-semibold text-[var(--site-ink)] hover:border-[var(--site-accent)] sm:inline-flex"
            >
              {si ? 'ඖෂධ සාප්පුව' : 'Herbal Shop'}
            </Link>
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'si' : 'en'))}
              className="ws-interactive min-h-[40px] rounded-full border border-[var(--site-rule)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--site-ink)] hover:border-[var(--site-accent)]"
            >
              {si ? 'English' : 'සිංහල'}
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="ws-interactive inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--site-accent)] px-4 py-1.5 text-xs font-semibold text-white hover:brightness-95"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Editorial Hero */}
        <section className="relative overflow-hidden bg-[var(--site-hero-bg)] text-white">
          <div className="mx-auto grid max-w-[var(--site-section-max)] items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:px-10 lg:py-20 2xl:px-12">
            <div>
              <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-emerald-200/80">
                <Link href="/" className="hover:text-white hover:underline">
                  {si ? 'මුල් පිටුව' : 'Home'}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--site-gold-light)]">{si ? page.eyebrowSi : page.eyebrowEn}</span>
              </nav>

              <h1
                className={
                  si
                    ? 'sinhala-display text-3xl font-bold leading-tight text-white sm:text-4xl'
                    : 'font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl'
                }
              >
                {si ? page.titleSi : page.titleEn}
              </h1>

              <p
                className={`mt-5 max-w-[58ch] text-sm leading-relaxed text-emerald-100/90 sm:text-base ${
                  si ? 'sinhala-safe leading-[1.75]' : ''
                }`}
              >
                {si ? page.leadSi : page.leadEn}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="ws-interactive inline-flex min-h-[46px] items-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-gold)] px-6 py-3 text-sm font-semibold text-[#0b2318] hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{si ? 'WhatsApp මඟින් විමසන්න' : 'Inquire on WhatsApp'}</span>
                </a>
                <a
                  href={HOSPITAL_SITE.phoneHref}
                  className="ws-interactive inline-flex min-h-[46px] items-center gap-2 rounded-[var(--site-btn-radius)] border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/15"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{HOSPITAL_SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#051d13] shadow-2xl">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={page.heroImage}
                  alt={page.heroAltEn}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs text-emerald-100/85">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[var(--site-gold-light)]" aria-hidden="true" />
                  {si ? branch.titleSi : branch.titleEn}
                </span>
                <span className="font-medium text-[var(--site-gold-light)]">{HOSPITAL_SITE.registrationNo}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Key Highlights */}
        <section className="mx-auto max-w-[var(--site-section-max)] px-4 py-14 sm:px-6 lg:px-10 lg:py-18 2xl:px-12">
          <div className="grid gap-6 md:grid-cols-3">
            {page.highlights.map((item, idx) => (
              <article
                key={item.titleEn}
                className="flex h-full flex-col rounded-[var(--site-card-radius)] border border-[var(--site-rule)] bg-white/90 p-6 shadow-[0_4px_18px_-10px_rgba(9,45,29,0.12)]"
              >
                <span className="font-editorial text-sm font-semibold text-[var(--site-gold)]">
                  0{idx + 1}
                </span>
                <h2
                  className={`mt-2 text-[var(--site-ink)] ${
                    si
                      ? 'sinhala-display text-lg font-semibold'
                      : 'font-editorial text-2xl font-semibold leading-snug'
                  }`}
                >
                  {si ? item.titleSi : item.titleEn}
                </h2>
                <p
                  className={`mt-2.5 text-sm leading-relaxed text-[var(--site-ink-muted)] ${
                    si ? 'sinhala-safe leading-[1.7]' : ''
                  }`}
                >
                  {si ? item.descSi : item.descEn}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Optional Interactive Panchakarma Packages & Brochure */}
        {page.showPackages && <PanchakarmaSection lang={lang} />}

        {/* Detailed Care Steps */}
        <section className="border-y border-[var(--site-rule)] bg-[var(--site-surface)]">
          <div className="mx-auto max-w-[var(--site-section-max)] px-4 py-14 sm:px-6 lg:px-10 lg:py-18 2xl:px-12">
            <h2
              className={
                si
                  ? 'sinhala-display text-2xl font-bold text-[var(--site-ink)] sm:text-3xl'
                  : 'font-editorial text-3xl font-semibold text-[var(--site-ink)] sm:text-4xl'
              }
            >
              {si ? page.processTitleSi : page.processTitleEn}
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {page.steps.map((step) => (
                <div
                  key={step.titleEn}
                  className="rounded-[var(--site-card-radius)] border border-[var(--site-rule)] bg-[var(--site-bg)] p-6"
                >
                  <h3
                    className={
                      si
                        ? 'sinhala-display text-base font-semibold text-[var(--site-ink)]'
                        : 'font-editorial text-2xl font-semibold text-[var(--site-ink)]'
                    }
                  >
                    {si ? step.titleSi : step.titleEn}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed text-[var(--site-ink-muted)] ${
                      si ? 'sinhala-safe leading-[1.7]' : ''
                    }`}
                  >
                    {si ? step.descSi : step.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Branch Location & Hours Card */}
        <section className="mx-auto max-w-[var(--site-section-max)] px-4 py-14 sm:px-6 lg:px-10 2xl:px-12">
          <div className="grid items-center gap-6 overflow-hidden rounded-[var(--site-card-radius)] border border-[var(--site-rule)] bg-white p-6 shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:p-8">
            <div className="overflow-hidden rounded-xl border border-[var(--site-rule)]">
              <img
                src={page.locationImage || branch.image}
                alt={si ? branch.titleSi : branch.titleEn}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--site-gold)]">
                {si ? 'පිහිටීම සහ විවෘත වේලාවන්' : 'Location & Clinic Hours'}
              </div>
              <h2
                className={`mt-2 text-[var(--site-ink)] ${
                  si
                    ? 'sinhala-display text-xl font-bold'
                    : 'font-editorial text-3xl font-semibold'
                }`}
              >
                {si ? branch.titleSi : branch.titleEn}
              </h2>
              <div className="mt-4 space-y-2.5 text-sm text-[var(--site-ink-body)]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent)]" aria-hidden="true" />
                  <span className={si ? 'sinhala-safe' : ''}>{si ? branch.addressSi : branch.addressEn}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent)]" aria-hidden="true" />
                  <span className={si ? 'sinhala-safe' : ''}>{si ? branch.hoursSi : branch.hoursEn}</span>
                </p>
                <p className={`text-xs text-[var(--site-ink-muted)] ${si ? 'sinhala-safe' : ''}`}>
                  {si ? branch.noteSi : branch.noteEn}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${branch.mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="ws-interactive inline-flex min-h-[44px] items-center gap-2 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] px-4 py-2 text-xs font-semibold text-[var(--site-ink)] hover:border-[var(--site-accent)]"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{si ? 'Google සිතියමෙන් මඟ පෙන්වීම' : 'Google Maps Directions'}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="ws-interactive inline-flex min-h-[44px] items-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-5 py-2 text-xs font-semibold text-white hover:brightness-95"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{si ? 'වෛද්‍ය උපදෙස් විමසන්න' : 'Message Reception on WhatsApp'}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Focused FAQs */}
        <section className="mx-auto max-w-[var(--site-section-max)] px-4 pb-16 sm:px-6 lg:px-10 2xl:px-12">
          <h2
            className={
              si
                ? 'sinhala-display text-2xl font-bold text-[var(--site-ink)]'
                : 'font-editorial text-3xl font-semibold text-[var(--site-ink)]'
            }
          >
            {si ? 'නිතර අසන ප්‍රශ්න' : 'Frequently Asked Questions'}
          </h2>
          <div className="mt-6 max-w-4xl border-t border-[var(--site-rule)]">
            {page.faqs.map((faq) => (
              <details key={faq.qEn} className="group border-b border-[var(--site-rule)] py-4">
                <summary
                  className={`flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left text-[var(--site-ink)] hover:text-[var(--site-accent)] [&::-webkit-details-marker]:hidden ${
                    si
                      ? 'sinhala-display text-base font-semibold'
                      : 'font-editorial text-xl font-semibold'
                  }`}
                >
                  <span>{si ? faq.qSi : faq.qEn}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--site-gold)] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p
                  className={`mt-3 max-w-[66ch] text-sm leading-relaxed text-[var(--site-ink-body)] ${
                    si ? 'sinhala-safe leading-[1.7]' : ''
                  }`}
                >
                  {si ? faq.aSi : faq.aEn}
                </p>
              </details>
            ))}
          </div>

          {/* Related Guides */}
          <div className="mt-14 border-t border-[var(--site-rule)] pt-10">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--site-ink-muted)]">
              {si ? 'තවත් ප්‍රතිකාර සහ සේවාවන්' : 'Explore More at Sithsuwa'}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {otherGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/${g.slug}`}
                  className="ws-card-lift flex items-center justify-between gap-3 rounded-xl border border-[var(--site-rule)] bg-white px-4 py-4 text-sm font-semibold text-[var(--site-ink)] hover:border-[var(--site-accent)]"
                >
                  <span className={si ? 'sinhala-safe' : ''}>{si ? g.titleSi : g.titleEn}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--site-gold)]" aria-hidden="true" />
                </Link>
              ))}
              <Link
                href="/shop"
                className="ws-card-lift flex items-center justify-between gap-3 rounded-xl border border-[var(--site-rule)] bg-white px-4 py-4 text-sm font-semibold text-[var(--site-ink)] hover:border-[var(--site-accent)]"
              >
                <span className={si ? 'sinhala-safe' : ''}>
                  {si ? 'සිත්සුව ඖෂධ සහ ප්‍රතිශක්ති පේයාව' : 'Herbal Dispensary & Shop'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--site-gold)]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--site-hero-deep)] py-10 text-emerald-100">
        <div className="mx-auto flex max-w-[var(--site-section-max)] flex-wrap items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-10 2xl:px-12">
          <div>
            <div className="font-semibold text-white">{si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}</div>
            <div className="mt-1 text-emerald-200/75">
              {HOSPITAL_SITE.registrationNo} | {HOSPITAL_SITE.email} | {HOSPITAL_SITE.phoneDisplay}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-emerald-100/85">
            <Link href="/" className="hover:text-white hover:underline">
              {si ? 'මුල් පිටුව' : 'Home'}
            </Link>
            <Link href="/panchakarma-matara" className="hover:text-white hover:underline">
              {si ? 'පංචකර්ම' : 'Panchakarma Matara'}
            </Link>
            <Link href="/orthopedic-ayurveda" className="hover:text-white hover:underline">
              {si ? 'කැඩුම් බිඳුම්' : 'Orthopedic Care'}
            </Link>
            <Link href="/katuwana-dispensary" className="hover:text-white hover:underline">
              {si ? 'කටුවන ශාඛාව' : 'Katuwana Branch'}
            </Link>
            <Link href="/shop" className="hover:text-white hover:underline">
              {si ? 'ඖෂධ සාප්පුව' : 'Herbal Shop'}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
