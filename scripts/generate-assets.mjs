/**
 * Builds the StreamKing IPTV brand files from the crown-and-play mark.
 *
 *   npm run assets
 *
 * Outputs: public/brand/streamking-mark.svg, public/brand/streamking-logo.svg,
 * src/app/icon.svg, src/app/apple-icon.png, src/app/favicon.ico,
 * public/brand/streamking-icon-{192,512}.png, public/og/streamking-share.png
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#050a18', navy: '#0b1736', blue: '#2f6bff', cyan: '#22d3ee', gold: '#f7c948', white: '#f4f7ff', muted: '#93a3c8' };

/** The mark on a 64×64 grid: gradient tile, gold crown, white play button. */
const markInner = `
  <defs>
    <linearGradient id="skg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>
    <linearGradient id="skc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="url(#skg)"/>
  <path d="M15 25 19 13l8 7 5-10 5 10 8-7 4 12Z" fill="url(#skc)" stroke="${C.ink}" stroke-width="1.6" stroke-linejoin="round"/>
  <rect x="15" y="27" width="34" height="25" rx="6" fill="${C.ink}" fill-opacity="0.9"/>
  <path d="M28 33.5v12l10-6Z" fill="${C.white}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="64" viewBox="0 0 300 64">
  <g>${markInner}</g>
  <text x="78" y="38" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="800" fill="${C.white}" letter-spacing="-0.5">Stream<tspan fill="${C.cyan}">King</tspan></text>
  <text x="79" y="56" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="${C.gold}" letter-spacing="5">IPTV</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="a" cx="0.1" cy="0.05" r="0.7"><stop offset="0" stop-color="${C.blue}" stop-opacity="0.55"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="0.95" cy="0.9" r="0.6"><stop offset="0" stop-color="${C.cyan}" stop-opacity="0.3"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></radialGradient>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#5b8cff"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="${C.ink}"/>
  <rect width="1200" height="630" fill="url(#a)"/>
  <rect width="1200" height="630" fill="url(#b)"/>
  <text x="64" y="250" font-family="Segoe UI, Arial, sans-serif" font-size="48" font-weight="800" fill="${C.white}">Premium 4K IPTV</text>
  <text x="64" y="320" font-family="Segoe UI, Arial, sans-serif" font-size="48" font-weight="800" fill="url(#t)">USA · Canada · Europe</text>
  <text x="64" y="390" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="${C.muted}">50,000+ live channels · 200,000+ movies &amp; series</text>
  <text x="64" y="428" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="${C.muted}">TV guide · 1 to 3 screens · 24/7 WhatsApp support</text>
  <rect x="64" y="470" width="250" height="60" rx="12" fill="${C.gold}"/>
  <text x="189" y="509" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="${C.ink}">Plans from $35</text>
  <text x="1136" y="586" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="${C.muted}">streamkingtv.net</text>
</svg>`;

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });

  await writeFile(out('public/brand/streamking-mark.svg'), markSvg(64));
  await writeFile(out('public/brand/streamking-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg(64));
  for (const s of [192, 512]) await sharp(Buffer.from(markSvg(s))).png().toFile(out(`public/brand/streamking-icon-${s}.png`));
  await sharp(Buffer.from(markSvg(180))).flatten({ background: C.ink }).png().toFile(out('src/app/apple-icon.png'));
  const icoPngs = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await sharp(Buffer.from(markSvg(size))).png().toBuffer() })));
  await writeFile(out('src/app/favicon.ico'), pngToIco(icoPngs));

  const logoPng = await sharp(Buffer.from(logoSvg)).resize({ height: 96 }).png().toBuffer();
  const screen = await sharp(out('public/images/screens/sk-canada-hockey-live.webp')).resize({ width: 440 }).extend({ top: 6, bottom: 6, left: 6, right: 6, background: C.blue }).png().toBuffer();
  await sharp(Buffer.from(og))
    .composite([
      { input: logoPng, left: 64, top: 64 },
      { input: screen, left: 704, top: 150 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(out('public/og/streamking-share.png'));
  console.log('Brand assets written.');
}

main();
