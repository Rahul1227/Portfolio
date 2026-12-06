import { getProjectBySlug } from '@/lib/content';

export async function GET(request: Request, { params }: RouteContext<'/projects/[slug]'>) {
  const project = getProjectBySlug((await params).slug);
  if (!project) return new Response('Project not found', { status: 404 });

  const destination = new URL(`/#project-${project.slug}`, request.url);
  return new Response(null, { status: 308, headers: { Location: `${destination.pathname}${destination.hash}` } });
}
