import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';
import { socialImage } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: '#10170e', color: '#e8f0e1', padding: '76px 85px', fontFamily: 'sans-serif' }}>
      <div style={{ color: '#aec1a0', letterSpacing: 4, fontSize: 21 }}>SOFTWARE ENGINEER · IIT ROORKEE</div>
      <div style={{ display: 'flex', marginTop: 75, fontSize: 100, letterSpacing: -5, fontWeight: 600 }}>
        {profile.name}<span style={{ color: '#c4f46a' }}>.</span>
      </div>
      <div style={{ marginTop: 32, color: '#c4f46a', fontSize: 36 }}>Full-Stack · Blockchain · AI &amp; ML</div>
    </div>,
    { width: socialImage.width, height: socialImage.height },
  );
}
