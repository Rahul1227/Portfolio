import type { MetadataRoute } from 'next';
import { sitePath, siteOrigin } from '@/lib/site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/resume'].map(path => ({ url: `${siteOrigin()}${sitePath(path)}`, changeFrequency: 'monthly' as const, priority: path === '/' ? 1 : 0.7 }));
}
