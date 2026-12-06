import { lstat, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/content/projects.ts';
import { resumes } from '../src/content/resumes.ts';
import { profile, internships, education, skillGroups, researchInterests } from '../src/content/profile.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const categories = new Set(['full-stack', 'blockchain', 'ai-ml']);
const publicDirectories = new Set(['images', 'icons', 'logos', 'models', 'resumes', 'videos', 'captions']);
const allowedRootFiles = /^(?:favicon\.(?:ico|svg|png)|icon\.(?:svg|png)|apple-touch-icon\.png)$/;
const extensions = {
  images: new Set(['.avif', '.webp', '.png', '.jpg', '.jpeg', '.svg']),
  icons: new Set(['.svg', '.png', '.webp']),
  logos: new Set(['.svg', '.png', '.webp']),
  models: new Set(['.glb']),
  resumes: new Set(['.pdf']),
  videos: new Set(['.mp4', '.webm']),
  captions: new Set(['.vtt', '.txt']),
};

export const publicContent = { projects, resumes, profile, internships, education, skillGroups, researchInterests };

/** Pure contract validation, also used by tests with deliberately invalid fixtures. */
export function collectContentErrors(content) {
  const errors = [];
  const fail = (condition, message) => { if (!condition) errors.push(message); };
  const unique = (items, label) => fail(new Set(items).size === items.length, `Duplicate ${label}.`);

  for (const [name, records] of Object.entries({
    projects: content.projects,
    resumes: content.resumes,
    internships: content.internships,
    education: content.education,
    skillGroups: content.skillGroups,
    researchInterests: content.researchInterests,
  })) {
    fail(Array.isArray(records), `${name} must be an array.`);
    if (Array.isArray(records)) unique(records.map((record) => record.id), `${name} IDs`);
  }

  if (!Array.isArray(content.projects) || !Array.isArray(content.resumes)) return errors;
  unique(content.projects.map((project) => project.slug), 'project slugs');

  for (const project of content.projects) {
    const name = project.slug || project.id || 'unnamed project';
    fail(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug), `${name}: invalid shareable slug.`);
    fail(['draft', 'published'].includes(project.editorialStatus), `${name}: editorialStatus must be draft or published.`);
    if (project.editorialStatus === 'draft') continue;
    fail(Array.isArray(project.categories) && project.categories.length > 0, `${name}: categories required.`);
    if (Array.isArray(project.categories)) {
      unique(project.categories, `${name} categories`);
      fail(project.categories.every((category) => categories.has(category)), `${name}: unsupported category.`);
      fail(project.categories.includes(project.primaryCategory), `${name}: primary category must be tagged.`);
    }
    for (const key of ['title', 'subtitle', 'summary', 'highlight', 'year', 'role']) {
      fail(typeof project[key] === 'string' && project[key].trim().length > 0, `${name}: ${key} required.`);
    }
    fail(Array.isArray(project.stack) && project.stack.length > 0, `${name}: technology stack required.`);
    for (const key of ['repository', 'live']) {
      if (!project[key]) continue;
      try { fail(new URL(project[key]).protocol === 'https:', `${name}: ${key} must use HTTPS.`); }
      catch { errors.push(`${name}: invalid ${key} URL.`); }
    }
    const study = project.caseStudy;
    fail(Boolean(study), `${name}: substantive case study required.`);
    if (!study) continue;
    for (const key of ['problem', 'solution']) {
      fail(typeof study[key] === 'string' && study[key].trim().length >= 50, `${name}: ${key} is too thin.`);
    }
    for (const key of ['contributions', 'decisions', 'challenges', 'results', 'limitations', 'architecture']) {
      fail(Array.isArray(study[key]) && study[key].length > 0, `${name}: ${key} required.`);
    }
    for (const entry of study.architecture ?? []) {
      fail(Boolean(entry.label?.trim()) && Boolean(entry.detail?.trim()), `${name}: architecture nodes need labels and descriptions.`);
    }
    for (const key of ['decisions', 'challenges']) {
      for (const entry of study[key] ?? []) {
        fail(Boolean(entry.title?.trim()) && Boolean(entry.detail?.trim()), `${name}: ${key} need titles and explanations.`);
      }
    }
    if (['healthbridge', 'tokenmaster'].includes(project.id)) {
      fail(/testnet/i.test(project.environment ?? ''), `${name}: testnet environment must remain explicit.`);
    }
  }

  const recommended = content.resumes.filter((resume) => resume.recommended);
  fail(recommended.length === 1, 'Exactly one recommended résumé is required.');
  fail(recommended[0]?.id === 'software-engineering', 'General Software Engineering must be the initial recommendation.');
  unique(content.resumes.map((resume) => resume.path), 'résumé paths');
  for (const resume of content.resumes) {
    fail(/^\/resumes\/[a-z0-9-]+\.pdf$/.test(resume.path), `${resume.id}: PDF must use a curated same-origin path.`);
    fail(Boolean(resume.label?.trim()) && Boolean(resume.description?.trim()), `${resume.id}: résumé label and focus required.`);
    fail(/^[A-Za-z0-9-]+\.pdf$/.test(resume.downloadName), `${resume.id}: safe PDF download filename required.`);
  }

  // Draft narratives can contain review placeholders because selectors exclude
  // them from every public route/card; still validate IDs, slugs, and the enum.
  const serialized = JSON.stringify({ ...content, projects: content.projects.filter((project) => project.editorialStatus === 'published') });
  fail(!/\[TO CONFIRM|\bTODO\b|\bPLACEHOLDER\b/i.test(serialized), 'Unresolved placeholder found in public content.');
  fail(!/(?:Resume\/Apply To|\.setup[\\/]|resume-extraction|6985fc77039a484d468a4647|\+91\s?8869938463|\+977\s?9842330469)/i.test(serialized), 'Private evidence or unselected personal data found in public content.');
  fail(!/\b\d+(?:\.\d+)?\s*%/.test(serialized), 'Percentage claims need an evidence-aware measurement contract before publication.');

  try { fail(new URL(content.profile.github).hostname === 'github.com', 'A valid GitHub profile is required.'); }
  catch { errors.push('A valid GitHub profile is required.'); }
  fail(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.profile.email), 'A valid public contact email is required.');
  return errors;
}

/** Audit the deployment asset boundary rather than the original source folders. */
export async function collectPublicAssetErrors(projectRoot = root, resumeOptions = resumes) {
  const errors = [];
  const publicRoot = path.join(projectRoot, 'public');
  const expectedPdfs = new Set(resumeOptions.map((resume) => resume.path.replace(/^\//, '')));
  const files = [];

  async function walk(directory, relative = '') {
    let entries;
    try { entries = await readdir(directory, { withFileTypes: true }); }
    catch { errors.push(`Missing public asset directory: ${relative || 'public'}.`); return; }
    for (const entry of entries) {
      const name = relative ? `${relative}/${entry.name}` : entry.name;
      const absolute = path.join(directory, entry.name);
      if (entry.isSymbolicLink() || (await lstat(absolute)).isSymbolicLink()) {
        errors.push(`Public symlinks are not allowed: ${name}.`);
        continue;
      }
      const top = name.split('/')[0];
      if (entry.isDirectory()) {
        if (!publicDirectories.has(top)) { errors.push(`Uncurated public directory: ${name}.`); continue; }
        await walk(absolute, name);
      } else {
        if (!relative && !allowedRootFiles.test(entry.name)) {
          errors.push(`Uncurated root public file: ${name}.`);
          continue;
        }
        if (relative && !extensions[top]?.has(path.extname(entry.name).toLowerCase())) {
          errors.push(`Unexpected public asset type: ${name}.`);
          continue;
        }
        if (/(?:^|\/)(?:\.setup|Resume|Certificates|Apply To SDOC|New Resumes)(?:\/|$)|(?:research-statement|application-summary|transcript|experience-letter|\.env)/i.test(name)) {
          errors.push(`Private-source-shaped asset path: ${name}.`);
        }
        if (path.extname(name).toLowerCase() === '.pdf' && !expectedPdfs.has(name)) {
          errors.push(`Unselected public PDF: ${name}.`);
        }
        files.push(name);
      }
    }
  }

  await walk(publicRoot);
  for (const pdf of expectedPdfs) {
    if (!files.includes(pdf)) { errors.push(`Missing selected résumé: ${pdf}.`); continue; }
    const bytes = await readFile(path.join(publicRoot, pdf));
    if (bytes.length < 100 || bytes.subarray(0, 5).toString('ascii') !== '%PDF-') {
      errors.push(`Invalid or empty résumé PDF: ${pdf}.`);
    }
  }
  for (const model of files.filter((file) => file.endsWith('.glb'))) {
    const bytes = await readFile(path.join(publicRoot, model));
    if (bytes.length < 20 || bytes.subarray(0, 4).toString('ascii') !== 'glTF') {
      errors.push(`Invalid runtime GLB: ${model}.`);
    }
  }
  return errors;
}

export async function validateContent(projectRoot = root) {
  return [...collectContentErrors(publicContent), ...await collectPublicAssetErrors(projectRoot)];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = await validateContent();
  if (errors.length) {
    console.error(`Content validation failed:\n${errors.map((error) => `- ${error}`).join('\n')}`);
    process.exitCode = 1;
  } else {
    console.log(`Content validated: ${projects.length} canonical projects, ${resumes.length} selected PDFs, curated public assets.`);
  }
}
