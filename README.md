# Ahsan Amin Gorsi: portfolio

Personal website at https://ahsanamingorsi.com/

React 19, TypeScript and Vite. The only runtime dependencies are React and the self-hosted Inter font. Routing, icons and styling are small local modules. Pages are pre-rendered to HTML at build time.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # browser build, server build, then pre-render -> dist/
npm run preview    # serve dist/ locally
npm run typecheck
npm run images     # regenerate WebP derivatives, icons, favicons and the share image
```

## Edit content

All content lives in `src/data/`.

| File | Controls |
| --- | --- |
| `personal.ts` | Name, role, headline, intro, availability, about text, education |
| `projects.ts` | Project cards and project pages (one object per project) |
| `skills.ts` | Skill groups |
| `experience.ts` | Experience timeline |
| `achievements.ts` | Awards, certificates and courses |
| `social-links.ts` | Profile links (also update the JSON-LD in `index.html` and `public/llms.txt`) |
| `images.ts`, `navigation.ts`, `inquiries.ts`, `seo.ts` | As named |

**Add a project:** append an object to `projects`. Its card, page, search entry, static HTML and sitemap line are created automatically.

**Add a screenshot or certificate image:** put the file in `public/source/images/`, add a line to `scripts/optimize-images.mjs` and to `src/data/images.ts`, run `npm run images`, then reference it from `projects.ts` (`cover`, `screenshots`) or `achievements.ts` (`images`).

**New CV:** replace `public/source/Resume/Ahsan Amin - Resume.pdf` (same file name), then replace `public/images/optimized/resume-preview-1100.webp` with an image of the first page, 1100px wide.

**Share image:** `npm run images` rebuilds `public/og-image.jpg` only if `scripts/fonts/Inter-variable.ttf` exists (not committed; `Inter[opsz,wght].ttf` from github.com/google/fonts, folder `ofl/inter`).

## Structure

```
src/
  components/   layout, navigation, hero, about, projects, skills, timeline,
                resume, achievements, contact, ui
  pages/        HomePage, ProjectPage, NotFoundPage
  data/         typed content
  hooks/        useTheme, useActiveSection, useHotkey
  lib/          router, seo, contact (mailto, validation), site (asset URLs)
  styles/       tokens, base, layout, hero, sections, overlays
  main.tsx      browser entry
  entry-server.tsx  used only to pre-render pages
scripts/        optimize-images.mjs, postbuild.mts
public/         CNAME, robots.txt, llms.txt, icons, images
docs/           content verification and asset notes
```

## Deploy

GitHub Pages, through `.github/workflows/deploy.yml`, on every push to `main`. The custom domain comes from `public/CNAME`; the build fails if that file is missing or changed.

Project pages are served at `/projects/<slug>/`. Unknown paths get `404.html`.

### After a deploy, check

- A project page loads directly and after a refresh
- An unknown address shows the custom 404 page
- Resume, WhatsApp and each profile link
- The link preview (LinkedIn Post Inspector, or paste the address into WhatsApp)
- Lighthouse in Chrome DevTools, mobile preset

## Contact form

The site is static, so the form does not send anything itself. It validates, then opens the visitor's email app with the message filled in, and says so. To use a form service later, replace the `window.location.href = mailtoUrl(...)` line in `src/components/contact/ContactForm.tsx` with a `fetch` to the service and show success only when the response is OK.

## Keyboard

`Ctrl K`, `Cmd K` or `/` opens search. `T` switches theme. Arrow keys move through the image viewer. `Esc` closes any overlay.
