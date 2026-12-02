// Full page comparison: Figma Home render vs build, cut per section.
// Usage: node v3/compare-home.mjs <figma-home.png> <build-full.png> <boxes.json> <outDir>
import fs from 'node:fs';
import sharp from 'sharp';
const [fig, build, boxesFile, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const SECS = [['01-03 · Utility bar, navigation and hero', 0, 1010], ['04 · Credibility Stats', 1010, 656], ['05 · No Long-Term Contract', 1666, 716], ['06 · Services', 2382, 959], ['07 · What Makes Us Different', 3341, 1236], ['08 · How It Works', 4577, 854], ['09 · Trusted Caregivers (Video)', 5431, 1228], ['10 · Meet Our Care Team', 6659, 828], ['11 · Caregiver Compatibility', 7487, 908], ['12 · Testimonials', 8395, 1176], ['13 · Long-Term Care Insurance', 9571, 930], ['14 · Founder Message', 10501, 760], ['15 · FAQ', 11261, 1038], ['16 · Blog', 12299, 892], ['17 · Service Areas', 13191, 1260], ['18 · Final CTA', 14451, 1236], ['19 · Footer', 15687, 718]];
const boxes = JSON.parse(fs.readFileSync(boxesFile, 'utf8')); // [{y,h}] build boxes in the same order
const mb = await sharp(build).metadata();
const rows = [];
for (const [i, [name, fy, fh]] of SECS.entries()) {
  const b = boxes[i]; const bh = Math.min(b.h, mb.height - b.y);
  const A = await sharp(fig).extract({ left: 0, top: fy, width: 1440, height: fh }).removeAlpha().toBuffer({ resolveWithObject: true });
  const B = await sharp(build).extract({ left: 0, top: b.y, width: 1440, height: bh }).removeAlpha().toBuffer({ resolveWithObject: true });
  const f = String(i + 1).padStart(2, '0');
  await sharp(A.data).webp({ quality: 86 }).toFile(`${out}/${f}-figma.webp`);
  await sharp(B.data).webp({ quality: 86 }).toFile(`${out}/${f}-build.webp`);
  let diff = null;
  if (fh === bh) { const x = await sharp(A.data).raw().toBuffer(), y = await sharp(B.data).raw().toBuffer(); let n = 0; for (let k = 0; k < x.length; k += 3) if (Math.abs(x[k] - y[k]) + Math.abs(x[k + 1] - y[k + 1]) + Math.abs(x[k + 2] - y[k + 2]) > 60) n++; diff = +(n / (x.length / 3) * 100).toFixed(1); }
  rows.push({ f, name, figmaY: fy, figmaH: fh, buildY: b.y, buildH: bh, diff });
  console.log(f, name, `figma ${fh} | build ${bh} | y ${fy} vs ${b.y} | diff ${diff}%`);
}
fs.writeFileSync(`${out}/rows.json`, JSON.stringify(rows, null, 1));
