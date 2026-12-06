import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';
import os from 'node:os';

const origin = process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:3100';
const response = await fetch(origin);
if (!response.ok) throw new Error(`Audit target returned HTTP ${response.status}. Start npm run preview first.`);
const html = await response.text();
if (/next-devtools|react-dom-client_development|browser_dev_hmr|webpack-hmr/.test(html)) {
  throw new Error('Refusing to audit a development build. Run npm run preview and audit http://127.0.0.1:3100.');
}
const noindex = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
if (noindex) console.warn('This build is noindex. Local/preview SEO indexing audits should fail; configure the public HTTPS origin before a production deployment.');
const routes = process.env.PORTFOLIO_AUDIT_ROUTES?.split(',') || ['/', '/resume'];
const runs = Number(process.env.PORTFOLIO_AUDIT_RUNS || 3);
if (!Number.isInteger(runs) || runs < 1 || runs > 10) throw new Error('PORTFOLIO_AUDIT_RUNS must be an integer from 1 to 10.');
const directory = '.qa/lighthouse';
const reports = [];
await mkdir(directory, { recursive: true });
for (const route of routes) {
  for (let run = 1; run <= runs; run++) {
    const chrome = await launch({ chromeFlags: ['--headless=new', '--disable-dev-shm-usage'] });
    try {
      const result = await lighthouse(`${origin}${route}`, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], formFactor: 'mobile' });
      if (!result?.lhr) throw new Error('No Lighthouse report returned.');
      const report = result.lhr;
      if (report.runtimeError) throw new Error(`Lighthouse failed: ${report.runtimeError.message || report.runtimeError.code}`);
      const label = route === '/' ? 'home' : route.replaceAll('/', '-').slice(1);
      await writeFile(`${directory}/${label}-${run}.json`, JSON.stringify(report));
      const scores = Object.fromEntries(Object.entries(report.categories).map(([key, category]) => [key, Math.round(category.score * 100)]));
      const metrics = { lcpMs: report.audits['largest-contentful-paint'].numericValue, cls: report.audits['cumulative-layout-shift'].numericValue, tbtMs: report.audits['total-blocking-time'].numericValue };
      reports.push({ route, run, scores, metrics, lighthouseVersion: report.lighthouseVersion, environment: report.environment, runtimeError: report.runtimeError, auditsBelowTarget: Object.entries(report.audits).filter(([, audit]) => typeof audit.score === 'number' && audit.score < 0.9 && audit.scoreDisplayMode !== 'informative').map(([id, audit]) => ({ id, title: audit.title, displayValue: audit.displayValue })) });
      await writeFile(`${directory}/summary.json`, JSON.stringify({ generatedAt: new Date().toISOString(), origin, noindex, host: { platform: os.platform(), cpus: os.cpus()[0]?.model, memoryGB: Math.round(os.totalmem() / 1024 ** 3) }, note: 'Production build, fresh Chrome per run, Lighthouse default mobile simulation. No field INP claim. Local noindex is intentional.', reports }, null, 2));
      console.log(JSON.stringify({ route, run, scores, metrics }));
    } finally { await chrome.kill(); }
  }
}
