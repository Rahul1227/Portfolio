import type { MetadataRoute } from 'next';
import { siteOrigin } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/resume'].map(path => ({ url: `${siteOrigin()}${path}`, changeFrequency: 'monthly' as const, priority: path === '/' ? 1 : 0.7 }));
}
