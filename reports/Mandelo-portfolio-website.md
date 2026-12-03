# Mandelo Portfolio Website

**Project report — 29 November 2026**

A hand-built, high-fidelity reproduction of the Mandelo digital branding agency site
(mandelo.agency) as a fast static React application: Dutch and English routes, the same
layout, typography, imagery, scroll motion and page-transition behaviour as the original,
with no CMS and no runtime dependencies beyond React and Lenis.

---

## 1. At a glance

| Item | Detail |
| --- | --- |
| Product | Marketing website for Mandelo, a digital branding agency in Amersfoort |
| Type | Single-page application, static output |
| Locales | Dutch (default, `/`) and English (`/en/...`) |
| Stack | React 19, TypeScript 5.7, Vite 6, Lenis smooth scroll |
| Styling | Hand-written CSS (no framework, no utility library) |
| Routing | Lightweight history-based router in `src/App.tsx` |
| Content | Local TypeScript data modules; all copy and imagery bundled |
| Output | `dist/` — static HTML, CSS, JS, fonts and images |
| Live URL | https://shubrat42.github.io/mandelo-portfolio-website/ |
| Status | Feature-complete clone; deployed to production on every push |

## 2. Scope and fidelity

The target was a faithful copy of the live site rather than a redesign: identical section
order, type scale, colour values, spacing, image crops, carousel behaviour and navigation.

Delivered:

- **Homepage** — hero, intro, selected-work rail, methodology, technology and client
  sections, plus the reveal footer.
- **Opening experience** — preloader and page-transition animation on first load and on
  every route change.
- **Services** — overview page with the four disciplines (Strategy, Brand, Digital, Growth)
  and 19 individual service pages per locale, each with sidebar anchors and a
  "more services" block.
- **Work** — the `/werk` canvas rebuilt like the original: four looping tile columns (two
  below 768 px) that move at different speeds (`0.64`, `0.72`, `0.8`, `0.94`) with their
  own starting offsets, driven by wheel or touch momentum that decays per frame. Plus the
  shared case-study template: sticky sidebar with anchors, image mosaic, team list and
  next-case link.
- **Cases** — The Body Clinic, RECO, Fish Tales, Aerodynamics (NL + EN) and Companial
  (NL only, because the live site has no English page for it).
- **Updates** — article index and article pages for the five published pieces.
- **About, Contact, Legal** — about page, contact page and legal pages, with English
  equivalents.
- **Navigation** — full-screen menu, locale switching that maps slugs (`/diensten/x` ↔
  `/en/services/x`), working anchor links that do not break routing.

## 3. Routes

Dutch:

```
/  /diensten  /diensten/:slug  /over-ons  /werk  /werk/:slug
/updates  /updates/:slug  /contact
/algemene-voorwaarden  /privacy-statement  /cookiebeleid
```

English (same pages, translated copy and slugs):

```
/en  /en/services  /en/services/:slug  /en/about-us  /en/work  /en/work/:slug
/en/updates  /en/updates/:slug  /en/contact
/en/general-conditions  /en/privacy-policy  /en/cookie-policy
```

Unknown paths render an in-design 404 page.

## 4. Structure

```
index.html              document shell, meta description, title
src/main.tsx            React entry point
src/App.tsx             routing, locale detection, page titles, link interception
src/content.ts          homepage copy and project cards
src/components/         Hero, Intro, SelectedWork, Methodology, Technology,
                        Clients, Nav, Footer, Preloader, PageTransition, Icons
src/pages/              secondary pages, case/work templates, CSS
src/pages/data.ts       cases and updates
src/pages/ogContent.ts  Dutch services, case copy, work-canvas tiles
src/pages/ogContentEn.ts English services, case copy, work-canvas tiles
src/styles/global.css   design tokens, homepage and global layout
src/pages/pages.css     secondary page, work and case-template styles
public/images/          scraped photography, video poster frames, SVG logos
public/fonts/           self-hosted typefaces
tools/                  scrape/audit/screenshot utilities (development only)
```

## 5. Technical notes

- **No router dependency.** `App.tsx` resolves the current pathname, derives the locale,
  renders the matching page and handles `pushState`/`popstate`. Hash targets (`#case-section-0`)
  are left to the browser so sidebar anchors scroll without changing route.
- **Locales.** Copy lives in paired NL/EN content modules; a `localePath()` helper maps a
  Dutch path to its English slug counterpart, so switching language keeps the visitor on
  the same page.
- **Motion.** Lenis provides smooth scrolling; the reveal footer and case mosaics use CSS
  transforms with `prefers-reduced-motion` respected. The work carousel scrolls
  programmatically and eagerly loads its first card so covers never flash blank.
- **Imagery.** All photography, the hero pattern and the logo marks are local; case
  mosaics use poster frames extracted from the original videos because no encoder was
  available on the build machine.
- **Performance.** Fonts are self-hosted and preloaded; images are lazy-loaded below the
  fold. The production bundle is a single JS chunk of roughly 773 kB (Vite's chunk-size
  warning is informational).
- **Accessibility.** Semantic landmarks, focusable menu and carousel controls, labelled
  icon buttons, and alt text on all content images.

## 6. Production readiness

- `npm run build` — `tsc -b && vite build`, emits to `dist/`.
- `npm run preview` — serves the built output locally for a production smoke test.
- Verified: TypeScript compiles with no errors; the build completes with only the
  chunk-size notice; all pages render without console errors.
- Browser audits at 1440 px and 390 px across every NL and EN route: no broken images, no
  horizontal overflow, no console errors.

### Deployment

- **Live:** https://shubrat42.github.io/mandelo-portfolio-website/
- Every push to `main` triggers `.github/workflows/deploy.yml`, which installs, builds
  with `GITHUB_PAGES=true`, copies `dist/index.html` to `dist/404.html` and publishes the
  artifact to GitHub Pages.
- Deep links work: Pages serves `404.html`, which boots the same SPA bundle, and the
  router resolves `/werk/body-clinic` from the full pathname. Pages returns HTTP 404 for
  that document even though the page renders, which is a Pages limitation for SPA routes.
- Builds for Pages use `base = /mandelo-portfolio-website/`. The router strips that prefix
  when matching routes, internal links are prefixed at runtime, and public asset paths are
  rewritten at build time, so images and fonts load from the project subpath.
- Local development and `npm run build` without the flag still run at the domain root.

## 7. Known limitations

1. **Cookie consent banner** — the original shows a consent dialog (`Weiger alles`,
   `Accepteer selectie`, `Accepteer alles`); it is not reproduced yet. No analytics or
   tracking scripts are loaded, so nothing depends on it.
2. **Case sidebar** — implemented as in-page anchor links; the live site uses expandable
   accordion panels with plus icons.
3. **Case mosaics** — show the first three gallery images as static frames; the live site
   interleaves more media and autoplays video.
4. **Companial in English** — absent by design, matching the live site's missing English
   page.
5. **Deployment path** — the site is a GitHub Pages project site at a subpath; a custom
   domain would allow a root-relative deployment without the base-path rewriting.

## 8. Next steps

1. Add the cookie-consent banner with local-only consent storage and NL/EN copy.
2. Convert case sidebars to accordions and interleave the full gallery in the mosaic.
3. Compress and re-encode the portfolio imagery (WebP/AVIF) and split the JS bundle to cut
   the initial payload.
4. Attach a custom domain so the site can serve from the root path.

---

*Report generated from the current source tree.*
