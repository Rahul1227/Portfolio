import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const output = resolve(process.argv[2] ?? 'out');
const policyTag = /<meta http-equiv="Content-Security-Policy" content="[^"]*">/i;
const headStart = /<head\b[^>]*>(?:\s*<meta\s+charset="[^"]+"\s*\/?>)?/i;

async function hardenPage(file) {
  const html = (await readFile(file, 'utf8')).replace(policyTag, '');
  if (!headStart.test(html)) throw new Error(`Missing document head in ${file}`);

  // Next emits hydration data as inline scripts. Pin the exact emitted text;
  // the HTML parser normalizes CRLF and CR before the browser hashes it.
  const hashes = new Set();
  for (const [, attributes, source] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/(?:^|\s)src\s*=/i.test(attributes) || !source.trim()) continue;
    const hash = createHash('sha256').update(source.replace(/\r\n?/g, '\n')).digest('base64');
    hashes.add(`'sha256-${hash}'`);
  }

  const policy = [
    "default-src 'none'",
    ["script-src 'self'", ...hashes].join(' '),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "media-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "worker-src 'none'",
  ].join('; ');
  await writeFile(file, html.replace(headStart, `$&<meta http-equiv="Content-Security-Policy" content="${policy}">`));
}

const entries = await readdir(output, { recursive: true, withFileTypes: true });
const pages = entries.filter(entry => entry.isFile() && entry.name.endsWith('.html'));
if (pages.length === 0) throw new Error(`No static HTML found in ${output}`);
await Promise.all(pages.map(page => hardenPage(join(page.parentPath, page.name))));
