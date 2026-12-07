import type { MetadataRoute } from 'next';
import { getPublishedProjects } from '@/lib/content';
import { isIndexableSite, projectPath, siteOrigin } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexableSite()) return [];

  const origin = siteOrigin();
  const paths = ['/', '/resume/', ...getPublishedProjects().map(project => projectPath(project.slug))];
  return paths.map(path => ({ url: new URL(path, origin).href }));
}
