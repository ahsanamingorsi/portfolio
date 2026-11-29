// Generates WebP derivatives of the original assets in public/source/images.
// Originals are never renamed, moved or overwritten.
// Run: npm run images
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'public/source/images';
const OUT = 'public/images/optimized';

/** [original filename, output slug, widths, optional crop {left, top, width, height}] */
const jobs = [
  ['Profile img.png', 'profile', [480, 960]],
  ['Hero img.jpg', 'workspace-1', [640, 1280]],
  ['Hero img 2.jpg', 'workspace-2', [640, 1280]],
  ['Award.jpeg', 'eic25-award', [640, 1280]],
  ['eic-award-stage.jpg', 'eic25-award-stage', [480]],
  ['E-Gala 2026.jpeg', 'egala-2026-stage', [640, 1280]],
  ['E-Gala 2026 {Apprication Certificate ).jpeg', 'egala-2026-certificate', [640, 1280]],
  ['EIC-25 Team Graphics.jpg', 'eic25-graphics-team', [640, 1024]],
  ['SEC MEDIA TEAM 2024.jpg', 'sec-2024-media-team', [640, 1040]],
];

await mkdir(OUT, { recursive: true });
for (const [file, slug, widths, crop] of jobs) {
  for (const w of widths) {
    let img = sharp(path.join(SRC, file)).rotate();
    if (crop) img = img.extract(crop);
    const out = path.join(OUT, `${slug}-${w}.webp`);
    const info = await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}

// The AAG mark, shared with src/components/ui/Logo.tsx.
const mark = JSON.parse(await readFile('src/data/logo-mark.json', 'utf8'));
/** The mark placed in an SVG at a given position and width. */
const placedMark = (x, y, width, fill) =>
  `<path transform="translate(${x} ${y}) scale(${width / mark.width})" d="${mark.path}" fill="${fill}"/>`;

// Favicons and touch icons: white mark on an Electric Cobalt rounded square.
const markSvg = `
  <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <rect width="512" height="512" rx="96" fill="#315EFB"/>
    ${placedMark(76, (512 - (360 * mark.height) / mark.width) / 2, 360, '#FFFFFF')}
  </svg>`;
await mkdir('public/icons', { recursive: true });
for (const size of [32, 180, 192, 512]) {
  await sharp(Buffer.from(markSvg)).resize(size, size).png().toFile(`public/icons/icon-${size}.png`);
}
console.log('icons written to public/icons');

// Open Graph card: brand background, the mark, name, headline and the portrait.
// It needs Space Grotesk (OFL, not committed): download SpaceGrotesk[wght].ttf
// from github.com/google/fonts and save it as the path below.
const FONT = 'scripts/fonts/SpaceGrotesk.ttf';
if (!existsSync(FONT)) {
  console.warn(`${FONT} is missing: public/og-image.png was left unchanged`);
  process.exit(0);
}
/** One line of Space Grotesk as a transparent PNG layer. */
const line = async (text, left, top, size, weight, color) => ({
  input: await sharp({
    text: {
      text: `<span foreground="${color}">${text}</span>`,
      font: `Space Grotesk ${weight} ${size}`, fontfile: FONT, rgba: true, dpi: 72,
    },
  }).png().toBuffer(),
  left, top,
});
const profile = await sharp(path.join(SRC, 'Profile img.png'))
  .resize({ width: 520, height: 630, fit: 'cover', position: 'top' })
  .png()
  .toBuffer();
const profileB64 = profile.toString('base64');
const ogSvg = `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#101827"/>
    <defs>
      <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M48 0H0V48" fill="none" stroke="#F4F7FF" stroke-opacity="0.08"/>
      </pattern>
      <clipPath id="clip"><rect x="680" y="0" width="520" height="630" rx="4"/></clipPath>
    </defs>
    <rect width="1200" height="630" fill="url(#grid)"/>
    <image href="data:image/png;base64,${profileB64}" x="680" y="0" width="520" height="630" clip-path="url(#clip)"/>
    <path d="M700,40 V10 H730 M700,590 V620 H730" stroke="#65C7FF" stroke-width="4" fill="none"/>
    ${placedMark(64, 64, 160, '#315EFB')}
  </svg>`;
await sharp(Buffer.from(ogSvg))
  .composite([
    await line('AHSAN AMIN', 64, 262, 76, 'Bold', '#F4F7FF'),
    await line('GORSI', 64, 346, 76, 'Bold', '#F4F7FF'),
    await line('Building Digital Products.', 64, 448, 32, 'Semi-Bold', '#65C7FF'),
    await line('Engineering Ideas Into Reality.', 64, 492, 32, 'Semi-Bold', '#65C7FF'),
    await line('Developer. Creator. Entrepreneur.', 64, 556, 22, 'Medium', '#8296B5'),
  ])
  .png()
  .toFile('public/og-image.png');
console.log('og-image.png regenerated');
