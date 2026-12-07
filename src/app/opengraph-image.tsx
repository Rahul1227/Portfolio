import { ImageResponse } from 'next/og';
export const dynamic = 'force-static';
export const alt = 'Rahul Yadav — Software Engineer, IIT Roorkee';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: '#0a0a0a', color: '#f5f5f7', padding: '75px 85px', fontFamily: 'sans-serif' }}><div style={{ display: 'flex', color: '#a1a1aa', letterSpacing: '4px', fontSize: 18 }}>SOFTWARE ENGINEER · IIT ROORKEE</div><div style={{ display: 'flex', marginTop: 75, fontSize: 100, letterSpacing: '-6px', fontWeight: 600 }}>Rahul Yadav<span style={{ color: '#64d2ff' }}>.</span></div><div style={{ display: 'flex', marginTop: 20, color: '#a1a1aa', fontSize: 36 }}>Thoughtful code. Useful software.</div><div style={{ display: 'flex', marginTop: 'auto', fontSize: 21, color: '#64d2ff' }}>Full Stack / Blockchain / AI & ML</div></div>, size);
}
