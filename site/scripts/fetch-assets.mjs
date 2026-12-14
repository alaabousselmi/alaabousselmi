// Downloads the public-domain plates listed in assets.manifest.json from
// Wikimedia Commons and writes optimised WebP files to public/plates/.
// Runs in CI before `vite build`. Safe to re-run: existing files are skipped.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const manifest = JSON.parse(await fs.readFile(path.join(root, 'assets.manifest.json'), 'utf8'));
const out = path.join(root, 'public', 'plates');
await fs.mkdir(out, { recursive: true });
const UA = 'alaabousselmi-portfolio/1.0 (https://github.com/alaabousselmi; build script)';

let failed = 0;
for (const plate of manifest.plates) {
  const targets = plate.widths.map((w) => path.join(out, `${plate.id}-${w}.webp`));
  if ((await Promise.all(targets.map((t) => fs.access(t).then(() => true, () => false)))).every(Boolean)) {
    console.log(`skip ${plate.id}`);
    continue;
  }
  const max = Math.max(...plate.widths);
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(plate.file)}?width=${max}`;
  try {
    let res;
    for (let attempt = 1; attempt <= 3; attempt++) {
      res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
      if (res.ok) break;
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    for (const w of plate.widths) {
      await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(out, `${plate.id}-${w}.webp`));
    }
    console.log(`ok   ${plate.id}`);
  } catch (e) {
    failed++;
    console.warn(`FAIL ${plate.id}: ${e.message}`);
  }
}
if (failed && process.env.CI) process.exit(1);
