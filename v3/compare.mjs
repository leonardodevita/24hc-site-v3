// Side by side: Figma render (left) vs build (right). Usage: node v3/compare.mjs figma.png build.png out.png [label]
import sharp from 'sharp';
const [a, b, out, label = ''] = process.argv.slice(2);
const A = sharp(a), B = sharp(b); const ma = await A.metadata(), mb = await B.metadata();
const W = 1440, G = 40, H = 56;
const ra = await sharp(a).resize({ width: W }).png().toBuffer(), rb = await sharp(b).resize({ width: W }).png().toBuffer();
const ha = (await sharp(ra).metadata()).height, hb = (await sharp(rb).metadata()).height, h = Math.max(ha, hb);
const head = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * 2 + G}" height="${H}"><rect width="100%" height="100%" fill="#1b1d45"/><text x="24" y="36" font-family="sans-serif" font-size="24" font-weight="700" fill="#fff">FIGMA ${label} (${ma.width}x${ma.height})</text><text x="${W + G + 24}" y="36" font-family="sans-serif" font-size="24" font-weight="700" fill="#ff9607">BUILD ${label} (${mb.width}x${mb.height})</text></svg>`);
await sharp({ create: { width: W * 2 + G, height: h + H, channels: 3, background: '#888' } }).composite([{ input: head, top: 0, left: 0 }, { input: ra, top: H, left: 0 }, { input: rb, top: H, left: W + G }]).png().toFile(out);
let diff = 'n/a';
if (ha === hb) { const x = await sharp(ra).removeAlpha().raw().toBuffer(), y = await sharp(rb).removeAlpha().raw().toBuffer(); let n = 0; for (let i = 0; i < x.length; i += 3) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 60) n++; diff = (n / (x.length / 3) * 100).toFixed(2) + '%'; }
console.log(`figma ${ma.width}x${ma.height} | build ${mb.width}x${mb.height} | scaled heights ${ha} vs ${hb} | pixels differing: ${diff} | ${out}`);
