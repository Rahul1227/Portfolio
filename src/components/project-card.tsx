import type { Project } from '@/content/types';
import { ProjectVisual } from './project-visual';
import ShowcaseCard from './showcase-card';

export default function ProjectCard({ project }: { project: Project }) {
  const { caseStudy } = project;
  return <ShowcaseCard id={`project-${project.slug}`} title={project.title}
    label={project.year} action="Details" front={<>
      <ProjectVisual kind={project.visual} />
      <div className="showcase-cover-copy">
        <p>{project.summary}</p>
        <div className="project-stack flex flex-wrap gap-2">{project.stack.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div>
      </div>
    </>}>
    <h4>{project.highlight}</h4>
    <p>{caseStudy.solution}</p>
    <ul>{caseStudy.contributions.slice(0, 2).map(contribution => <li key={contribution}>{contribution}</li>)}</ul>
    {(project.repository || project.live) && <div className="showcase-links">
      {project.repository && <a href={project.repository} className="text-link">Source code</a>}
      {project.live && <a href={project.live} className="text-link">Live demo</a>}
    </div>}
  </ShowcaseCard>;
}
