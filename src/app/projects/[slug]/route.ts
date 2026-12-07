import { getProjectBySlug, getPublishedProjects } from '@/lib/content';
import { sitePath } from '@/lib/site';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return getPublishedProjects().map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: RouteContext<'/projects/[slug]'>) {
  const project = getProjectBySlug((await params).slug);
  if (!project) return new Response('Project not found', { status: 404 });

  const destination = sitePath(`/#project-${encodeURIComponent(project.slug)}`);
  if (process.env.GITHUB_PAGES_BUILD === '1') {
    const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Project moved</title>
<meta http-equiv="refresh" content="0;url=${destination}">
</head><body><a href="${destination}">View project</a></body></html>`;
    return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }

  return new Response(null, { status: 308, headers: { Location: destination } });
}
