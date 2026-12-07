import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import Navigation from '@/components/navigation';
import ResumeDialog from '@/components/resume';
import Footer from '@/components/footer';
import ScrollExperience from '@/components/scroll-experience';
import PlayfulExperience from '@/components/playful-experience';
import RahulverseSplash from '@/components/rahulverse-splash';
import { siteOrigin, isIndexableSite } from '@/lib/site';
import { homeTitle } from '@/lib/seo';
import localFont from 'next/font/local';
import './globals.css';
import './studio.css';

const origin = siteOrigin();
const displayFont = localFont({ src: '../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2', variable: '--font-studio-display', display: 'swap', weight: '300 700' });
const bodyFont = localFont({ src: '../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2', variable: '--font-studio-body', display: 'swap', weight: '100 1000' });
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: homeTitle, template: '%s | Rahul Yadav' },
  robots: isIndexableSite() ? { index: true, follow: true } : { index: false, follow: false },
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
