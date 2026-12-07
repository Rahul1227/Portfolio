import { expect, test } from '@playwright/test';

test('static documents enforce script hashes and hydrate without policy violations', async ({ page }) => {
  const violations: string[] = [];
  page.on('console', message => {
    if (/violates the following Content Security Policy/i.test(message.text())) {
      violations.push(message.text());
    }
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const path of ['/', '/resume/', '/projects/aarambh/']) {
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);
    expect(response?.headers()['x-content-type-options']).toBe('nosniff');
    expect(response?.headers()['x-frame-options']).toBe('DENY');
    expect(response?.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
    const policy = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    const scriptPolicy = policy?.split('; ').find(directive => directive.startsWith('script-src '));
    expect(scriptPolicy).toMatch(/^script-src 'self'(?: 'sha256-[\w+/=]+')+$/);
    await expect(page.locator('.playful-experience')).toHaveAttribute('data-ready', 'true');
  }

  expect(violations).toEqual([]);
});
