import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import Navigation from '@/components/navigation';
import ResumeDialog from '@/components/resume';
import Footer from '@/components/footer';
import ScrollExperience from '@/components/scroll-experience';
import PlayfulExperience from '@/components/playful-experience';
import RahulverseSplash from '@/components/rahulverse-splash';
import { siteOrigin, isIndexableSite } from '@/lib/site';
import localFont from 'next/font/local';
import './globals.css';
import './studio.css';

const origin = siteOrigin();
const displayFont = localFont({ src: '../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2', variable: '--font-studio-display', display: 'swap', weight: '300 700' });
const bodyFont = localFont({ src: '../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2', variable: '--font-studio-body', display: 'swap', weight: '100 1000' });
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: 'Rahul Yadav — Software Engineer · IIT Roorkee', template: '%s — Rahul Yadav' },
  description: 'M.Tech student at IIT Roorkee building full-stack applications, AI agents, and blockchain security tools. Explore my experience and engineering projects.',
  openGraph: { type: 'website', locale: 'en_IN', siteName: 'Rahul Yadav', title: 'Rahul Yadav — Software Engineer', description: 'Thoughtful software. From the interface to the infrastructure.', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Rahul Yadav — Software Engineering, AI, Blockchain' }] },
  twitter: { card: 'summary_large_image' },
  robots: isIndexableSite() ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: '/icon.svg' },
};
export const viewport: Viewport = { themeColor: '#080a0b', colorScheme: 'dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}><body>
    <RahulverseSplash />
    <a href="#main" className="skip-link">Skip to content</a>
    <Suspense fallback={null}><Navigation /></Suspense>
    <main id="main" tabIndex={-1}>{children}</main>
    <Suspense fallback={null}><ScrollExperience /></Suspense>
    <Suspense fallback={null}><PlayfulExperience /></Suspense>
    <Footer />
    <ResumeDialog />
  </body></html>;
}
