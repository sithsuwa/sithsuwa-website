'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  HOSPITAL_SITE,
  getCustomWhatsAppHref,
  getMailtoHref,
  type HerbalProduct,
  type ProductCategory,
} from '@/config/hospital';

const CATEGORIES: Array<{ id: 'all' | ProductCategory; en: string; si: string }> = [
  { id: 'all', en: 'All', si: 'සියල්ල' },
  { id: 'immunity', en: 'Immunity & Tea', si: 'පේයාව සහ තේ' },
  { id: 'oils', en: 'Oils & Balms', si: 'තෛල සහ ආලේප' },
  { id: 'powders', en: 'Powders', si: 'චූර්ණ' },
  { id: 'decoctions', en: 'Decoctions', si: 'කෂාය' },
];

export function ShopClient() {
  const [lang, setLang] = useState<'en' | 'si'>('en');
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [query, setQuery] = useState('');
  const [bag, setBag] = useState<Record<string, number>>({});
  const [bagOpen, setBagOpen] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupBranch, setPickupBranch] = useState('Matara Main Hospital');
  const [deliveryNote, setDeliveryNote] = useState('');
  const closeDrawerRef = useRef<HTMLButtonElement>(null);

  const si = lang === 'si';

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!bagOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeDrawerRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBagOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [bagOpen]);

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOSPITAL_SITE.products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.nameEn.toLowerCase().includes(q) ||
        p.nameSi.toLowerCase().includes(q) ||
        p.shortDescEn.toLowerCase().includes(q) ||
        p.ingredientsEn.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const bagItems = useMemo(() => {
    return Object.entries(bag)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = HOSPITAL_SITE.products.find((p) => p.id === id);
        return product ? { product, qty } : null;
      })
      .filter((x): x is { product: HerbalProduct; qty: number } => Boolean(x));
  }, [bag]);

  const totalCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  const adjustQty = (id: string, delta: number) => {
    setBag((prev) => {
      const nextQty = Math.max(0, (prev[id] || 0) + delta);
      const copy = { ...prev };
      if (nextQty === 0) delete copy[id];
      else copy[id] = nextQty;
      return copy;
    });
  };

  const composeOrderText = () => {
    const lines = [
      'Herbal Dispensary Order Inquiry',
      ...bagItems.map(
        (item) => `- ${item.product.nameEn} (${item.product.sku}) x ${item.qty} [${item.product.priceLabelEn}]`
      ),
      `Preferred Pickup / Branch: ${pickupBranch}`,
      customerName ? `Name: ${customerName}` : '',
      customerPhone ? `Phone: ${customerPhone}` : '',
      deliveryNote ? `Notes: ${deliveryNote}` : '',
      'Please confirm availability, total price, and pickup or courier options.',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const sendWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (bagItems.length === 0) return;
    window.open(getCustomWhatsAppHref(composeOrderText()), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[var(--site-bg)] text-[var(--site-ink)]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--site-rule)] bg-[var(--site-bg)]/92 backdrop-blur-lg">
        <div className="mx-auto flex max-w-[var(--site-section-max)] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10 2xl:px-12">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="ws-interactive inline-flex items-center gap-1.5 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className={si ? 'sinhala-safe' : ''}>{si ? 'මුල් පිටුව' : 'Home'}</span>
            </Link>
            <Link href="/" className="hidden min-w-0 items-center gap-2.5 sm:flex">
              <img
                src={HOSPITAL_SITE.emblemLogo}
                alt={HOSPITAL_SITE.nameEn}
                className="h-9 w-9 shrink-0 object-contain"
              />
              <span
                className={`truncate text-[var(--site-hero-bg)] ${
                  si
                    ? 'sinhala-display text-sm font-semibold'
                    : 'font-editorial text-lg font-semibold leading-tight'
                }`}
              >
                {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.shortEn}
              </span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(si ? 'en' : 'si')}
              className="ws-interactive rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
            >
              {si ? 'English' : 'සිංහල'}
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--site-accent-hover)]"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className={si ? 'sinhala-safe' : ''}>
                {si ? 'ඇණවුම් ලැයිස්තුව' : 'Order list'} ({totalCount})
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[var(--site-section-max)] px-4 py-12 sm:px-6 lg:px-10 2xl:px-12">
        {/* Hero Intro */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-[var(--site-gold)]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--site-gold)]" />
            <span className="h-px w-16 bg-[var(--site-rule)]" />
          </div>
          <h1
            className={`mt-4 text-[var(--site-ink)] ${
              si
                ? 'sinhala-display text-[2rem] font-semibold sm:text-[2.6rem]'
                : 'font-editorial text-[2.6rem] font-semibold leading-[1.08] sm:text-[3.4rem]'
            }`}
          >
            {si ? 'සිත්සුව ඖෂධශාලාව' : 'Herbal Dispensary Shop'}
          </h1>
          <p
            className={`mt-3 text-sm leading-relaxed text-[var(--site-ink-muted)] sm:text-[15.5px] ${
              si ? 'sinhala-safe leading-[1.7]' : ''
            }`}
          >
            {si
              ? 'ඔබට අවශ්‍ය ඖෂධ ලැයිස්තුවට එක් කර WhatsApp මඟින් හෝ විද්‍යුත් තැපෑලෙන් ඇණවුම් විමසීම් යවන්න. මාතර හෝ කටුවන ශාඛාවෙන් ලබාගත හැක.'
              : 'Build an inquiry list and send directly on WhatsApp or email. Our dispensary confirms exact pricing, availability, and pickup or courier delivery without complicated online payment steps.'}
          </p>
        </div>

        {/* Search + Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--site-rule)] pb-5">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`ws-interactive rounded-full px-4 py-1.5 text-xs font-semibold ${
                  category === c.id
                    ? 'bg-[var(--site-hero-bg)] text-white'
                    : 'border border-[var(--site-rule)] bg-white text-[var(--site-ink-body)] hover:border-[var(--site-gold)]'
                }`}
              >
                <span className={si ? 'sinhala-safe' : ''}>{si ? c.si : c.en}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--site-ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={si ? 'ඖෂධ සොයන්න...' : 'Search herbs or formulations...'}
              aria-label="Search herbal products"
              className="w-full rounded-full border border-[var(--site-rule)] bg-white py-2 pr-4 pl-9 text-xs outline-none focus:border-[var(--site-accent)]"
            />
          </div>
        </div>

        {/* Product Grid */}
        {visibleProducts.length === 0 ? (
          <div className="py-16 text-center text-sm text-[var(--site-ink-muted)]">
            {si ? 'ගැළපෙන ඖෂධ හමු නොවීය.' : 'No products match that filter.'}
          </div>
        ) : (
          <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((p) => {
              const qty = bag[p.id] || 0;
              return (
                <article
                  key={p.id}
                  className="ws-card-lift group flex h-full flex-col overflow-hidden rounded-[var(--site-card-radius)] border border-[var(--site-rule)] bg-white"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--site-bg-soft)]">
                    <img
                      src={p.image}
                      alt={si ? p.nameSi : p.nameEn}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-[#051d13]/70 px-2.5 py-0.5 text-[11px] font-medium text-[var(--site-gold-light)] backdrop-blur-sm">
                      {p.sku}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2
                        className={`text-[var(--site-ink)] ${
                          si
                            ? 'sinhala-display text-[1.12rem] font-semibold'
                            : 'font-editorial text-[1.45rem] font-semibold leading-snug'
                        }`}
                      >
                        {si ? p.nameSi : p.nameEn}
                      </h2>
                      <div
                        className={`mt-0.5 text-xs text-[var(--site-ink-muted)] ${
                          si ? '' : 'sinhala-safe'
                        }`}
                      >
                        {si ? p.nameEn : p.nameSi}
                      </div>
                      <p
                        className={`mt-2.5 text-xs leading-relaxed text-[var(--site-ink-body)] ${
                          si ? 'sinhala-safe leading-[1.6]' : ''
                        }`}
                      >
                        {si ? p.shortDescSi : p.shortDescEn}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.ingredientsEn.slice(0, 3).map((herb) => (
                          <span
                            key={herb}
                            className="rounded-full bg-[var(--site-bg-soft)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--site-accent)]"
                          >
                            {herb}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5 border-t border-[var(--site-rule)]/70 pt-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] text-[var(--site-ink-muted)]">
                          {si ? p.unitSi : p.unitEn}
                        </span>
                        <span className="font-editorial text-xl font-semibold text-[var(--site-hero-bg)]">
                          {si ? p.priceLabelSi : p.priceLabelEn}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => adjustQty(p.id, 1)}
                            className="ws-interactive inline-flex flex-1 items-center justify-center gap-1.5 rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-3 py-2 text-xs font-semibold text-white hover:bg-[var(--site-accent-hover)]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className={si ? 'sinhala-safe' : ''}>
                              {si ? 'ලැයිස්තුවට එක් කරන්න' : 'Add to list'}
                            </span>
                          </button>
                        ) : (
                          <div className="flex flex-1 items-center justify-between rounded-[var(--site-btn-radius)] border border-[var(--site-accent)] bg-[var(--site-accent-soft)] px-1.5 py-1">
                            <button
                              type="button"
                              aria-label={`Remove one ${p.nameEn}`}
                              onClick={() => adjustQty(p.id, -1)}
                              className="rounded-md p-1 text-[var(--site-accent)] hover:bg-white/60"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="text-xs font-bold text-[var(--site-hero-bg)] tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Add one more ${p.nameEn}`}
                              onClick={() => adjustQty(p.id, 1)}
                              className="rounded-md p-1 text-[var(--site-accent)] hover:bg-white/60"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}

                        <a
                          href={getCustomWhatsAppHref(
                            `Hello Sithsuwa Hospital, I would like to inquire about "${p.nameEn}" (${p.sku}).`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Inquire about ${p.nameEn} on WhatsApp`}
                          className="ws-interactive inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white text-[var(--site-accent-leaf)] hover:border-[var(--site-accent-leaf)]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Consultation Note */}
        <div className="mt-12 rounded-[var(--site-card-radius)] border border-[var(--site-rule)] bg-[var(--site-bg-soft)] p-6 text-xs leading-relaxed text-[var(--site-ink-body)]">
          <strong className="text-[var(--site-hero-bg)]">
            {si ? 'වෛද්‍ය උපදෙස් සටහන:' : 'Dispensing Note:'}
          </strong>{' '}
          {si
            ? 'සමහර කෂාය සහ ඖෂධ වර්ග වෛද්‍ය පරීක්ෂාවකින් පසු පමණක් නිකුත් කෙරේ. ඇණවුම් ගෙවීම් අන්තර්ජාලය හරහා සිදු නොකර, ශාඛාවෙන් ලබා ගැනීමේදී හෝ කාර්ය මණ්ඩලය තහවුරු කළ පසු ගෙවිය හැක.'
            : 'Some decoctions and classical medicines require a brief physician consultation before dispensing. Payment is handled directly upon branch pickup or after our team confirms courier arrangements.'}
        </div>
      </main>

      {/* Order Inquiry Drawer */}
      {bagOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="shop-bag-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#051d13]/55 backdrop-blur-sm"
          onClick={() => setBagOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-[var(--site-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--site-rule)] bg-[var(--site-hero-bg)] px-6 py-4 text-white">
              <h2 id="shop-bag-title" className="font-editorial text-2xl font-semibold">
                {si ? 'ඇණවුම් ලැයිස්තුව' : 'Order Inquiry List'}
              </h2>
              <button
                ref={closeDrawerRef}
                type="button"
                aria-label="Close order list"
                onClick={() => setBagOpen(false)}
                className="rounded-lg p-1.5 text-emerald-100 hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {bagItems.length === 0 ? (
                <div className="py-16 text-center text-xs text-[var(--site-ink-muted)]">
                  {si
                    ? 'තවම කිසිදු ඖෂධයක් එක් කර නැත.'
                    : 'Your inquiry list is empty. Add products to request availability and pricing.'}
                </div>
              ) : (
                bagItems.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 rounded-xl border border-[var(--site-rule)] bg-[var(--site-bg)] p-3"
                  >
                    <img
                      src={product.image}
                      alt={product.nameEn}
                      className="h-14 w-12 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold text-[var(--site-ink)]">
                        {si ? product.nameSi : product.nameEn}
                      </div>
                      <div className="text-[11px] text-[var(--site-ink-muted)]">
                        {product.sku} · {si ? product.priceLabelSi : product.priceLabelEn}
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustQty(product.id, -1)}
                          className="rounded border border-[var(--site-rule)] bg-white p-0.5"
                          aria-label={`Decrease quantity of ${product.nameEn}`}
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="text-xs font-semibold tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => adjustQty(product.id, 1)}
                          className="rounded border border-[var(--site-rule)] bg-white p-0.5"
                          aria-label={`Increase quantity of ${product.nameEn}`}
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => adjustQty(product.id, -qty)}
                      className="rounded p-1.5 text-[var(--site-ink-muted)] hover:bg-red-50 hover:text-red-700"
                      aria-label={`Remove ${product.nameEn}`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {bagItems.length > 0 && (
              <form
                onSubmit={sendWhatsAppOrder}
                className="space-y-3 border-t border-[var(--site-rule)] bg-[var(--site-bg)] p-5"
              >
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={si ? 'ඔබේ නම' : 'Your name'}
                    className="rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-xs"
                  />
                  <input
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={si ? 'දුරකථන අංකය' : 'Phone / WhatsApp'}
                    className="rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <select
                  aria-label="Preferred branch"
                  value={pickupBranch}
                  onChange={(e) => setPickupBranch(e.target.value)}
                  className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-xs"
                >
                  <option>Matara Main Hospital</option>
                  <option>Katuwana Dispensary</option>
                  <option>Inquire about courier delivery</option>
                </select>
                <input
                  value={deliveryNote}
                  onChange={(e) => setDeliveryNote(e.target.value)}
                  placeholder={si ? 'අමතර සටහන් (විකල්ප)' : 'Notes (optional)'}
                  className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-xs"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="ws-interactive inline-flex flex-1 items-center justify-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-95"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send via WhatsApp
                  </button>
                  <a
                    href={getMailtoHref('Herbal Dispensary Order Inquiry', composeOrderText())}
                    className="ws-interactive inline-flex items-center justify-center gap-1.5 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-3.5 py-2.5 text-xs font-semibold text-[var(--site-hero-bg)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 bg-[var(--site-hero-deep)] py-8 text-emerald-100">
        <div className="mx-auto flex max-w-[var(--site-section-max)] flex-wrap items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:px-10 2xl:px-12">
          <div>{si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}</div>
          <a href={HOSPITAL_SITE.phoneHref} className="inline-flex items-center gap-1.5 hover:underline">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {HOSPITAL_SITE.phoneDisplay}
          </a>
        </div>
      </footer>
    </div>
  );
}
