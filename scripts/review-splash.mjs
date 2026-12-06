import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch({ channel: 'chrome' });
await mkdir('.qa/rahulverse', { recursive: true });
try {
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 393, 852], ['small-mobile', 320, 700]]) {
    const page = await browser.newPage({ viewport: { width, height }, isMobile: width < 700, hasTouch: width < 700 });
    // Freeze this QA page's timers and CSS timeline to inspect the two-second intro.
    await page.clock.install({ time: new Date('2026-12-03T12:00:00Z') });
    await page.clock.pauseAt(new Date('2026-12-03T12:00:01Z'));
    await page.goto(process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:3000', { waitUntil: 'domcontentloaded' });
    await page.locator('.rahulverse-splash').evaluate(element => {
      element.getAnimations({ subtree: true }).forEach(animation => { animation.pause(); animation.currentTime = 900; });
    });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `.qa/rahulverse/${name}.png` });
    console.log(JSON.stringify(await page.locator('.rahulverse-splash').evaluate(element => {
      const title = element.querySelector('.rahulverse-title');
      const bounds = title.getBoundingClientRect();
      return { width: document.documentElement.clientWidth, titleWidth: bounds.width, fits: bounds.left >= 0 && bounds.right <= document.documentElement.clientWidth, font: getComputedStyle(title).fontFamily };
    })));
    await page.close();
  }
} finally { await browser.close(); }
