import { expect, test } from '@playwright/test';

test('magnetic buttons and card light respond without a cursor circle or pause controls', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Touch devices keep their native pointer behavior.');
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  const resume = page.locator('.hero-actions').getByRole('link', { name: 'Resume', exact: true });
  const bounds = (await resume.boundingBox())!;
  await page.mouse.move(bounds.x + bounds.width - 12, bounds.y + bounds.height / 2);
  await expect(page.locator('.cursor-orbit')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Pause animation|Pause playful effects/ })).toHaveCount(0);
  await expect.poll(() => resume.evaluate(element => (element as HTMLElement).style.translate)).not.toBe('');
  await resume.click();
  await expect(page.getByRole('dialog', { name: 'Resume', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  const card = page.locator('#full-stack .project-card').first();
  await card.scrollIntoViewIfNeeded();
  await card.hover();
  await expect(card).toHaveAttribute('data-pointer-lit', 'true');
  await expect.poll(() => card.evaluate(element => (element as HTMLElement).style.getPropertyValue('--pointer-x'))).not.toBe('');
  await page.mouse.move(2, 150);
  await expect(card).not.toHaveAttribute('data-pointer-lit');
});

test('orbit bot follows scrolling and stays clear of navigation and page edges', async ({ page, isMobile }) => {
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  const root = page.locator('.playful-experience');
  const bot = page.getByRole('button', { name: 'Say hello to the orbit bot' });
  await expect(bot).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
  await expect(bot).toBeVisible();
  const initial = await bot.boundingBox();
  await page.locator('#education').scrollIntoViewIfNeeded();
  await expect.poll(async () => Math.abs((await bot.boundingBox())!.y - initial!.y)).toBeGreaterThan(isMobile ? 1 : 30);
  await bot.click();
  await expect(bot).toBeVisible();
  await expect(root).toHaveAttribute('data-motion', 'true');
  const geometry = await bot.evaluate(element => {
    const box = element.getBoundingClientRect();
    const nav = document.querySelector('.floating-nav:not(.desktop-nav)');
    const navBox = nav && getComputedStyle(nav).display !== 'none' ? nav.getBoundingClientRect() : null;
    return {
      inside: box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.bottom <= innerHeight,
      clearOfNav: !navBox || box.right <= navBox.left || box.left >= navBox.right || box.top >= navBox.bottom || box.bottom <= navBox.top,
      noOverflow: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    };
  });
  expect(geometry).toEqual({ inside: true, clearOfNav: true, noOverflow: true });
});

test('the cute bot is visible immediately and its eyes and greetings react to activity', async ({ page, isMobile }) => {
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  const root = page.locator('.playful-experience');
  await expect(page.getByRole('button', { name: 'Say hello to the orbit bot' })).toBeVisible();
  await expect(page.locator('.orbit-buddy__eyes')).toBeVisible();
  await expect(page.locator('.orbit-buddy canvas')).toHaveCount(0);
  if (!isMobile) {
    await page.mouse.move(400, 200);
    await expect.poll(() => root.evaluate(element => (element as HTMLElement).style.getPropertyValue('--look-x'))).not.toBe('0px');
  }
  await page.locator('#internships').scrollIntoViewIfNeeded();
  await expect(page.locator('.experience-details').first()).toHaveAttribute('open', '');
  await page.locator('#internships summary').nth(1).click();
  await expect(root).toHaveAttribute('data-reaction', 'Yes');
  await page.getByRole('button', { name: 'Say hello to the orbit bot' }).click();
  await expect(root).toHaveAttribute('data-reaction', 'Wave');
  await page.getByRole('button', { name: 'Say hello to the orbit bot' }).click();
  await expect(root).toHaveAttribute('data-reaction', 'Jump');
  await page.getByRole('button', { name: 'Say hello to the orbit bot' }).click();
  await expect(root).toHaveAttribute('data-reaction', 'Dance');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(root).toHaveAttribute('data-motion', 'false');
  await expect(page.getByRole('button', { name: 'Say hello to the orbit bot' })).toBeVisible();
  await expect(page.locator('.orbit-buddy canvas')).toHaveCount(0);
});

test('bot lies down after two idle seconds, wakes on scroll, and sweats after three fast seconds', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  const root = page.locator('.playful-experience');
  await expect(root).toHaveAttribute('data-ready', 'true');
  await page.evaluate(() => window.scrollTo({ top: 100, behavior: 'instant' }));
  await expect(root).toHaveAttribute('data-state', 'sleeping', { timeout: 4500 });
  await expect(page.locator('.orbit-buddy__pose')).toHaveCSS('transition-duration', '1s');
  const angle = () => page.locator('.orbit-buddy__pose').evaluate(element => {
    const matrix = new DOMMatrix(getComputedStyle(element).transform);
    return Math.abs(Math.atan2(matrix.b, matrix.a) * 180 / Math.PI);
  });
  await expect.poll(angle).toBeGreaterThan(70);
  await expect(page.locator('.orbit-buddy__sleep-eyes')).toHaveCSS('opacity', '1');
  await page.evaluate(() => window.scrollTo({ top: 200, behavior: 'instant' }));
  await expect(root).toHaveAttribute('data-state', 'awake');
  await expect(root).toHaveAttribute('data-reaction', 'Jump');
  const result = await page.evaluate(async () => {
    const bot = document.querySelector<HTMLElement>('.playful-experience')!;
    const start = performance.now();
    let sweatAt: number | null = null;
    for (let step = 0; step < 45; step++) {
      window.scrollTo({ top: step % 2 ? 900 : 400, behavior: 'instant' });
      await new Promise(resolve => setTimeout(resolve, 90));
      if (bot.dataset.sweating === 'true' && sweatAt === null) sweatAt = performance.now() - start;
    }
    return { sweatAt, sweating: bot.dataset.sweating };
  });
  expect(result.sweatAt).not.toBeNull();
  expect(result.sweatAt!).toBeGreaterThanOrEqual(3000);
  expect(result.sweating).toBe('true');
});

test('reduced motion keeps the little bot static and content and Resume usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.playful-experience')).toHaveAttribute('data-motion', 'false');
  await expect(page.locator('.rahulverse-splash')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Say hello to the orbit bot' })).toBeVisible();
  await page.locator('.hero-actions').getByRole('link', { name: 'Resume', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Resume', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.experience-details').first()).toHaveAttribute('open', '');
});
