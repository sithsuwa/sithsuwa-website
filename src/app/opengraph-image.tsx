import { ImageResponse } from 'next/og';
import fs from 'node:fs';
import path from 'node:path';
import { HOSPITAL_SITE } from '@/config/hospital';

export const alt = HOSPITAL_SITE.nameEn;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  let badgeDataUrl = '';
  try {
    const filePath = path.join(process.cwd(), 'public', 'assets', 'sithsuwa-badge.png');
    const buf = fs.readFileSync(filePath);
    badgeDataUrl = `data:image/png;base64,${buf.toString('base64')}`;
  } catch {
    badgeDataUrl = '';
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #062816 0%, #08341e 60%, #0b5b34 100%)',
          padding: '64px 72px',
          color: '#ffffff',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 700 }}>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#86efac',
              fontFamily: 'sans-serif',
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            {HOSPITAL_SITE.registrationNo}
          </div>
          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.12, marginBottom: 20 }}>
            {HOSPITAL_SITE.nameEn}
          </div>
          <div
            style={{
              fontSize: 26,
              color: '#d1fae5',
              fontFamily: 'sans-serif',
              lineHeight: 1.4,
              marginBottom: 28,
            }}
          >
            {HOSPITAL_SITE.taglineEn}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 21,
              color: '#a7f3d0',
              fontFamily: 'sans-serif',
              gap: 20,
            }}
          >
            <span>Matara Main Hospital</span>
            <span>·</span>
            <span>Katuwana Dispensary</span>
          </div>
        </div>

        {badgeDataUrl ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 280,
              height: 280,
              borderRadius: '9999px',
              background: 'rgba(255,255,255,0.08)',
              border: '2px solid rgba(167,243,208,0.28)',
              padding: 24,
            }}
          >
            <img src={badgeDataUrl} width={220} height={220} alt="" />
          </div>
        ) : null}
      </div>
    ),
    { ...size }
  );
}
