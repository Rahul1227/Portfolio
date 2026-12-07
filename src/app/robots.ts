import type { MetadataRoute } from 'next';
import { sitePath, siteOrigin, isIndexableSite } from '@/lib/site';

export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  return { rules: [{ userAgent: '*', ...(isIndexableSite() ? { allow: '/' } : { disallow: '/' }) }], sitemap: `${origin}${sitePath('/sitemap.xml')}` };
}
