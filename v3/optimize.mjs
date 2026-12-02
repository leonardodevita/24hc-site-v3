// Convert large raster exports from Figma to web sized WebP, then remove the original.
// Usage: node v3/optimize.mjs assets/v3/07-photo.png [more files]   -> assets/v3/07-photo.webp (max 1600px wide)
import fs from 'node:fs';
import sharp from 'sharp';
for (const f of process.argv.slice(2)) {
  const out = f.replace(/\.(png|jpe?g)$/i, '.webp');
  const m = await sharp(f).metadata();
  await sharp(f).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
  fs.unlinkSync(f);
  console.log(out, `${m.width}x${m.height}`, Math.round(fs.statSync(out).size / 1024) + 'kB');
}
