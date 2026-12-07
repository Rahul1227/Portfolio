import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects } from '../src/content/projects';

const navLabels = ['Home', 'Internships', 'Full Stack', 'Blockchain', 'AI/ML', 'Research'];

test('every published project appears once and its details open in place', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  await expect(page.locator('.playful-experience')).toHaveAttribute('data-ready', 'true');
  await expect(page.locator('#main')).toHaveJSProperty('inert', false);
  const published = projects.filter(project => project.editorialStatus === 'published');
  const cards = page.locator('.domain-section .project-card');
  await expect(cards).toHaveCount(published.length);
  for (const category of ['full-stack', 'blockchain', 'ai-ml']) {
    await expect(page.locator(`#${category} .project-card h3`)).toHaveText(
      published.filter(project => project.primaryCategory === category).map(project => project.title),
    );
  }
  for (const slug of ['researchbuddy', 'booklens', 'rankprop', 'food-panda']) {
    const project = published.find(project => project.slug === slug)!;
    const card = page.locator(`#project-${slug}`);
    const toggle = card.getByRole('button', { name: `Details: ${project.title}` });
    await toggle.scrollIntoViewIfNeeded();
    await toggle.focus();
    await expect(toggle).toBeFocused();
    await toggle.press('Enter');
    await expect(card.getByRole('heading', { name: project.highlight })).toBeVisible();
    await expect(card.getByRole('button', { name: `Show cover: ${project.title}` })).toHaveAttribute('aria-expanded', 'true');
    await expect(page).toHaveURL(/\/$/);
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
  }
});

test('project rows alternate on desktop, stack on mobile, and reveal the full tech stack', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: isMobile ? 'reduce' : 'no-preference' });
  await page.goto('/');
  const rows = page.locator('.domain-section .project-row');
  const first = rows.first();
  const second = rows.nth(1);
  await first.scrollIntoViewIfNeeded();

  const getLayout = (row: typeof first) => row.evaluate(element => {
    const cover = element.querySelector('.project-row-cover')!.getBoundingClientRect();
    const summary = element.querySelector('.project-row-summary')!.getBoundingClientRect();
    return { coverLeft: cover.right <= summary.left + 1, coverRight: summary.right <= cover.left + 1,
      coverAbove: cover.bottom <= summary.top + 1, top: element.getBoundingClientRect().top,
      bottom: element.getBoundingClientRect().bottom };
  });
  const firstLayout = await getLayout(first);
  const secondLayout = await getLayout(second);
  expect(secondLayout.top).toBeGreaterThanOrEqual(firstLayout.bottom);
  if (isMobile) {
    expect(firstLayout.coverAbove && secondLayout.coverAbove).toBe(true);
  } else {
    expect(firstLayout.coverLeft && secondLayout.coverRight).toBe(true);
  }

  const project = projects.find(item => item.slug === 'researchbuddy')!;
  const row = page.locator('#project-researchbuddy');
  const toggle = row.getByRole('button', { name: `Details: ${project.title}` });
  if (isMobile) {
    await toggle.tap();
  } else {
    await row.locator('.project-row-cover').hover();
  }
  await expect(row).toHaveAttribute('data-expanded', 'true');
  const stack = row.locator('.project-row-tags');
  await expect(stack).toBeVisible();
  for (const tech of project.stack) {
    await expect(stack.getByText(tech, { exact: true })).toBeVisible();
  }
  if (isMobile) {
    await row.getByRole('button', { name: `Show cover: ${project.title}` }).tap();
  } else {
    await stack.hover();
    await expect(row).toHaveAttribute('data-expanded', 'true');
    await page.mouse.move(1, 1);
  }
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('every expanded project fits on a 1280 × 720 laptop with a 30/70 cover split', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Laptop layout only');
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  await expect(page.locator('#main')).toHaveJSProperty('inert', false);

  for (const project of projects.filter(item => item.editorialStatus === 'published')) {
    const row = page.locator(`#project-${project.slug}`);
    await expect(row.getByText(project.subtitle, { exact: true })).toBeVisible();
    await row.getByRole('button', { name: `Details: ${project.title}` }).click();
    await expect(row.getByRole('heading', { name: 'Tech stack' })).toBeVisible();
    await expect(row, project.slug).toBeInViewport({ ratio: 1 });
    const coverShare = await row.evaluate(element => {
      const cover = element.querySelector('.project-row-cover')!.getBoundingClientRect().width;
      const summary = element.querySelector('.project-row-summary')!.getBoundingClientRect().width;
      return cover / (cover + summary);
    });
    expect(coverShare, project.slug).toBeCloseTo(0.3, 2);
    await page.keyboard.press('Escape');
    await expect(row).toHaveAttribute('data-expanded', 'false');
  }
});

test('experience accordions keep text contained and selected work below them', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  await expect(page.locator('.playful-experience')).toHaveAttribute('data-ready', 'true');
  const details = page.locator('.experience-details');
  await expect(details.first()).toHaveAttribute('open', '');
  await details.first().locator('summary').click();
  await expect(page.locator('.experience-details[open]')).toHaveCount(0);
  for (const width of [320, 393, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (let index = 0; index < await details.count(); index++) {
      const accordion = details.nth(index);
      await accordion.locator('summary').click();
      await expect(accordion).toHaveAttribute('open', '');
      await expect(page.locator('.experience-details[open]')).toHaveCount(1);
      const geometry = await page.evaluate(() => {
        const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
        const experience = box('#internships');
        const work = box('.work-intro');
        const heading = box('.work-intro h2');
        const open = box('.experience-details[open]');
        const body = box('.experience-details[open] .experience-body');
        const title = box('.experience-details[open] h3');
        const toggle = box('.experience-details[open] .details-toggle');
        return {
          workBelowExperience: work.top >= experience.bottom - 1,
          headingInsideWork: heading.top >= work.top && heading.bottom <= work.bottom + 1,
          bodyInsideAccordion: body.top >= open.top && body.bottom <= open.bottom + 1,
          toggleOutsideText: toggle.left >= title.right,
          noOverflow: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
        };
      });
      expect(Object.values(geometry), `Accordion ${index} at ${width}px: ${JSON.stringify(geometry)}`).not.toContain(false);
    }
    await details.last().locator('summary').click();
    await expect(page.locator('.experience-details[open]')).toHaveCount(0);
  }
  await details.first().locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(details.first()).toHaveAttribute('open', '');
});

test('research findings assemble in place and retain their caveats', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: isMobile ? 'reduce' : 'no-preference' });
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  const cards = page.locator('#research .research-project-card');
  await expect(cards).toHaveCount(2);
  await cards.first().scrollIntoViewIfNeeded();
  const scrap = page.locator('#research-scrap');
  const toggle = scrap.getByRole('button', { name: 'Findings: SCRAP' });
  if (isMobile) {
    await toggle.tap();
  } else {
    await scrap.hover();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  }
  await expect(scrap.locator('.showcase-cover')).toHaveCSS('opacity', '0');
  await expect(scrap.locator('.showcase-details > :last-child')).toHaveCSS('opacity', '1');
  await expect(scrap.getByText('In a 12-question SQuAD v1.1 pilot', { exact: false })).toBeVisible();
  await expect(scrap.getByText('This improvement used 2.95×', { exact: false })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(scrap.locator('.showcase-cover')).toHaveCSS('opacity', '1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
});

test('six capability tiles have the requested labels and remain separate at every width', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const tiles = page.locator('.hero-visual__skill');
  await expect(tiles).toHaveCount(6);
  await expect(page.locator('.hero-visual__skill-label')).toHaveText(['MERN', 'AI / ML', 'Blockchain', 'Web3', 'Research', 'Problem Solving']);
  for (const width of [320, 393, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect.poll(async () => tiles.evaluateAll(elements => {
      const boxes = elements.map(element => element.getBoundingClientRect());
      const viewport = document.documentElement.clientWidth;
      return boxes.every((box, index) => box.width > 0 && box.left >= -1 && box.right <= viewport + 1
        && boxes.slice(index + 1).every(other => Math.min(box.right, other.right) - Math.max(box.left, other.left) <= 1
          || Math.min(box.bottom, other.bottom) - Math.max(box.top, other.top) <= 1));
    }), { message: `Skill tiles must remain separate inside the ${width}px viewport` }).toBe(true);
  }
});

test('primary navigation retains order and reaches the requested section', async ({ page, isMobile }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Rahul');
  if (isMobile) await page.getByText('Explore', { exact: true }).click();
  const primary = page.getByRole('navigation', { name: 'Primary' }).filter({ visible: true });
  await expect(primary.getByRole('link')).toHaveText(isMobile ? [...navLabels, 'Let’s connect'] : navLabels);
  for (const [index, label] of ['Research', 'Home', 'Research'].entries()) {
    if (isMobile && index > 0) await page.getByText('Explore', { exact: true }).click();
    await primary.getByRole('link', { name: label, exact: true }).click();
    const id = label.toLowerCase();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
  if (isMobile) await page.getByText('Explore', { exact: true }).click();
  await page.getByRole('link', { name: 'Let’s connect', exact: true }).click();
  await expect(page).toHaveURL(/#contact$/);
  const contact = page.locator('#contact');
  await expect(contact.getByRole('heading', { name: /Let’s talk/ })).toBeInViewport({ ratio: 1 });
  await expect(contact.getByRole('link', { name: /@gmail\.com/ })).toBeInViewport({ ratio: 1 });
  await expect(contact.getByRole('link', { name: 'LinkedIn' })).toBeInViewport({ ratio: 1 });
  await expect(contact).toBeFocused();
  if (isMobile) await expect(page.locator('.mobile-nav')).not.toHaveAttribute('open', '');
  await page.goto('/#research');
  await expect(page.locator('#research')).toBeInViewport();
  const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
  expect(noOverflow).toBe(true);
});

test('contact content fits after a jump on a short screen without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 400 } });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await page.getByText('Explore', { exact: true }).click();
    await page.getByRole('link', { name: 'Let’s connect', exact: true }).click();
    await expect(page).toHaveURL(/#contact$/);
    const contact = page.locator('#contact');
    await expect(contact.getByRole('heading', { name: /Let’s talk/ })).toBeInViewport({ ratio: 1 });
    for (const link of await contact.getByRole('link').all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
    }
    const email = contact.getByRole('link', { name: /@gmail\.com/ });
    const linkedIn = contact.getByRole('link', { name: 'LinkedIn' });
    await expect(email).toHaveAttribute('href', /^mailto:/);
    await expect(linkedIn).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\//);
    await email.click({ trial: true });
    await linkedIn.click({ trial: true });
  } finally {
    await context.close();
  }
});

test('published case studies have crawlable links, unique metadata and direct entry', async ({ page, request }) => {
  const path = '/projects/aarambh/';
  const response = await request.get(path, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain('<title>Aarambh Case Study | Rahul Yadav</title>');
  expect(html).toMatch(/<link rel="canonical" href="https?:\/\/[^"]+\/projects\/aarambh\/"\/>/);
  expect(html).toContain('"@type":"Article"');

  await page.goto('/');
  const projectLink = page.locator('#project-aarambh').getByRole('link', { name: 'Aarambh' });
  await expect(projectLink).toHaveAttribute('href', path);
  await projectLink.click();
  await expect(page).toHaveURL(/\/projects\/aarambh\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Aarambh' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Architecture' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to portfolio projects' }).click();
  await expect(page).toHaveURL(/#project-aarambh$/);
  await expect(page.locator('#project-aarambh')).toBeInViewport();
});

test('résumé choices change the real download and restore focus on dismissal', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('link', { name: 'Resume', exact: true }).first();
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const general = dialog.getByRole('radio', { name: /General Software Engineering/ });
  await expect(general).toBeChecked();
  await dialog.getByRole('radio', { name: /Blockchain Development/ }).check();
  await expect(dialog.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('href', '/resumes/rahul-yadav-blockchain.pdf');
  const downloadPromise = page.waitForEvent('download');
  await dialog.getByRole('link', { name: 'Download PDF' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('Rahul-Yadav-Blockchain.pdf');
  expect(await download.failure()).toBeNull();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(general).toBeChecked();
});

test('résumé dialog has a contained keyboard sequence and no serious axe violations', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  await expect(page.locator('.playful-experience')).toHaveAttribute('data-ready', 'true');
  await page.getByRole('link', { name: 'Resume', exact: true }).first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  for (let index = 0; index < 10; index += 1) {
    await page.keyboard.press('Tab');
    const focusInside = await dialog.evaluate((element) => element.contains(document.activeElement));
    expect(focusInside).toBe(true);
  }
  await dialog.getByRole('button', { name: 'Close Resume selector' }).focus();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('link', { name: 'Download PDF' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Close Resume selector' })).toBeFocused();
  const results = await new AxeBuilder({ page }).include('dialog[open]').analyze();
  expect(results.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact ?? ''))).toEqual([]);
});

test('reduced motion keeps the portrait static and avoids loading 3D assets', async ({ page }) => {
  const modelRequests: string[] = [];
  page.on('request', request => { if (request.url().includes('.glb')) modelRequests.push(request.url()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.hero-visual')).toHaveAttribute('data-reduced-motion', 'true');
  await expect(page.getByRole('button', { name: 'Pause animation', exact: true })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Resume', exact: true }).first()).toBeVisible();
  await expect(page.locator('img[src*="avatar-poster"]')).toBeVisible();
  await expect(page.locator('.hero-visual canvas')).toHaveCount(0);
  expect(modelRequests).toEqual([]);
});

test('3D enhancement preserves the portrait and never blocks the résumé', async ({ page }) => {
  const modelRequests: string[] = [];
  page.on('request', request => { if (request.url().includes('.glb')) modelRequests.push(request.url()); });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('.hero-visual')).toHaveAttribute('data-reduced-motion', 'false');
  const portrait = page.locator('img[src*="avatar-poster"]');
  await expect(portrait).toBeVisible();
  const originalSource = await portrait.getAttribute('src');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Rahul');
  await page.getByRole('link', { name: 'Resume', exact: true }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(portrait).toBeVisible();
  await expect(portrait).toHaveAttribute('src', originalSource!);
  expect(await page.locator('.hero-visual canvas').count()).toBeLessThanOrEqual(1);
  const pause = page.getByRole('button', { name: 'Pause animation', exact: true });
  if (await pause.count()) {
    await pause.click();
    const resume = page.getByRole('button', { name: 'Resume animation', exact: true });
    await expect(resume).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.hero-visual')).toHaveAttribute('data-active', 'false');
    await resume.click();
  }
  await page.locator('#skills').scrollIntoViewIfNeeded();
  await expect(page.locator('.hero-visual')).toHaveAttribute('data-active', 'false');
  // The full-body companion has its own model; the portrait stays independent.
  expect(modelRequests.every(url => url.includes('/models/orbit-robot.glb'))).toBe(true);
});

test('native scrolling advances progress and reveals the requested work', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const progress = page.locator('.scroll-progress');
  await expect(progress).toHaveCount(1);
  await expect(progress).toHaveAttribute('data-motion', 'true');
  await expect(page.locator('#main')).toHaveJSProperty('inert', false);
  const initialScroll = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 650);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(initialScroll);
  await expect.poll(() => progress.evaluate(element => Number((element as HTMLElement).style.getPropertyValue('--scroll-progress')))).toBeGreaterThan(0);

  const project = page.locator('#full-stack .project-card').first();
  await project.scrollIntoViewIfNeeded();
  await expect(project).toHaveClass(/is-revealed/);
  await expect(project.getByRole('heading')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
});

test('switching reduced motion on exposes all previously pending content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('.scroll-progress')).toHaveAttribute('data-motion', 'true');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.hero-visual')).toHaveAttribute('data-reduced-motion', 'true');
  await expect(page.locator('.scroll-progress')).toHaveAttribute('data-motion', 'false');
  await expect(page.locator('.motion-pending:not(.is-revealed)')).toHaveCount(0);
  const researchHeading = page.locator('#research h2');
  await researchHeading.scrollIntoViewIfNeeded();
  await expect(researchHeading).toBeVisible();
});

test('landing semantics have no serious accessibility violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact ?? ''))).toEqual([]);
});

test('core navigation and PDFs remain available without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Rahul');
    await expect(page.locator('img[src*="avatar-poster"]')).toBeVisible();
    const researchHeading = page.locator('#research h2');
    await researchHeading.scrollIntoViewIfNeeded();
    await expect(researchHeading).toBeVisible();
    expect(await researchHeading.evaluate(element => Number(getComputedStyle(element).opacity))).toBe(1);
    const project = page.locator('#project-researchbuddy');
    await expect(project.getByRole('heading', { name: 'Tech stack' })).toBeVisible();
    await expect(project.getByRole('link', { name: 'Source code' })).toBeVisible();
    await project.getByRole('link', { name: 'ResearchBuddy', exact: true }).click();
    await expect(page).toHaveURL(/\/projects\/researchbuddy\/$/);
    await expect(page.getByRole('heading', { name: 'Engineering decisions' })).toBeVisible();
    await page.getByRole('link', { name: 'Back to portfolio projects' }).click();
    await page.getByRole('link', { name: 'Resume', exact: true }).first().click();
    await expect(page).toHaveURL(/\/resume\/?$/);
    const pdfs = page.locator('a[href^="/resumes/"]');
    expect(await pdfs.count()).toBeGreaterThanOrEqual(4);
    const href = await pdfs.first().getAttribute('href');
    const response = await context.request.get(href!);
    expect(response.status()).toBe(200);
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  } finally {
    await context.close();
  }
});

test('unknown project routes return an actual 404', async ({ page }) => {
  const response = await page.goto('/projects/not-a-published-project');
  expect(response?.status()).toBe(404);
});
