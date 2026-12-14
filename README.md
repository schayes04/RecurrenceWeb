# recurrence-app.com

Marketing site for [Recurrence](https://apps.apple.com/app/id1494977084), built with [Astro](https://astro.build) as a static site and deployed on Cloudflare Workers as static assets (no Worker code). It's in 39 languages: all 23 of the app's localizations, plus 16 more where the app shows in English for now.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # builds to dist/ and runs the SEO check
npm run preview  # builds, then serves dist/ the way Cloudflare will (http://localhost:8787)
```

`npm run build` fails if any page is missing a title, description, single `<h1>`, `lang`, image `alt`, canonical or a complete, reciprocal hreflang set, or if the sitemap and the indexable pages disagree (`scripts/check-seo.mjs`).

## How it's organized

| Path | What it holds |
| --- | --- |
| `src/i18n/locales.ts` | The 39 locales: URL prefix, hreflang codes, App Store storefront |
| `src/i18n/routes.ts` | Every page key and its translated URL in each locale |
| `src/i18n/ui.ts` | Interface strings (navigation, buttons, footer) per locale |
| `src/content/<locale>.ts` | Page copy. `en-US.ts` is the source; register other locales in `src/content/index.ts` |
| `src/views/` | One template per page type |
| `src/pages/[...path].astro` | Builds every (locale, page) pair from the route table |
| `src/pages/sitemap.xml.ts` | Sitemap with hreflang alternates |
| `wrangler.jsonc` | Cloudflare Workers config: serves `dist/`, trailing-slash URLs, `404.html` for unknown paths |
| `public/_redirects`, `public/_headers` | Redirects and response headers (Cloudflare reads both from `dist/`) |
| `public/.well-known/apple-app-site-association` | Universal links: `/share/` opens in Recurrence and `/share-beta/` in Recurrence Beta (the app makes these links to share several tasks at once) |
| `src/pages/open.astro`, `src/pages/share.astro`, `src/pages/share-beta.astro` | Noindex pages that hand off to the app: `/open/` launches it, `/share/` and `/share-beta/` are where a share link lands when the app isn't installed (`src/components/ShareLanding.astro`) |

A page is **published** in a locale when that locale has its own copy file and the page's `meta.draft` isn't set. Unpublished pages still build for preview, using the English copy, but they're `noindex` and left out of the sitemap and hreflang.

## Deploy (Cloudflare Workers)

The site is a static-assets-only Worker named `recurrence-web`, connected to this repository with Workers Builds.

- Build command `npm run build`, deploy command `npx wrangler deploy`, Node 24 (`.nvmrc`; also set `NODE_VERSION=24` as a build variable).
- Pushes to `main` deploy to recurrence-app.com. Other branches get a preview build, and its URL is posted on the pull request.
- `npm run deploy` builds and deploys from your own machine (needs `npx wrangler login` once).
