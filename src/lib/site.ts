export function siteOrigin() {
  const productionHost = process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined;
  const configured = process.env.NEXT_PUBLIC_SITE_URL || (productionHost ? `https://${productionHost}` : 'http://localhost:3000');
  try {
    const url = new URL(configured);
    return ['http:', 'https:'].includes(url.protocol) ? url.origin : 'http://localhost:3000';
  } catch { return 'http://localhost:3000'; }
}

export function isIndexableSite() {
  const { hostname, protocol } = new URL(siteOrigin());
  const local = hostname === 'localhost' || hostname.endsWith('.localhost') || hostname.endsWith('.local') || hostname === '[::1]' || hostname === '0.0.0.0' || hostname.startsWith('127.');
  return protocol === 'https:' && !local && process.env.VERCEL_ENV !== 'preview' && process.env.NODE_ENV === 'production';
}

export function projectPath(slug: string) {
  return `/projects/${slug}/`;
}

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'internships', label: 'Internships' },
  { id: 'full-stack', label: 'Full Stack' },
  { id: 'blockchain', label: 'Blockchain' },
  { id: 'ai-ml', label: 'AI/ML' },
  { id: 'research', label: 'Research' },
] as const;

export function sitePath(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
}

export function siteUrl(path: string) {
  return new URL(sitePath(path), siteOrigin()).href;
}
