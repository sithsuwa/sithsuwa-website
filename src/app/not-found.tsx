import React from 'react';
import Link from 'next/link';
import { HOSPITAL_SITE } from '@/config/hospital';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--site-bg)] px-6 py-16 text-center text-[var(--site-ink)]">
      <img
        src={HOSPITAL_SITE.emblemLogo}
        alt={HOSPITAL_SITE.nameEn}
        className="mb-5 h-14 w-14 object-contain"
      />
      <p className="text-xs font-semibold tracking-[0.12em] text-[var(--site-gold)] uppercase">
        Page Not Found
      </p>
      <h1 className="font-editorial mt-2 text-3xl font-semibold text-[var(--site-hero-bg)] sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[var(--site-ink-muted)]">
        The link you followed may have moved. Return to our main page or browse herbal formulations.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="ws-interactive rounded-[var(--site-btn-radius)] bg-[var(--site-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--site-accent-hover)]"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="ws-interactive rounded-[var(--site-btn-radius)] border border-[var(--site-rule)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--site-hero-bg)] hover:border-[var(--site-gold)]"
        >
          Visit Shop
        </Link>
      </div>
    </div>
  );
}
