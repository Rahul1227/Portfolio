import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const origin = process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:3100';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const directory = '.qa/studio';
await mkdir(directory, { recursive: true });
const results = [];
try {
  for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 393, 852], ['small-mobile', 320, 780]]) {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: width < 768, hasTouch: width < 768 });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${directory}/${name}-hero.png` });
    const hero = await page.locator('.hero-visual').evaluate(element => ({ active: element.dataset.active, reducedMotion: element.dataset.reducedMotion, canvas: element.querySelectorAll('canvas').length }));
    await page.locator('#disciplines .section-heading').scrollIntoViewIfNeeded();
    await expect(page.locator('#disciplines .section-heading')).toHaveCSS('opacity', '1');
    await page.screenshot({ path: `${directory}/${name}-disciplines.png` });
    await page.locator('#full-stack .project-card').first().scrollIntoViewIfNeeded();
    await expect(page.locator('#full-stack .project-card').first()).toHaveCSS('opacity', '1');
    await page.screenshot({ path: `${directory}/${name}-work.png` });
    const state = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      documentWidth: document.documentElement.scrollWidth,
      overflowing: [...document.querySelectorAll('main *')].filter(element => {
        const bounds = element.getBoundingClientRect();
        return bounds.width > 0 && (bounds.right > document.documentElement.clientWidth + 1 || bounds.left < -1) && getComputedStyle(element).position !== 'absolute';
      }).slice(0, 12).map(element => element.className),
      offscreenHeroActive: document.querySelector('.hero-visual')?.getAttribute('data-active'),
    }));
    results.push({ name, hero, ...state, errors });
    await context.close();
  }
  await writeFile(`${directory}/review.json`, JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
} finally { await browser.close(); }
