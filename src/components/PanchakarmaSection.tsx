'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Calendar,
  Check,
  Download,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  HOSPITAL_SITE,
  getCustomWhatsAppHref,
  getMailtoHref,
  type PanchakarmaPackage,
} from '@/config/hospital';

function buildBrochureHtml(pkg: PanchakarmaPackage, si: boolean): string {
  const title = si ? pkg.titleSi : pkg.titleEn;
  const subtitle = si ? pkg.subtitleSi : pkg.subtitleEn;
  const duration = si ? pkg.durationSi : pkg.durationEn;
  const format = si ? pkg.formatSi : pkg.formatEn;
  const idealFor = si ? pkg.idealForSi : pkg.idealForEn;
  const includes = si ? pkg.includesSi : pkg.includesEn;
  const schedule = si ? pkg.scheduleSummarySi : pkg.scheduleSummaryEn;
  const priceNote = si ? pkg.priceNoteSi : pkg.priceNoteEn;

  const esc = (s: string) =>
    s
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  return `<!doctype html>
<html lang="${si ? 'si' : 'en'}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)} - ${esc(HOSPITAL_SITE.nameEn)}</title>
<style>
  body { font-family: Georgia, serif; margin: 0; padding: 32px; background: #f6f4ed; color: #102118; }
  .sheet { max-width: 760px; margin: 0 auto; background: #fff; border: 1px solid #d5ddd6; border-radius: 12px; overflow: hidden; }
  .top { background: #092d1d; color: #fff; padding: 32px 36px; border-bottom: 3px solid #b89352; }
  .top small { color: #d8be89; letter-spacing: 0.08em; text-transform: uppercase; font-family: system-ui, sans-serif; font-size: 11px; }
  .top h1 { margin: 10px 0 6px; font-size: 32px; line-height: 1.2; }
  .top p { margin: 0; color: #dceee2; font-family: system-ui, sans-serif; font-size: 14px; }
  .body { padding: 32px 36px; font-family: system-ui, sans-serif; font-size: 14px; line-height: 1.6; }
  .meta { display: flex; flex-wrap: wrap; gap: 16px; padding: 14px 18px; background: #ebf0e9; border-radius: 8px; margin-bottom: 24px; font-size: 13px; }
  h2 { font-family: Georgia, serif; color: #092d1d; font-size: 20px; margin: 22px 0 10px; }
  ul { padding-left: 20px; margin: 0; }
  li { margin-bottom: 6px; }
  .foot { margin-top: 28px; padding-top: 18px; border-top: 1px solid #d5ddd6; font-size: 12px; color: #4d6055; }
  @media print { body { background: #fff; padding: 0; } .sheet { border: none; border-radius: 0; } }
</style>
</head>
<body>
  <div class="sheet">
    <div class="top">
      <small>${esc(HOSPITAL_SITE.registrationNo)} | ${esc(pkg.code)}</small>
      <h1>${esc(title)}</h1>
      <p>${esc(subtitle)}</p>
    </div>
    <div class="body">
      <div class="meta">
        <div><strong>${si ? 'කාලය' : 'Duration'}:</strong> ${esc(duration)}</div>
        <div><strong>${si ? 'ක්‍රමය' : 'Setting'}:</strong> ${esc(format)}</div>
        <div><strong>${si ? 'ගාස්තු' : 'Investment'}:</strong> ${esc(priceNote)}</div>
      </div>
      <h2>${si ? 'සුදුසු වන්නේ කා සඳහාද' : 'Recommended For'}</h2>
      <p>${esc(idealFor)}</p>
      <h2>${si ? 'පැකේජයට ඇතුළත් සේවා' : 'Included Therapies & Care'}</h2>
      <ul>${includes.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      <h2>${si ? 'දෛනික කාලසටහන' : 'Daily Rhythm'}</h2>
      <p>${esc(schedule)}</p>
      <div class="foot">
        <strong>${esc(si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn)}</strong><br/>
        ${esc(HOSPITAL_SITE.branches[0].addressEn)} | ${esc(HOSPITAL_SITE.branches[0].hoursEn)}<br/>
        Phone / WhatsApp: ${esc(HOSPITAL_SITE.phoneDisplay)} | Email: ${esc(HOSPITAL_SITE.email)}
      </div>
    </div>
  </div>
</body>
</html>`;
}

export function PanchakarmaSection({ lang }: { lang: 'en' | 'si' }) {
  const si = lang === 'si';
  const [bookingPkg, setBookingPkg] = useState<PanchakarmaPackage | null>(null);
  const [brochurePkg, setBrochurePkg] = useState<PanchakarmaPackage | null>(null);

  // Booking form state
  const [branchCode, setBranchCode] = useState('Matara');
  const [stayMode, setStayMode] = useState<'Outpatient' | 'Inpatient'>('Inpatient');
  const [startDate, setStartDate] = useState('');
  const [guests, setGuests] = useState('1');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [sentNotice, setSentNotice] = useState('');

  const dialogCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const active = Boolean(bookingPkg || brochurePkg);
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogCloseRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBookingPkg(null);
        setBrochurePkg(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [bookingPkg, brochurePkg]);

  const openBooking = (pkg: PanchakarmaPackage) => {
    setSentNotice('');
    setStayMode(pkg.formatEn.toLowerCase().includes('inpatient') ? 'Inpatient' : 'Outpatient');
    setBookingPkg(pkg);
  };

  const composeInquiryText = (pkg: PanchakarmaPackage) => {
    const lines = [
      `Panchakarma Booking Inquiry (${pkg.code})`,
      `Package: ${pkg.titleEn} (${pkg.durationEn})`,
      `Branch: ${branchCode}`,
      `Care Type: ${stayMode}`,
      `Preferred Start Date: ${startDate || 'Flexible'}`,
      `Patients: ${guests}`,
      `Name: ${fullName || '-'}`,
      `Phone: ${phone || '-'}`,
      notes ? `Health Notes: ${notes}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleWhatsAppBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingPkg) return;
    const text = composeInquiryText(bookingPkg);
    window.open(getCustomWhatsAppHref(text), '_blank', 'noopener,noreferrer');
    setSentNotice(
      si
        ? 'WhatsApp පණිවිඩය විවෘත විය. අපගේ කාර්ය මණ්ඩලය ඉක්මනින් ඔබ අමතනු ඇත.'
        : 'WhatsApp inquiry opened. Our reception team will confirm availability shortly.'
    );
  };

  const handleDownloadBrochure = (pkg: PanchakarmaPackage) => {
    const html = buildBrochureHtml(pkg, si);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sithsuwa-${pkg.id}-brochure.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  const headingClass = si
    ? 'sinhala-display text-[1.85rem] font-semibold sm:text-[2.35rem]'
    : 'font-editorial text-[2.25rem] font-semibold leading-[1.1] sm:text-[3rem]';

  return (
    <>
      <section
        id="panchakarma"
        className="border-t border-[var(--site-rule)] bg-[var(--site-bg-soft)]"
      >
        <div className="mx-auto max-w-[var(--site-section-max)] px-4 py-[var(--site-section-py)] sm:px-6 lg:px-10 2xl:px-12">
          {/* Editorial Lead Banner */}
          <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div>
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-10 bg-[var(--site-gold)]/70" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[var(--site-gold)]" />
                <span className="h-px w-16 bg-[var(--site-rule)]" />
              </div>
              <h2 className={`mt-4 text-[var(--site-ink)] ${headingClass}`}>
                {si ? 'පංචකර්ම වැඩසටහන් සහ පැකේජ' : 'Panchakarma Programs & Brochures'}
              </h2>
              <p
                className={`mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--site-ink-muted)] sm:text-[15.5px] ${
                  si ? 'sinhala-safe leading-[1.7]' : ''
                }`}
              >
                {si
                  ? 'වෛද්‍ය උපදේශනයෙන් පසු ඔබගේ ශරීර ප්‍රකෘතියට ගැළපෙන පරිදි සකස් කරන දින 3 සිට දින 21 දක්වා පංචකර්ම වැඩසටහන්.'
                  : 'Tailored 3-day to 21-day restoration programs prescribed individually after physician consultation. Download any brochure or request dates directly on WhatsApp.'}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBooking(HOSPITAL_SITE.panchakarmaPackages[1])}
                  className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--site-accent-hover)]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span className={si ? 'sinhala-safe' : ''}>
                    {si ? 'වැඩසටහනක් වෙන් කරවා ගන්න' : 'Request a Booking'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setBrochurePkg(HOSPITAL_SITE.panchakarmaPackages[1])}
                  className="ws-interactive inline-flex items-center gap-2 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
                >
                  <FileText className="h-4 w-4 text-[var(--site-gold)]" aria-hidden="true" />
                  <span className={si ? 'sinhala-safe' : ''}>
                    {si ? 'විස්තර පත්‍රිකාව බලන්න' : 'Preview Brochure'}
                  </span>
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.25rem] border border-[var(--site-rule)] bg-white p-2 shadow-[0_20px_48px_-22px_rgba(9,45,29,0.28)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.9rem]">
                <img
                  src={HOSPITAL_SITE.panchakarmaHeroImage}
                  alt={
                    si
                      ? 'ශිරෝධාරා පංචකර්ම ප්‍රතිකාර කාමරය'
                      : 'Traditional brass Shirodhara Panchakarma therapy suite'
                  }
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#051d13]/55 via-transparent to-transparent"
                />
                <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs font-medium text-white/95">
                  <span className={si ? 'sinhala-safe' : ''}>
                    {si ? 'මාතර නේවාසික පංචකර්ම ඒකකය' : 'Matara Panchakarma Suite'}
                  </span>
                  <span className="rounded-full border border-white/25 bg-black/25 px-2.5 py-0.5 text-[11px] backdrop-blur-sm">
                    {si ? 'දින 3 - 21' : '3 - 21 Days'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Curated Package Cards */}
          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
            {HOSPITAL_SITE.panchakarmaPackages.map((pkg) => (
              <article
                key={pkg.id}
                className={`ws-card-lift flex h-full flex-col justify-between rounded-[var(--site-card-radius)] border p-6 ${
                  pkg.featured
                    ? 'border-[var(--site-gold)] bg-white shadow-[0_14px_34px_-18px_rgba(9,45,29,0.22)]'
                    : 'border-[var(--site-rule)] bg-white/90'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--site-accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--site-accent)]">
                      {si ? pkg.durationSi : pkg.durationEn}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--site-ink-muted)]">
                      {si ? pkg.formatSi : pkg.formatEn}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-[var(--site-ink)] ${
                      si
                        ? 'sinhala-display text-[1.15rem] font-semibold'
                        : 'font-editorial text-[1.55rem] font-semibold leading-tight'
                    }`}
                  >
                    {si ? pkg.titleSi : pkg.titleEn}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed text-[var(--site-ink-muted)] ${
                      si ? 'sinhala-safe leading-[1.6]' : ''
                    }`}
                  >
                    {si ? pkg.subtitleSi : pkg.subtitleEn}
                  </p>

                  <div className="my-4 h-px bg-[var(--site-rule)]" aria-hidden="true" />

                  <ul className="space-y-2 text-xs text-[var(--site-ink-body)]">
                    {(si ? pkg.includesSi : pkg.includesEn).map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--site-accent-leaf)]"
                          aria-hidden="true"
                        />
                        <span className={si ? 'sinhala-safe leading-[1.55]' : ''}>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-2.5 pt-4 border-t border-[var(--site-rule)]/70">
                  <div className={`text-[11px] font-medium text-[var(--site-ink-muted)] ${si ? 'sinhala-safe' : ''}`}>
                    {si ? pkg.priceNoteSi : pkg.priceNoteEn}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openBooking(pkg)}
                      className="ws-interactive inline-flex items-center justify-center gap-1.5 rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-3 py-2 text-xs font-semibold text-white hover:bg-[var(--site-accent-hover)]"
                    >
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className={si ? 'sinhala-safe' : ''}>
                        {si ? 'වෙන් කරන්න' : 'Book'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBrochurePkg(pkg)}
                      className="ws-interactive inline-flex items-center justify-center gap-1.5 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-[var(--site-bg)] px-3 py-2 text-xs font-semibold text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
                    >
                      <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--site-gold)]" aria-hidden="true" />
                      <span className={si ? 'sinhala-safe' : ''}>
                        {si ? 'පත්‍රිකාව' : 'Brochure'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Request Modal */}
      {bookingPkg &&
        typeof document !== 'undefined' &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pk-booking-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#051d13]/60 p-4 backdrop-blur-sm"
          onClick={() => setBookingPkg(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[1.25rem] border border-[var(--site-rule)] bg-[var(--site-surface)] shadow-[0_32px_80px_-16px_rgba(5,29,19,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--site-rule)] bg-[var(--site-hero-bg)] px-6 py-5 text-white">
              <div>
                <div className="text-[11px] font-medium tracking-[0.06em] text-[var(--site-gold-light)] uppercase">
                  {bookingPkg.code} · {si ? bookingPkg.durationSi : bookingPkg.durationEn}
                </div>
                <h3
                  id="pk-booking-title"
                  className={`mt-1 text-white ${
                    si ? 'sinhala-display text-lg font-semibold' : 'font-editorial text-2xl font-semibold'
                  }`}
                >
                  {si ? bookingPkg.titleSi : bookingPkg.titleEn}
                </h3>
              </div>
              <button
                ref={dialogCloseRef}
                type="button"
                aria-label="Close booking dialog"
                onClick={() => setBookingPkg(null)}
                className="rounded-lg p-1.5 text-emerald-100/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleWhatsAppBook} className="max-h-[75vh] space-y-4 overflow-y-auto p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="bk-branch" className="mb-1 block text-xs font-semibold text-[var(--site-ink-body)]">
                    {si ? 'ශාඛාව' : 'Preferred branch'}
                  </label>
                  <select
                    id="bk-branch"
                    value={branchCode}
                    onChange={(e) => setBranchCode(e.target.value)}
                    className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-sm"
                  >
                    <option value="Matara">Matara Main Hospital</option>
                    <option value="Katuwana">Katuwana Dispensary</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="bk-mode" className="mb-1 block text-xs font-semibold text-[var(--site-ink-body)]">
                    {si ? 'ප්‍රතිකාර ක්‍රමය' : 'Care format'}
                  </label>
                  <select
                    id="bk-mode"
                    value={stayMode}
                    onChange={(e) => setStayMode(e.target.value as 'Outpatient' | 'Inpatient')}
                    className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-sm"
                  >
                    <option value="Inpatient">Residential Inpatient</option>
                    <option value="Outpatient">Outpatient Visits</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="bk-date" className="mb-1 block text-xs font-semibold text-[var(--site-ink-body)]">
                    {si ? 'ආරම්භක දිනය' : 'Preferred start date'}
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="bk-guests" className="mb-1 block text-xs font-semibold text-[var(--site-ink-body)]">
                    {si ? 'රෝගීන් ගණන' : 'Number of patients'}
                  </label>
                  <input
                    id="bk-guests"
                    type="number"
                    min={1}
                    max={6}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="bk-name" className="mb-1 block text-xs font-semibold text-[var(--site-ink-body)]">
                    {si ? 'සම්පූර්ණ නම *' : 'Full name *'}
                  </label>
                  <input
                    id="bk-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="bk-phone" className="mb-1 block text-xs font-semibold text-[var(--site-ink-body)]">
                    {si ? 'දුරකථන / WhatsApp *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    id="bk-phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 7X XXX XXXX"
                    className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bk-notes" className="mb-1 block text-xs font-semibold text-[var(--site-ink-body)]">
                  {si ? 'රෝගී තත්ත්වය හෝ විමසීම් (විකල්ප)' : 'Health goals or notes (optional)'}
                </label>
                <textarea
                  id="bk-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Back pain, stress recovery, mobility goals, X-ray details..."
                  className="w-full rounded-lg border border-[var(--site-rule)] bg-white px-3 py-2 text-sm"
                />
              </div>

              {sentNotice && (
                <div className="rounded-lg border border-[var(--site-accent)]/25 bg-[var(--site-accent-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--site-accent)]">
                  {sentNotice}
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="submit"
                  className="ws-interactive inline-flex flex-1 items-center justify-center gap-2 rounded-[var(--site-btn-radius)] bg-[var(--site-accent-leaf)] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-95"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {si ? 'WhatsApp වෙත යවන්න' : 'Send via WhatsApp'}
                </button>
                <a
                  href={getMailtoHref(
                    `Panchakarma Inquiry: ${bookingPkg.titleEn} (${bookingPkg.code})`,
                    composeInquiryText(bookingPkg)
                  )}
                  className="ws-interactive inline-flex items-center justify-center gap-2 rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email
                </a>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Printable / Downloadable Brochure Modal */}
      {brochurePkg &&
        typeof document !== 'undefined' &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pk-brochure-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#051d13]/65 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
          onClick={() => setBrochurePkg(null)}
        >
          <div
            className="brochure-print-sheet max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[1.25rem] border border-[var(--site-rule)] bg-white shadow-[0_32px_80px_-16px_rgba(5,29,19,0.5)] print:max-h-none print:max-w-none print:rounded-none print:border-0 print:shadow-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top toolbar (screen only) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[var(--site-rule)] bg-[var(--site-bg)] px-5 py-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="ws-interactive inline-flex items-center gap-1.5 rounded-lg bg-[var(--site-accent)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--site-accent-hover)]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadBrochure(brochurePkg)}
                  className="ws-interactive inline-flex items-center gap-1.5 rounded-lg border border-[var(--site-rule)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </button>
              </div>
              <button
                ref={dialogCloseRef}
                type="button"
                aria-label="Close brochure"
                onClick={() => setBrochurePkg(null)}
                className="rounded-lg p-1.5 text-[var(--site-ink-muted)] hover:bg-black/5 hover:text-[var(--site-ink)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Brochure Sheet */}
            <div className="bg-[var(--site-hero-bg)] px-8 py-8 text-white border-b-4 border-[var(--site-gold)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-medium tracking-[0.08em] text-[var(--site-gold-light)] uppercase">
                    {HOSPITAL_SITE.registrationNo} · {brochurePkg.code}
                  </div>
                  <h3
                    id="pk-brochure-title"
                    className={`mt-2 text-white ${
                      si
                        ? 'sinhala-display text-2xl font-semibold'
                        : 'font-editorial text-3xl font-semibold leading-tight'
                    }`}
                  >
                    {si ? brochurePkg.titleSi : brochurePkg.titleEn}
                  </h3>
                  <p className={`mt-1.5 text-sm text-emerald-100/85 ${si ? 'sinhala-safe' : ''}`}>
                    {si ? brochurePkg.subtitleSi : brochurePkg.subtitleEn}
                  </p>
                </div>
                <img
                  src={HOSPITAL_SITE.emblemLogo}
                  alt={HOSPITAL_SITE.nameEn}
                  className="hidden h-14 w-14 shrink-0 rounded-full bg-white p-1 sm:block"
                />
              </div>
            </div>

            <div className="space-y-6 p-8 text-sm text-[var(--site-ink-body)]">
              <div className="grid gap-3 rounded-xl bg-[var(--site-bg-soft)] p-4 sm:grid-cols-3">
                <div>
                  <div className="text-[11px] font-semibold text-[var(--site-ink-muted)] uppercase">
                    {si ? 'කාලය' : 'Duration'}
                  </div>
                  <div className="mt-0.5 font-semibold text-[var(--site-hero-bg)]">
                    {si ? brochurePkg.durationSi : brochurePkg.durationEn}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-[var(--site-ink-muted)] uppercase">
                    {si ? 'ක්‍රමය' : 'Setting'}
                  </div>
                  <div className="mt-0.5 font-semibold text-[var(--site-hero-bg)]">
                    {si ? brochurePkg.formatSi : brochurePkg.formatEn}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-[var(--site-ink-muted)] uppercase">
                    {si ? 'ගාස්තු' : 'Investment'}
                  </div>
                  <div className="mt-0.5 font-semibold text-[var(--site-hero-bg)]">
                    {si ? brochurePkg.priceNoteSi : brochurePkg.priceNoteEn}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-editorial text-xl font-semibold text-[var(--site-hero-bg)]">
                  {si ? 'සුදුසු වන්නේ කා සඳහාද' : 'Recommended For'}
                </h4>
                <p className={`mt-1.5 leading-relaxed ${si ? 'sinhala-safe' : ''}`}>
                  {si ? brochurePkg.idealForSi : brochurePkg.idealForEn}
                </p>
              </div>

              <div>
                <h4 className="font-editorial text-xl font-semibold text-[var(--site-hero-bg)]">
                  {si ? 'පැකේජයට ඇතුළත් සේවා' : 'Included Therapies & Care'}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {(si ? brochurePkg.includesSi : brochurePkg.includesEn).map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-leaf)]"
                        aria-hidden="true"
                      />
                      <span className={si ? 'sinhala-safe' : ''}>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-editorial text-xl font-semibold text-[var(--site-hero-bg)]">
                  {si ? 'දෛනික කාලසටහන' : 'Daily Rhythm'}
                </h4>
                <p className={`mt-1.5 leading-relaxed ${si ? 'sinhala-safe' : ''}`}>
                  {si ? brochurePkg.scheduleSummarySi : brochurePkg.scheduleSummaryEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--site-rule)] pt-5 text-xs text-[var(--site-ink-muted)]">
                <div>
                  <div className="font-semibold text-[var(--site-hero-bg)]">
                    {si ? HOSPITAL_SITE.nameSi : HOSPITAL_SITE.nameEn}
                  </div>
                  <div className="mt-0.5">
                    {HOSPITAL_SITE.branches[0].addressEn} · {HOSPITAL_SITE.phoneDisplay}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const target = brochurePkg;
                    setBrochurePkg(null);
                    openBooking(target);
                  }}
                  className="no-print ws-interactive inline-flex items-center gap-1.5 rounded-lg bg-[var(--site-accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--site-accent-hover)]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {si ? 'දැන් වෙන් කරන්න' : 'Book this package'}
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
