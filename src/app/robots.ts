import type { MetadataRoute } from 'next';
import { siteOrigin, isIndexableSite } from '@/lib/site';
export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  return { rules: [{ userAgent: '*', ...(isIndexableSite() ? { allow: '/' } : { disallow: '/' }) }], sitemap: `${origin}/sitemap.xml` };
}
