import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('../', import.meta.url));
const next = require.resolve('next/dist/bin/next');
const env = { ...process.env, PORTFOLIO_AUDIT_BUILD: '1', NODE_ENV: 'production' };

function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, { cwd: root, env, stdio: 'inherit' });
    child.once('error', reject);
    child.once('exit', (code, signal) => code === 0 ? resolve() : reject(new Error(`Production preview stopped (${signal || code}).`)));
  });
}

try {
  await run(['scripts/validate-content.mjs']);
  await run([next, 'build', '--webpack']);
  console.log('\nAudit this production build at http://127.0.0.1:3100 (development stays on port 3000).\n');
  await run([next, 'start', '--hostname', '127.0.0.1', '--port', '3100']);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
