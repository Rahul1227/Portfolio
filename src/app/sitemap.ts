import type { MetadataRoute } from 'next';
import { getPublishedProjects } from '@/lib/content';
import { isIndexableSite, projectPath, siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexableSite()) return [];

  const paths = ['/', '/resume/', ...getPublishedProjects().map(project => projectPath(project.slug))];
  return paths.map(path => ({ url: siteUrl(path) }));
}
