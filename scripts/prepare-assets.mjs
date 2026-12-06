import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

// Explicit input allowlist. Never copy the source document directories recursively.
const app = fileURLToPath(new URL('../', import.meta.url));
const input = path.dirname(app.replace(/[\\/]$/, ''));
for (const directory of ['images', 'models', 'resumes']) await mkdir(path.join(app, 'public', directory), { recursive: true });
await sharp(path.join(input, 'assets/avatar/rahul-avatar-reference.png'))
  .resize({ width: 640, withoutEnlargement: true }).webp({ quality: 85 })
  .toFile(path.join(app, 'public/images/avatar-poster.webp'));
await sharp(path.join(input, 'MyPic cropped.png'))
  .resize(560, 640, { fit: 'cover', position: 'attention' }).webp({ quality: 85 })
  .toFile(path.join(app, 'public/images/rahul-portrait.webp'));
await copyFile(path.join(input, 'assets/avatar/rahul-avatar.glb'), path.join(app, 'public/models/rahul-avatar.glb'));
const resumes = [
  ['Resume/New Resumes/Rahul_s_SDE Resume.pdf', 'software-engineering'],
  ['Resume/Rahul_s_FullStack_MERN_ Updated.pdf', 'full-stack'],
  ["Resume/New Resumes/Rahul's Blockchain + AI.pdf", 'blockchain'],
  ['Resume/New Resumes/Rahul_s_Ai_resume.pdf', 'ai-ml'],
];
for (const [source, role] of resumes) await copyFile(path.join(input, source), path.join(app, `public/resumes/rahul-yadav-${role}.pdf`));
console.log('Prepared two optimized images, the supplied avatar, and four selected résumé PDFs. Original files unchanged.');
