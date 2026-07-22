// One-off image optimizer: generates optimized .webp next to the source image.
// Run with: npm run images
import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
const exts = new Set(['.png', '.jpg', '.jpeg']);

const files = await readdir(dir);
for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  if (!exts.has(ext)) continue;
  const src = path.join(dir, file);
  const out = path.join(dir, file.replace(ext, '.webp'));
  await sharp(src)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(out);
  console.log(`✓ ${file} -> ${path.basename(out)}`);
}
