# MUJIX Portfolio

Personal portfolio for **Mujibur Rahman A** — frontend and React developer.
The site is a single-page React application built with Vite and Tailwind CSS,
with a light/dark theme, reduced-motion support, and a mobile-first layout.

## Tech stack

- React 19
- Vite 7
- Tailwind CSS 4
- Framer Motion (subtle entrance and hover animations)
- Lucide React (icons)

All portfolio copy lives in [`src/data/portfolio.js`](src/data/portfolio.js).
Components render that data and hide anything that is empty or `null`, so there
are no broken links or placeholder facts on the page.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite development server    |
| `npm run build`   | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Content and assets

- Content: `src/data/portfolio.js`
- Global design tokens and theme: `src/index.css`
- Favicon and social preview assets: `public/`
- Brand asset generator: `scripts/generate-brand-assets.ps1`
- Personal photos: `public/images/` (`portrait-hero.webp`, `about-outdoor.webp`,
  `gallery-outdoor.webp`)
- Certificate scans: `public/images/certificates/` (`*-thumb.webp` cards,
  larger `*.webp` for the lightbox)
- Certification data: the single `credentials` list in `src/data/portfolio.js`

All certification, course and program entries come from that one `credentials`
list. Entries with a `thumbSrc` show a scan and open a lightbox; entries without
one render as text-only cards. Titles, issuers and years are transcribed from
the actual documents — never guessed. NSIC is spelled the same everywhere.

Certificate scans can contain personal data such as names, verification codes,
certificate IDs and QR codes. Blur, crop or mask anything you do not want public
before deploying, and regenerate both the `*-thumb.webp` and full-size file.


Regenerate the social preview and raster icons after changing the brand:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/generate-brand-assets.ps1
```

This produces:

- `public/og-image.png` (1200 × 630 Open Graph / Twitter preview)
- `public/favicon-32x32.png`
- `public/apple-touch-icon.png`

The source favicon is `public/favicon.svg`.

## SEO and social sharing

`index.html` contains the page title, description, keywords, author, theme
colors, Open Graph tags, Twitter Card tags, and favicon references.

`site.url` in `src/data/portfolio.js` is `null`, so a canonical URL and
`og:url` are intentionally omitted rather than guessing a production domain.
Once a real domain exists, set `site.url` and add the matching canonical and
`og:url` tags. Social scrapers prefer an absolute `og:image` URL, so update the
image URLs at the same time.

## Resume

The resume PDF is served from `public/Mujibur-Rahman-A-Resume.pdf` at
`/Mujibur-Rahman-A-Resume.pdf`. `vite.config.js` detects a `*resume*.pdf` in
`public/` at build time and sets `profile.resume.enabled`; if the file is
missing, the Download Resume button is hidden instead of linking to a 404.

Review the PDF for personal data before publishing.

## Deployment (Vercel)

Vercel auto-detects the Vite setup. No `vercel.json` is required.

- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none
- Node.js: any current LTS version

`public/404.html` is copied to `dist/404.html`, so Vercel serves the branded
not-found page for unknown paths. All navigation uses hash anchors on the
single page, so no SPA rewrite rules are needed.

## Accessibility and performance

- Semantic landmarks, one `h1` per page, and a visible-on-focus skip link.
- Keyboard-friendly navigation, visible focus styles, and Escape-to-close menu.
- Reduced-motion support through CSS and `useReducedMotion()`.
- Lazy-loaded, fixed-ratio project imagery to avoid layout shift.
- No analytics, secrets, or third-party scripts beyond Google Fonts.
