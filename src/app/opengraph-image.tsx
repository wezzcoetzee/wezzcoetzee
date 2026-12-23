import { ImageResponse } from 'next/og';
import { HEADLINE } from '@/data/intro';

export const dynamic = 'force-static';
export const alt = `Wesley Coetzee · ${HEADLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// ImageResponse runs outside the page, so it cannot resolve CSS variables.
const paper = '#faf7f0';
const ink = '#161a27';
const accent = '#244bbb';

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        padding: '72px 84px',
        color: ink,
        background: paper,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 26,
          letterSpacing: 1,
          borderBottom: '6px solid ' + ink,
          paddingBottom: 18,
        }}
      >
        <span>TECH LEAD AT IDEXX</span>
        <span>AUCKLAND, NZ</span>
      </div>
      <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: '-0.07em', marginTop: 40 }}>
        Wesley Coetzee
      </div>
      <div style={{ fontSize: 44, marginTop: 24 }}>{HEADLINE}</div>
      <div style={{ fontSize: 30, marginTop: 'auto', color: accent }}>wezzcoetzee.com</div>
    </div>,
    size
  );
}
