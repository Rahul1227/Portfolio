import assert from 'node:assert/strict';
import test from 'node:test';
import { siteOrigin, isIndexableSite } from '../src/lib/site.ts';

test('canonical origin and indexing policy agree across local, production, and preview builds', (context) => {
  const keys = ['NODE_ENV', 'NEXT_PUBLIC_SITE_URL', 'VERCEL_ENV', 'VERCEL_PROJECT_PRODUCTION_URL'];
  const original = Object.fromEntries(keys.map(key => [key, process.env[key]]));
  context.after(() => {
    for (const key of keys) {
      if (original[key] === undefined) delete process.env[key];
      else process.env[key] = original[key];
    }
  });
  process.env.NODE_ENV = 'production';
  process.env.NEXT_PUBLIC_SITE_URL = 'http://localhost:3000';
  process.env.VERCEL_ENV = 'production';
  process.env.VERCEL_PROJECT_PRODUCTION_URL = 'portfolio.example.com';
  assert.equal(isIndexableSite(), false);

  process.env.NEXT_PUBLIC_SITE_URL = 'https://www.example.com/projects/aarambh';
  assert.equal(siteOrigin(), 'https://www.example.com');
  assert.equal(isIndexableSite(), true);

  process.env.VERCEL_ENV = 'preview';
  assert.equal(isIndexableSite(), false);

  process.env.VERCEL_ENV = 'production';
  process.env.NEXT_PUBLIC_SITE_URL = '';
  assert.equal(siteOrigin(), 'https://portfolio.example.com');
  assert.equal(isIndexableSite(), true);

  for (const origin of ['http://[::1]:3000', 'https://127.0.0.1', 'https://preview.localhost', 'https://portfolio.local', 'javascript:alert(1)', 'invalid-url']) {
    process.env.NEXT_PUBLIC_SITE_URL = origin;
    assert.equal(isIndexableSite(), false, origin);
  }
  process.env.NEXT_PUBLIC_SITE_URL = 'https://www.example.com';
  process.env.NODE_ENV = 'development';
  assert.equal(isIndexableSite(), false);
});
