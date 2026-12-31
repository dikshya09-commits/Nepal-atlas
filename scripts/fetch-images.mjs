// Downloads every Wikimedia Commons photo listed in src/lib/photos.ts into public/images/<group>/<slug>.jpg
// so the live site serves images from its own domain (faster, no hotlinking). Run once: npm run images
// Existing files are skipped — replace any file with your own photo (same name) and it will be used instead.
import { readFile, mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const src = await readFile(new URL('../src/lib/photos.ts', import.meta.url), 'utf8');
const json = src.slice(src.indexOf('{', src.indexOf('= ')), src.lastIndexOf('}') + 1);
const photos = JSON.parse(json);
const WIDTH = Number(process.env.WIDTH || 1920);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../public/images');
let ok = 0, skip = 0, fail = 0;
for (const [key, p] of Object.entries(photos)) {
  const [group, slug] = key.split(':');
  const out = path.join(root, group, slug + '.jpg');
  try { await access(out); skip++; continue; } catch {}
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.file.replace(/ /g, '_'))}?width=${WIDTH}`;
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'NepalAtlas/1.0 (image cache script; contact: site owner)' } });
    if (!r.ok) throw new Error(r.status + ' ' + r.statusText);
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, Buffer.from(await r.arrayBuffer()));
    ok++; console.log('✓', key);
  } catch (e) { fail++; console.warn('✗', key, String(e)); }
  await new Promise(res => setTimeout(res, 400)); // be gentle with Wikimedia
}
console.log(`\nDone: ${ok} downloaded, ${skip} already present, ${fail} failed.`);
