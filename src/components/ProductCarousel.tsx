'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { HOSPITAL_SITE, getCustomWhatsAppHref } from '@/config/hospital';

export function ProductCarousel({ lang }: { lang: 'en' | 'si' }) {
  const si = lang === 'si';
  const items = HOSPITAL_SITE.products;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, items.length]);

  const active = items[index];
  const goPrev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);
  const goNext = () => setIndex((prev) => (prev + 1) % items.length);

  const inquiryHref = getCustomWhatsAppHref(
    si
      ? `ආයුබෝවන් සිත්සුව රෝහල, "${active.nameSi}" (${active.sku}) ඖෂධය පිළිබඳ විමසීමට / ඇණවුම් කිරීමට අවශ්‍යයි.`
      : `Hello Sithsuwa Hospital, I would like to inquire about or order "${active.nameEn}" (${active.sku}).`
  );

  return (
    <section
      id="herbal"
      aria-roledescription="carousel"
      aria-label={si ? 'සිත්සුව ඖෂධීය නිෂ්පාදන' : 'Herbal Formulations Showcase'}
      className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-[var(--site-gold)]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--site-gold)]" />
            <span className="h-px w-16 bg-[var(--site-rule)]" />
          </div>
          <h2
            className={`mt-4 text-[var(--site-ink)] ${
              si
                ? 'sinhala-display text-[1.85rem] font-semibold sm:text-[2.35rem]'
                : 'font-editorial text-[2.25rem] font-semibold leading-[1.1] sm:text-[3rem]'
            }`}
          >
            {si ? 'සිත්සුව ඖෂධීය නිෂ්පාදන' : 'Herbal Dispensary & Products'}
          </h2>
        </div>

        <Link
          href="/shop"
          className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] border border-[var(--site-accent)] bg-white px-4 py-2 text-xs font-semibold text-[var(--site-accent)] hover:bg-[var(--site-accent-soft)]"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span className={si ? 'sinhala-safe' : ''}>
            {si ? `සියලුම ඖෂධ (${items.length})` : `Browse All Products (${items.length})`}
          </span>
        </Link>
      </div>

      {/* Main Spotlight Carousel Card */}
      <div
        className="relative grid overflow-hidden rounded-[1.25rem] text-white shadow-[0_26px_64px_-22px_rgba(9,45,29,0.5)] lg:grid-cols-[0.86fr_1.14fr_0.58fr]"
        style={{
          background:
            'linear-gradient(145deg, var(--site-hero-bg) 0%, #072317 70%, var(--site-hero-deep) 100%)',
        }}
      >
        {/* Product Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:min-h-[380px]">
          <img
            key={active.id}
            src={active.image}
            alt={si ? active.nameSi : active.nameEn}
            className="h-full w-full object-cover transition-opacity duration-500"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#051d13]/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#092d1d]/75"
          />
          <span className="absolute top-4 left-4 rounded-full border border-white/25 bg-[#051d13]/70 px-3 py-1 text-[11px] font-medium text-[var(--site-gold-light)] backdrop-blur-sm">
            {index + 1} / {items.length} · {active.sku}
          </span>
        </div>

        {/* Product Details */}
        <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12">
          <div
            className={`inline-flex w-fit items-center gap-2 rounded-full border border-[var(--site-gold)]/35 bg-white/[0.05] px-3 py-1 text-xs font-medium text-[var(--site-gold-light)] ${
              si ? 'sinhala-safe' : ''
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {active.featured
                ? si
                  ? 'විශේෂ නිෂ්පාදනය'
                  : 'Signature Formulation'
                : si
                  ? 'ඖෂධශාලා නිෂ්පාදනය'
                  : 'Dispensary Formulation'}
            </span>
          </div>

          <h3
            className={`mt-4 text-white ${
              si
                ? 'sinhala-display text-[1.85rem] font-semibold sm:text-[2.2rem]'
                : 'font-editorial text-[2.3rem] font-semibold leading-[1.08] sm:text-[2.9rem]'
            }`}
          >
            {si ? active.nameSi : active.nameEn}
          </h3>
          <div
            className={`mt-1.5 text-base text-[var(--site-gold-light)]/90 ${
              si ? 'font-editorial italic text-lg' : 'sinhala-display'
            }`}
          >
            {si ? active.nameEn : active.nameSi}
          </div>

          <p
            className={`mt-4 max-w-[54ch] text-sm leading-relaxed text-emerald-50/88 sm:text-[15px] ${
              si ? 'sinhala-safe leading-[1.7]' : ''
            }`}
          >
            {si ? active.shortDescSi : active.shortDescEn}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {active.ingredientsEn.map((herb) => (
              <span
                key={herb}
                className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-emerald-100/90"
              >
                {herb}
              </span>
            ))}
          </div>
        </div>

        {/* Price & Actions */}
        <div className="relative flex flex-col items-center justify-center border-t border-white/12 bg-[var(--site-hero-deep)]/75 p-7 text-center lg:border-t-0 lg:border-l lg:p-10">
          <div
            className={`text-xs font-medium text-[var(--site-gold-light)]/85 ${
              si ? 'sinhala-safe' : 'tracking-[0.06em] uppercase'
            }`}
          >
            {si ? active.unitSi : active.unitEn}
          </div>
          <div className="mt-2 font-editorial text-4xl font-semibold text-white">
            {si ? active.priceLabelSi : active.priceLabelEn}
          </div>
          <div className="my-4 h-px w-12 bg-[var(--site-gold)]/55" aria-hidden="true" />
          <p className={`text-xs text-emerald-100/75 ${si ? 'sinhala-safe' : ''}`}>
            {si ? 'මාතර සහ කටුවන ශාඛාවලින් ලබාගත හැක' : 'Pickup or inquiry via WhatsApp'}
          </p>

          <div className="mt-6 flex w-full max-w-[220px] flex-col gap-2.5">
            <a
              href={inquiryHref}
              target="_blank"
              rel="noreferrer"
              className="ws-interactive inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-95"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className={si ? 'sinhala-safe' : ''}>
                {si ? 'WhatsApp ඇණවුම් කරන්න' : 'Inquire / Order'}
              </span>
            </a>
            <Link
              href="/shop"
              className="ws-interactive inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] border border-white/25 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className={si ? 'sinhala-safe' : ''}>
                {si ? 'වෙළඳසැල බලන්න' : 'Open Shop Page'}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Controls: Prev / Dots / Play-Pause / Next */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous product"
            className="ws-interactive inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--site-rule)] bg-white text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next product"
            className="ws-interactive inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--site-rule)] bg-white text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
            className="ws-interactive inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--site-rule)] bg-white px-3.5 text-xs font-semibold text-[var(--site-ink-body)] hover:border-[var(--site-gold)]"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2" role="tablist" aria-label="Select product slide">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${item.nameEn}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index
                  ? 'w-8 bg-[var(--site-accent)]'
                  : 'w-2.5 bg-[var(--site-rule)] hover:bg-[var(--site-gold)]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Quick Clickable Thumbnail Strip */}
      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            className={`ws-interactive group overflow-hidden rounded-xl border text-left transition ${
              i === index
                ? 'border-[var(--site-gold)] bg-white shadow-sm ring-1 ring-[var(--site-gold)]/40'
                : 'border-[var(--site-rule)] bg-white/75 opacity-80 hover:opacity-100'
            }`}
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--site-bg-soft)]">
              <img
                src={item.image}
                alt={si ? item.nameSi : item.nameEn}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="truncate px-2 py-1.5 text-[11px] font-semibold text-[var(--site-ink)]">
              {si ? item.nameSi : item.nameEn}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
