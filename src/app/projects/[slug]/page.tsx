import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/icons';
import { ProjectVisual } from '@/components/project-visual';
import StructuredData from '@/components/structured-data';
import { profile } from '@/content/profile';
import { getProjectBySlug, getPublishedProjects, getRelatedProjects } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { projectPath, siteOrigin } from '@/lib/site';

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects().map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps['params']) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug, title, summary } = await getProject(params);
  return pageMetadata(`${title} Case Study`, summary, projectPath(slug));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);
  const { caseStudy, environment, live, repository, role, slug, stack, summary, title, visual, year } = project;
  const home = new URL('/', siteOrigin()).href;
  const url = new URL(projectPath(slug), home).href;
  const sections = [
    { id: 'problem', label: 'Problem', content: <p>{caseStudy.problem}</p> },
    { id: 'solution', label: 'Solution', content: <p>{caseStudy.solution}</p> },
    { id: 'contributions', label: 'My contributions', content: <ul>{caseStudy.contributions.map(item => <li key={item}>{item}</li>)}</ul> },
    {
      id: 'architecture', label: 'Architecture', content: (
        <ol className="architecture-flow">
          {caseStudy.architecture.map(({ label, detail }) => (
            <li key={label} className="architecture-node"><strong>{label}</strong><p>{detail}</p></li>
          ))}
        </ol>
      ),
    },
    {
      id: 'decisions', label: 'Engineering decisions', content: caseStudy.decisions.map(item => (
        <div className="decision-item" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></div>
      )),
    },
    {
      id: 'challenges', label: 'Challenges', content: caseStudy.challenges.map(item => (
        <div className="decision-item" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></div>
      )),
    },
    { id: 'results', label: 'Results', content: <ul>{caseStudy.results.map(item => <li key={item}>{item}</li>)}</ul> },
    { id: 'limitations', label: 'Limitations', content: <ul>{caseStudy.limitations.map(item => <li key={item}>{item}</li>)}</ul> },
  ];

  return (
    <article className="detail-page page-container">
      <StructuredData value={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${title} Case Study`,
        description: summary,
        mainEntityOfPage: url,
        author: { '@type': 'Person', '@id': `${home}#rahul-yadav`, name: profile.name, url: home },
      }} />
      <Link href={`/#project-${slug}`} className="detail-breadcrumb">Back to portfolio projects</Link>
      <header className="detail-header">
        <h1>{title}</h1>
        <p className="detail-summary">{summary}</p>
        <dl className="detail-meta">
          <div><dt>Role</dt><dd>{role}</dd></div>
          <div><dt>Project year</dt><dd>{year}</dd></div>
          {environment && <div><dt>Environment</dt><dd>{environment}</dd></div>}
        </dl>
        <div className="case-stack" aria-label="Tech stack">
          {stack.map(tech => <span key={tech}>{tech}</span>)}
        </div>
        {(repository || live) && (
          <div className="detail-actions">
            {repository && <a href={repository} className="button button-secondary"><Icon name="github" />Source code</a>}
            {live && <a href={live} className="button button-secondary"><Icon name="external" />Live demo</a>}
          </div>
        )}
      </header>
      <div className="case-layout">
        <nav className="case-contents" aria-label="Case study contents">
          <span>On this page</span>
          {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="case-prose">
          <div className="detail-cover"><ProjectVisual kind={visual} /></div>
          {sections.map(({ id, label, content }) => (
            <section className="case-section" id={id} key={id}>
              <h2>{label}</h2>
              {content}
            </section>
          ))}
        </div>
      </div>
      <section aria-labelledby="related-projects" className="case-related">
        <h2 id="related-projects">Related projects</h2>
        <ul className="project-grid">
          {getRelatedProjects(project).map(related => (
            <li key={related.slug}>
              <h3><Link href={projectPath(related.slug)} className="text-link" prefetch={false}>{related.title}</Link></h3>
              <p>{related.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
