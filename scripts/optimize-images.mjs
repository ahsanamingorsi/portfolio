// Generates WebP derivatives of the original assets in public/source/images.
// Originals are never renamed, moved or overwritten.
// Run: npm run images
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'public/source/images';
const OUT = 'public/images/optimized';

/** [original filename, output slug, widths, optional crop {left, top, width, height}] */
const jobs = [
  ['profile-2026.webp', 'profile', [480, 960]],
  ['profile-about-2026.webp', 'profile-about', [480, 960]],
  ['gala-2026-portrait.jpg', 'gala-2026-portrait', [640, 1068]],
  ['Award.jpeg', 'eic25-award', [640, 1280]],
  ['eic-award-stage.jpg', 'eic25-award-stage', [480]],
  ['E-Gala 2026.jpeg', 'egala-2026-stage', [640, 1280]],
  ['E-Gala 2026 {Apprication Certificate ).jpeg', 'egala-2026-certificate', [640, 1280]],
  ['EIC-25 Team Graphics.jpg', 'eic25-graphics-team', [640, 1024]],
  ['SEC MEDIA TEAM 2024.jpg', 'sec-2024-media-team', [640, 1040]],
  ['projects/lifeos-dashboard.png', 'lifeos-dashboard', [640, 1280]],
  ['projects/lifeos-dashboard-light.png', 'lifeos-dashboard-light', [640, 1280]],
  ['projects/lifeos-new-task.png', 'lifeos-new-task', [640, 1280]],
  ['projects/resomity-home.png', 'resomity-home', [640, 869]],
  ['projects/resomity-dashboard.png', 'resomity-dashboard', [640, 1280]],
  ['projects/resomity-dashboard-light.png', 'resomity-dashboard-light', [640, 1280]],
  ['projects/resomity-phone-dark.png', 'resomity-phone-dark', [423]],
  ['projects/resomity-phone-light.png', 'resomity-phone-light', [423]],
  ['projects/askpapergen-home.png', 'askpapergen-home', [640, 1024]],
  ['projects/askpapergen-generator.png', 'askpapergen-generator', [640, 1024]],
  ['projects/flixsan-home.webp', 'flixsan-home', [640, 1280]],
  ['projects/flixsan-movie.webp', 'flixsan-movie', [640, 1280]],
  ['projects/flixsan-admin.webp', 'flixsan-admin', [640, 1280]],
  ['projects/flixsan-mobile.webp', 'flixsan-mobile', [560]],
  ['projects/monivo-home.webp', 'monivo-home', [360, 720]],
  ['projects/monivo-household.webp', 'monivo-household', [360, 720]],
  ['projects/monivo-analytics.webp', 'monivo-analytics', [360, 720]],
  ['projects/monivo-accounts.webp', 'monivo-accounts', [360, 720]],
  ['projects/monivo-budgets.webp', 'monivo-budgets', [360, 720]],
  ['projects/monivo-bills.webp', 'monivo-bills', [360, 720]],
  ['projects/monivo-ration.webp', 'monivo-ration', [360, 720]],
  ['projects/monivo-loans.webp', 'monivo-loans', [360, 720]],
  ['projects/monivo-logo.png', 'monivo-logo', [128]],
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

// Favicons and touch icons: white mark on a brand-blue rounded square.
const markSvg = `
  <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <rect width="512" height="512" rx="96" fill="#2563EB"/>
    ${placedMark(76, (512 - (360 * mark.height) / mark.width) / 2, 360, '#FFFFFF')}
  </svg>`;
await mkdir('public/icons', { recursive: true });
for (const size of [32, 180, 192, 512]) {
  await sharp(Buffer.from(markSvg)).resize(size, size).png().toFile(`public/icons/icon-${size}.png`);
}
await writeFile('public/favicon.svg', markSvg.trim() + '\n');

// favicon.ico: an ICO directory followed by PNG images.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(markSvg)).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(s, at);
  header.writeUInt8(s, at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(pngs[i].length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += pngs[i].length;
});
await writeFile('public/favicon.ico', Buffer.concat([header, ...pngs]));
console.log('icons and favicons written');

// Open Graph card: brand background, the mark, name, headline and the portrait.
// It needs Inter (OFL, not committed): download Inter[opsz,wght].ttf from
// github.com/google/fonts (ofl/inter) and save it as the path below.
const FONT = 'scripts/fonts/Inter-variable.ttf';
if (!existsSync(FONT)) {
  console.warn(`${FONT} is missing: public/og-image.jpg was left unchanged`);
  process.exit(0);
}
/** One line of Inter as a transparent PNG layer. */
const line = async (text, left, top, size, weight, color) => ({
  input: await sharp({
    text: {
      text: `<span foreground="${color}">${text}</span>`,
      font: `Inter ${weight} ${size}`, fontfile: FONT, rgba: true, dpi: 72,
    },
  }).png().toBuffer(),
  left, top,
});
const profile = await sharp(path.join(SRC, 'profile-about-2026.webp'))
  .resize({ width: 450, height: 630, fit: 'cover', position: 'top' })
  .png()
  .toBuffer();
const ogSvg = `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#0B1220"/>
    <defs>
      <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M48 0H0V48" fill="none" stroke="#94A3B8" stroke-opacity="0.1"/>
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="url(#grid)"/>
    <image href="data:image/png;base64,${profile.toString('base64')}" x="750" y="0" width="450" height="630"/>
    <rect x="744" y="0" width="6" height="630" fill="#2563EB"/>
    ${placedMark(64, 56, 120, '#2563EB')}
  </svg>`;
await sharp(Buffer.from(ogSvg))
  .composite([
    await line('Ahsan Amin Gorsi', 64, 210, 40, 'Bold', '#F9FAFB'),
    await line('I turn ideas into', 64, 322, 66, 'Bold', '#F9FAFB'),
    await line('working software.', 64, 408, 66, 'Bold', '#3B82F6'),
    await line('Software Developer  |  Founder  |  BSCS Student', 64, 558, 24, 'Medium', '#94A3B8'),
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og-image.jpg');
console.log('og-image.jpg regenerated');
