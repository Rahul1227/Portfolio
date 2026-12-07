import Link from 'next/link';
import type { Project } from '@/content/types';
import { projectPath } from '@/lib/site';
import { Icon } from './icons';
import ProjectRow from './project-row';
import { ProjectVisual } from './project-visual';

export default function ProjectCard({ project, reverse = false }: { project: Project; reverse?: boolean }) {
  const { caseStudy, environment, live, repository, role, stack, subtitle, summary, title, year } = project;
  const id = `project-${project.slug}`;

  return (
    <ProjectRow id={id} title={title} reverse={reverse}
      cover={<ProjectVisual kind={project.visual} />}
      summary={<>
        <p className="project-row-year">{year}</p>
        <h3 id={`${id}-title`}>
          <Link href={projectPath(project.slug)} className="project-case-link" prefetch={false}>{title}</Link>
        </h3>
        <p className="project-row-subtitle">{subtitle}</p>
        <p className="project-row-intro">{summary}</p>
      </>}>
      <div className="project-row-part project-row-overview">
        <h4>{project.highlight}</h4>
        <p>{caseStudy.solution}</p>
        <ul className="project-row-contributions">
          {caseStudy.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}
        </ul>
      </div>
      <div className="project-row-part project-row-stack">
        <h4>Tech stack</h4>
        <ul className="project-row-tags">
          {stack.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <dl className="project-row-metadata">
          <div><dt>Role</dt><dd>{role}</dd></div>
          {environment && <div><dt>Environment</dt><dd>{environment}</dd></div>}
        </dl>
        {(repository || live) && <div className="project-row-links">
          {repository && <a href={repository} className="text-link"><Icon name="github" />Source code</a>}
          {live && <a href={live} className="text-link"><Icon name="external" />Live demo</a>}
        </div>}
      </div>
    </ProjectRow>
  );
}
