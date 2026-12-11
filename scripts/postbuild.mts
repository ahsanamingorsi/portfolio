/*
 * Runs after the two Vite builds (browser and server). Makes the site behave
 * well on GitHub Pages:
 *
 *  1. Pre-renders the home page and every project page into real HTML
 *     (dist/projects/<slug>/index.html), each with its own title, description
 *     and canonical URL.
 *  2. Writes dist/404.html, which GitHub Pages serves for unknown paths.
 *     It loads the same app, which shows the custom "page not found" screen.
 *  3. Writes sitemap.xml.
 *  4. Refuses to finish if CNAME or a listed asset is missing from dist,
 *     so a broken build cannot be deployed.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { images } from '../src/data/images.ts';
import { personal } from '../src/data/personal.ts';
import { projectPath, projects } from '../src/data/projects.ts';
import { homeSeo } from '../src/data/seo.ts';
import type { ImageAsset } from '../src/data/types.ts';

const DIST = 'dist';
const SERVER = 'dist-ssr';
const SITE = personal.siteUrl;
const problems: string[] = [];

const { render } = (await import(pathToFileURL(path.resolve(SERVER, 'entry-server.js')).href)) as {
  render: (route: string) => string;
};

// Preload the Latin font file, whose name carries a content hash.
const font = readdirSync(path.join(DIST, 'assets')).find((f) => /^inter-latin-wght-normal.*\.woff2$/.test(f));
if (!font) problems.push('assets/inter-latin-wght-normal-*.woff2 (font)');
const fontPreload = font ? `<link rel="preload" as="font" type="font/woff2" href="/assets/${font}" crossorigin>\n` : '';
const template = readFileSync(path.join(DIST, 'index.html'), 'utf8').replace('</head>', `${fontPreload}</head>`);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head(title: string, description: string, route: string, noindex = false) {
  const url = SITE + route;
  let html = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + url)
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + url)
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, (_, a) => a + esc(title))
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, (_, a) => a + esc(description));
  if (route !== '/') {
    html = html
      // The portrait is only on the home page, and so is the ProfilePage entry.
      .replace(/\s*<link rel="preload" as="image"[^>]*>/, '')
      .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (_, json) => {
        const data = JSON.parse(json);
        data['@graph'] = data['@graph'].filter((n: { '@type': string }) => n['@type'] !== 'ProfilePage');
        return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
      })
      .replace('<meta property="og:type" content="profile">', '<meta property="og:type" content="article">')
      .replace(/\s*<meta property="profile:[^>]*>/g, '');
  }
  if (noindex) html = html.replace(/(<meta name="robots" content=")[^"]*/, '$1noindex');
  return html;
}

/** Puts the rendered app inside #root. React's image preload hints move to <head>. */
function prerender(html: string, route: string) {
  const hints: string[] = [];
  const body = render(route).replace(/^(?:<link [^>]*\/>)+/, (links) => {
    hints.push(...(links.match(/<link [^>]*\/>/g) ?? []));
    return '';
  });
  // The home page already preloads the portrait from the template.
  const extra = route === '/' ? '' : hints.join('\n');
  return html
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    .replace('</head>', () => `${extra}</head>`);
}

// 1. Home and project pages
writeFileSync(path.join(DIST, 'index.html'), prerender(head(homeSeo.title, homeSeo.description, '/'), '/'));
for (const p of projects) {
  const route = projectPath(p.slug);
  const dir = path.join(DIST, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), prerender(head(`${p.title} | ${personal.name}`, p.summary, route), route));
}

// Old project addresses that were shared before a rename still work.
const renamed: Record<string, string> = { acadivo: 'resomity' };
for (const [from, to] of Object.entries(renamed)) {
  const target = projects.find((p) => p.slug === to);
  if (!target) { problems.push(`projects/${from}/ points to a missing project (${to})`); continue; }
  const route = projectPath(to);
  const dir = path.join(DIST, projectPath(from));
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(target.title)} | ${esc(personal.name)}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${route}">
<meta http-equiv="refresh" content="0; url=${route}">
<script>location.replace('${route}' + location.search + location.hash)</script>
</head>
<body><p>This page has moved to <a href="${route}">${esc(target.title)}</a>.</p></body>
</html>
`);
}

// 2. 404: left empty on purpose, because the app has to read the real address.
const noscript = `<noscript><p style="font-family:system-ui,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1.25rem">This page does not exist. <a href="/" style="color:#3B82F6">Go to the home page</a>.</p></noscript>`;
writeFileSync(
  path.join(DIST, '404.html'),
  head(`Page not found | ${personal.name}`, 'This page does not exist.', '/404', true)
    .replace('<div id="root"></div>', () => `<div id="root"></div>\n  ${noscript}`),
);

// 3. Sitemap
const today = new Date().toISOString().slice(0, 10);
const routes = ['/', ...projects.map((p) => projectPath(p.slug))];
writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${SITE}${r}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);

// 4. Checks
const warnings: string[] = [];
const need = (file: string, why: string) => { if (!existsSync(path.join(DIST, file))) problems.push(`${file} (${why})`); };

need('CNAME', 'custom domain');
need('robots.txt', 'SEO');
need('og-image.jpg', 'social preview');
need('favicon.ico', 'favicon');
need(personal.cvPath, 'CV download');
if (existsSync(path.join(DIST, 'CNAME')) && readFileSync(path.join(DIST, 'CNAME'), 'utf8').trim() !== new URL(SITE).host) {
  problems.push(`CNAME does not contain ${new URL(SITE).host}`);
}
for (const img of Object.values(images) as ImageAsset[]) {
  need(img.original, 'image');
  for (const w of img.widths ?? []) need(`images/optimized/${img.slug}-${w}.webp`, 'image derivative');
}

if (homeSeo.title !== (template.match(/<title>([^<]*)<\/title>/)?.[1] ?? '').replace(/&amp;/g, '&')) {
  warnings.push('index.html <title> differs from src/data/seo.ts');
}

rmSync(SERVER, { recursive: true, force: true });

for (const w of warnings) console.warn(`warning: ${w}`);
if (problems.length) {
  console.error(`\nBuild check failed. Missing from ${DIST}/:\n${problems.map((p) => `  - ${p}`).join('\n')}\n`);
  process.exit(1);
}
console.log(`postbuild: home and ${projects.length} project pages pre-rendered, 404.html and sitemap.xml written; ${Object.keys(images).length} images verified.`);
