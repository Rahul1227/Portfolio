import { mkdir, readdir, rename } from 'node:fs/promises';
import { join } from 'node:path';

const projectsDirectory = 'out/projects';

// Next exports route handlers as files without extensions. Pages serves each
// redirect as HTML when the same route has a directory index.
for (const entry of await readdir(projectsDirectory, { withFileTypes: true })) {
  if (!entry.isFile()) continue;

  const route = join(projectsDirectory, entry.name);
  const temporaryFile = `${route}.html`;
  await rename(route, temporaryFile);
  await mkdir(route);
  await rename(temporaryFile, join(route, 'index.html'));
}
