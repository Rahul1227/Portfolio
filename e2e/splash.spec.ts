import { expect, test, type Page } from '@playwright/test';

// Verify the requested boot sound in a browser that permits audio autoplay.
test.use({ launchOptions: { args: ['--autoplay-policy=no-user-gesture-required'] } });

async function holdIntro(page: Page) {
  // Pause JS and CSS so assertions cannot race the two-second dismissal.
  await page.clock.install({ time: new Date('2026-12-03T12:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-03T12:00:01Z'));
  await page.addInitScript(() => {
    document.addEventListener('animationstart', event => {
      if (!(event as AnimationEvent).animationName.startsWith('rahulverse-exit')) return;
      (event.target as HTMLElement).getAnimations().forEach(animation => { animation.pause(); animation.currentTime = 500; });
    });
  });
}

test('Rahulverse intro lasts two seconds and releases the website', async ({ page }) => {
  // Observe the brief intro in-page so slow test commands cannot miss it.
  await page.addInitScript(() => {
    const probe = { startedAt: 0, elapsed: 0, duration: '', invitation: '', inert: false };
    Object.assign(window, { __introProbe: probe });
    document.addEventListener('animationstart', event => {
      if (!(event as AnimationEvent).animationName.startsWith('rahulverse-exit')) return;
      const animation = (event.target as HTMLElement).getAnimations().find(item => item instanceof CSSAnimation && item.animationName.startsWith('rahulverse-exit'));
      // Animation events can reach JS late when the main thread is busy.
      const elapsed = typeof animation?.currentTime === 'number' ? animation.currentTime : (event as AnimationEvent).elapsedTime * 1000;
      probe.startedAt = performance.now() - elapsed;
      probe.duration = getComputedStyle(event.target as Element).animationDuration;
      probe.invitation = document.getElementById('rahulverse-description')?.textContent || '';
    });
    const observer = new MutationObserver(() => {
      if (document.getElementById('main')?.inert) probe.inert = true;
      if (probe.startedAt && !document.querySelector('.rahulverse-splash')) {
        probe.elapsed = performance.now() - probe.startedAt;
        observer.disconnect();
      }
    });
    observer.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['inert'] });
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const readProbe = () => page.evaluate(() => (window as unknown as { __introProbe: { elapsed: number; duration: string; invitation: string; inert: boolean } }).__introProbe);
  await expect.poll(async () => (await readProbe()).elapsed).toBeGreaterThan(0);
  const probe = await readProbe();
  expect(probe.duration).toBe('2s');
  expect(probe.invitation).toBe('Be ready to enter');
  expect(probe.inert).toBe(true);
  expect(probe.elapsed).toBeGreaterThanOrEqual(1800);
  expect(probe.elapsed).toBeLessThan(5000);
  await expect(page.locator('#main')).toHaveJSProperty('inert', false);
  await expect(page.locator('html')).not.toHaveClass(/rahulverse-entering/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Rahul');
});

test('intro can be skipped immediately with Escape', async ({ page }) => {
  await holdIntro(page);
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('dialog', { name: 'RAHULVERSE' })).toBeVisible();
  await expect(page.locator('html')).toHaveClass(/rahulverse-entering/);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'RAHULVERSE' })).toHaveCount(0);
  await expect(page.locator('#main')).toHaveJSProperty('inert', false);
});

test('Skip intro responds to a pointer without waiting for the countdown', async ({ page }) => {
  // Hold the brief intro midway so automation latency cannot consume its lifespan.
  // The separate real-time test above checks the actual two-second dismissal.
  await holdIntro(page);
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveClass(/rahulverse-entering/);
  const bounds = await page.getByRole('button', { name: /Skip intro/ }).boundingBox();
  expect(bounds).not.toBeNull();
  await page.mouse.click(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 2);
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  await expect(page.locator('#main')).toHaveJSProperty('inert', false);
});

test('reduced motion removes glitch layers while preserving the two-second intro', async ({ page }) => {
  await holdIntro(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const splash = page.getByRole('dialog', { name: 'RAHULVERSE' });
  await expect(splash).toBeVisible();
  await expect(splash).toHaveCSS('animation-duration', '2s');
  expect(await page.locator('.rahulverse-title').evaluate(element => getComputedStyle(element, '::before').display)).toBe('none');
  await page.clock.runFor(2000);
  await expect(splash).toBeHidden({ timeout: 4000 });
  await expect(page.locator('#main')).toHaveJSProperty('inert', false);
});

test('no-JavaScript visitors reach the portfolio without an intro barrier', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('.rahulverse-splash')).toBeHidden();
    await page.getByRole('link', { name: 'Resume', exact: true }).first().click();
    await expect(page).toHaveURL(/\/resume\/?$/);
  } finally { await context.close(); }
});

test('an expired intro never blocks the page when hydration arrives late', async ({ page }) => {
  let releaseScripts!: () => void;
  const scriptsReady = new Promise<void>(resolve => { releaseScripts = resolve; });
  await page.route('**/_next/static/**/*.js', async route => {
    await scriptsReady;
    await route.continue();
  });
  try {
    await page.goto('/', { waitUntil: 'commit' });
    await expect(page.locator('.rahulverse-splash')).toBeHidden();
    const resume = page.locator('.hero-actions').getByRole('link', { name: 'Resume', exact: true });
    await resume.focus();
    await page.evaluate(() => {
      const main = document.getElementById('main')!;
      Object.assign(window, { __lateIntroBlocked: false });
      new MutationObserver(records => {
        if (records.some(record => record.oldValue === '' || main.hasAttribute('inert'))) {
          Object.assign(window, { __lateIntroBlocked: true });
        }
      }).observe(main, { attributes: true, attributeOldValue: true, attributeFilter: ['inert'] });
    });
    releaseScripts();
    await expect(page.locator('.playful-experience')).toHaveAttribute('data-ready', 'true');
    await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
    expect(await page.evaluate(() => (window as unknown as { __lateIntroBlocked: boolean }).__lateIntroBlocked)).toBe(false);
    await expect(resume).toBeFocused();
    await resume.click();
    await expect(page.getByRole('dialog', { name: 'Resume', exact: true })).toBeVisible();
  } finally {
    releaseScripts();
  }
});

test('sound uses the local synth and closes its context when the intro ends', async ({ page }) => {
  await page.addInitScript(() => {
    const probe = { tones: 0, closed: 0 };
    Object.assign(window, { __introAudio: probe });
    const start = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (...args: Parameters<typeof start>) { probe.tones += 1; return start.apply(this, args); };
    const close = AudioContext.prototype.close;
    AudioContext.prototype.close = function () { probe.closed += 1; return close.call(this); };
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect.poll(() => page.evaluate(() => (window as unknown as { __introAudio: { tones: number } }).__introAudio.tones)).toBeGreaterThan(0);
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0, { timeout: 4000 });
  await expect.poll(() => page.evaluate(() => (window as unknown as { __introAudio: { closed: number } }).__introAudio.closed)).toBeGreaterThan(0);
});
