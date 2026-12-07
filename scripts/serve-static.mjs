import { createReadStream } from 'node:fs';
import { access, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import hosting from '../vercel.json' with { type: 'json' };

const root = fileURLToPath(new URL('../out/', import.meta.url));
const port = Number(process.argv[2] ?? process.env.PORT ?? 3000);
const headers = Object.fromEntries(hosting.headers[0].headers.map(({ key, value }) => [key, value]));
const contentTypes = {
  '.avif': 'image/avif', '.css': 'text/css; charset=utf-8', '.gif': 'image/gif',
  '.glb': 'model/gltf-binary', '.html': 'text/html; charset=utf-8', '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.mp4': 'video/mp4', '.pdf': 'application/pdf',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8',
  '.vtt': 'text/vtt; charset=utf-8', '.webm': 'video/webm', '.webp': 'image/webp',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8',
};

await access(join(root, 'index.html')).catch(() => {
  throw new Error('Static export missing. Run npm run build first.');
});

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { ...headers, Allow: 'GET, HEAD' }).end();
    return;
  }

  try {
    if (!request.url?.startsWith('/') || request.url.startsWith('//') || request.url.includes('\\')) {
      response.writeHead(400, headers).end();
      return;
    }
    const url = new URL(request.url, 'http://127.0.0.1');
    const pathname = decodeURIComponent(url.pathname);
    if (/[\\:\u0000]/.test(pathname) || pathname.split('/').some(segment => segment === '..' || segment === '.')) {
      response.writeHead(400, headers).end();
      return;
    }

    let file = join(root, pathname);
    let info = await stat(file).catch(() => null);
    if (info?.isDirectory()) {
      file = join(file, 'index.html');
      info = await stat(file).catch(() => null);
      if (!url.pathname.endsWith('/') && info?.isFile()) {
        response.writeHead(308, { ...headers, Location: `${url.pathname}/${url.search}` }).end();
        return;
      }
    }

    const found = Boolean(info?.isFile());
    if (!found) file = join(root, '404.html');
    response.writeHead(found ? 200 : 404, {
      ...headers,
      'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream',
    });
    if (request.method === 'HEAD') response.end();
    else await pipeline(createReadStream(file), response);
  } catch (error) {
    if (response.headersSent) response.destroy();
    else response.writeHead(error instanceof URIError ? 400 : 500, headers).end();
  }
});

server.listen(port, '127.0.0.1', () => console.log(`Static portfolio preview at http://127.0.0.1:${port}`));
