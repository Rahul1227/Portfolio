import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { collectContentErrors, collectPublicAssetErrors, publicContent } from '../scripts/validate-content.mjs';

test('published records form a complete, unique, conservative content graph', () => {
  assert.deepEqual(collectContentErrors(publicContent), []);
  for (const category of ['full-stack', 'blockchain', 'ai-ml']) {
    assert.ok(publicContent.projects.some((project) => project.primaryCategory === category && project.featured), `Missing ${category} flagship`);
  }
});

test('duplicate canonical URLs and invalid primary categories are rejected', () => {
  const content = structuredClone(publicContent);
  content.projects[1].slug = content.projects[0].slug;
  content.projects[0].primaryCategory = 'unsupported-domain';
  const errors = collectContentErrors(content);
  assert.ok(errors.some((error) => error.includes('Duplicate project slugs')));
  assert.ok(errors.some((error) => error.includes('primary category')));
});

test('thin case studies, pending copy, and unsupported metric claims cannot publish', () => {
  const content = structuredClone(publicContent);
  content.projects[0].caseStudy.problem = '[TO CONFIRM]';
  content.projects[0].caseStudy.contributions = [];
  content.projects[0].highlight = '99.9% uptime';
  const errors = collectContentErrors(content);
  assert.ok(errors.some((error) => error.includes('problem is too thin')));
  assert.ok(errors.some((error) => error.includes('contributions required')));
  assert.ok(errors.some((error) => error.includes('Unresolved placeholder')));
  assert.ok(errors.some((error) => error.includes('Percentage claims')));
});

test('résumé recommendation and same-origin download contracts are enforced', () => {
  const content = structuredClone(publicContent);
  content.resumes[1].recommended = true;
  content.resumes[0].path = 'https://untrusted.example/resume.pdf';
  const errors = collectContentErrors(content);
  assert.ok(errors.some((error) => error.includes('Exactly one recommended')));
  assert.ok(errors.some((error) => error.includes('curated same-origin path')));
});

test('editorial status is explicit and draft copy is not evaluated as published narrative', () => {
  const invalid = structuredClone(publicContent);
  invalid.projects[0].editorialStatus = 'ready-ish';
  assert.ok(collectContentErrors(invalid).some((error) => error.includes('editorialStatus must be draft or published')));

  const draft = structuredClone(publicContent);
  draft.projects[0].editorialStatus = 'draft';
  draft.projects[0].summary = '[TO CONFIRM: unfinished case-study draft]';
  draft.projects[0].caseStudy = undefined;
  assert.deepEqual(collectContentErrors(draft), []);
});

test('the actual public asset boundary contains valid selected PDFs only', async () => {
  assert.deepEqual(await collectPublicAssetErrors(), []);
});

test('asset audit rejects leaked source folders, unselected PDFs, and corrupt downloads', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'portfolio-content-'));
  try {
    await mkdir(path.join(directory, 'public', 'Resume'), { recursive: true });
    await mkdir(path.join(directory, 'public', 'resumes'), { recursive: true });
    await writeFile(path.join(directory, 'public', 'resumes', 'chosen.pdf'), 'not a PDF');
    await writeFile(path.join(directory, 'public', 'resumes', 'private.pdf'), '%PDF-1.7');
    const errors = await collectPublicAssetErrors(directory, [{ path: '/resumes/chosen.pdf' }]);
    assert.ok(errors.some((error) => error.includes('Uncurated public directory')));
    assert.ok(errors.some((error) => error.includes('Unselected public PDF')));
    assert.ok(errors.some((error) => error.includes('Invalid or empty résumé')));
  } finally {
    assert.equal(path.dirname(path.resolve(directory)), path.resolve(os.tmpdir()), 'Temporary cleanup must remain inside the system temporary directory.');
    await rm(directory, { recursive: true, force: true });
  }
});
