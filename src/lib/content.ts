import { projects } from '../content/projects';
import type { Category, Project } from '../content/types';

/** One source record per published case study, regardless of category count. */
export function getPublishedProjects(): Project[] {
  return projects.filter((project) => project.editorialStatus === 'published');
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getProjectsByCategory(category: Category): Project[] {
  return getPublishedProjects().filter((project) => project.categories.includes(category));
}

/** Rank shared categories first, then keep a stable editorial order. */
export function getRelatedProjects(project: Project | string, limit = 3): Project[] {
  const current = typeof project === 'string' ? getProjectBySlug(project) : project;
  if (!current || current.editorialStatus !== 'published' || limit <= 0) return [];

  return getPublishedProjects()
    .filter((candidate) => candidate.id !== current.id)
    .map((candidate, index) => ({
      candidate,
      index,
      score: candidate.categories.filter((category) => current.categories.includes(category)).length,
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
