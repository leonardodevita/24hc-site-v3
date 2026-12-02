// Images: Figma exports (images.json) -> optimized files in dist/img.
// Fallback when the Figma export URLs have expired: copy the files from the live site.
import fs from 'node:fs';
import path from 'node:path';

const SELF = process.env.IMG_ORIGIN || 'https://24hc-site-v3-thinknova.vercel.app';
const MAN = JSON.parse(fs.readFileSync(new URL('images.json', import.meta.url), 'utf8'));
const CACHE = new URL('.imgcache/', import.meta.url).pathname;
const ICONS = ['background-check', 'insurance', 'health-screening', 'training', 'consultation', 'no-contract', 'agreement', 'hourly', 'overnight', 'live-in', '24-hour', 'companionship', 'memory-care', 'post-hospital', 'respite', 'hospice', 'personal-care', 'mobility', 'meals', 'medication', 'transport', 'coverage', 'care-plan', 'claims', 'invoices', 'employee-badge'];
// name: [left, top, width, height, output width]
const CUTS = { logo: [0, 800, 656, 168, 328], 'logo-white': [700, 800, 600, 153, 400], yelp: [0, 1000, 189, 72, 126], google: [220, 1000, 72, 72, 48], bbb: [320, 1000, 414, 108, 276], ...Object.fromEntries([0, 1, 2, 3, 4, 5].map(i => ['ins-' + i, [i * 280, 1140, 270, 110, 270]])) };
const PHOTOS = Object.keys(MAN).filter(k => !['sheet', 'allen', 'map', 'marlene'].includes(k));
const FILES = [...PHOTOS.flatMap(p => [p + '.webp', p + '-s.webp']), 'allen.webp', 'map.webp', ...ICONS.map(i => `i-${i}.png`), ...Object.keys(CUTS).map(c => c + '.png')];

async function get(url, tries = 5) {
  for (let i = 0; i < tries; i++) {
    const r = await fetch(url).catch(() => null);
    if (r && r.status === 200) { const b = Buffer.from(await r.arrayBuffer()); if (b.length > 500) return b; }
    if (r && r.status >= 400) break;
    await new Promise(ok => setTimeout(ok, 1500));
  }
  throw new Error('fetch failed: ' + url);
}
const src = async k => fs.existsSync(CACHE + k + '.png') ? fs.readFileSync(CACHE + k + '.png') : get(`https://www.figma.com/api/mcp/asset/${MAN[k]}.png`);

export async function images(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const local = new URL('assets/img/', import.meta.url).pathname;
  if (fs.existsSync(local)) { for (const f of fs.readdirSync(local)) fs.copyFileSync(local + f, path.join(dir, f)); console.log('images: copied from assets/img'); return; }
  const to = f => path.join(dir, f);
  try {
    const sharp = (await import('sharp')).default;
    const jobs = PHOTOS.map(p => async () => { const b = await src(p); await sharp(b).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 74 }).toFile(to(p + '.webp')); await sharp(b).resize({ width: 640 }).webp({ quality: 70 }).toFile(to(p + '-s.webp')); });
    jobs.push(async () => { await sharp(await src('allen')).webp({ quality: 82 }).toFile(to('allen.webp')); }, async () => { await sharp(await src('map')).webp({ quality: 86 }).toFile(to('map.webp')); });
    jobs.push(async () => {
      const sheet = await src('sheet');
      for (const [i, n] of ICONS.entries()) await sharp(sheet).extract({ left: (i % 8) * 192, top: Math.floor(i / 8) * 192, width: 192, height: 192 }).resize(112).png({ compressionLevel: 9 }).toFile(to(`i-${n}.png`));
      for (const [n, [left, top, width, height, w]] of Object.entries(CUTS)) await sharp(sheet).extract({ left, top, width, height }).resize(w).png({ compressionLevel: 9 }).toFile(to(n + '.png'));
    });
    for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(j => j()));
    console.log('images: processed from Figma exports');
  } catch (e) {
    console.log('images: Figma exports unavailable (' + e.message + '), copying from ' + SELF);
    let miss = 0;
    for (let i = 0; i < FILES.length; i += 6) await Promise.all(FILES.slice(i, i + 6).map(async f => { try { fs.writeFileSync(to(f), await get(`${SELF}/img/${f}`, 2)); } catch { miss++; console.log('missing image', f); } }));
    if (miss) throw new Error(miss + ' images could not be restored');
  }
}
