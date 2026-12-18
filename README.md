# Tulipesque website

Landing page for **Tulipesque VOF** — museum consulting (Claire Bown / Thinking Museum)
and cloud infrastructure (Richard W. Bown).

Built with [Astro](https://astro.build) as a static site and deployed with GitHub Pages.

## Development

Requires Node.js 22 or newer.

```bash
npm install       # install dependencies from package-lock.json
npm run dev       # local dev server at http://localhost:4321
npm run check     # Astro + TypeScript checks
npm run build     # production build into dist/
npm run preview   # preview the built site
```

## Structure

```
public/            static files (favicon, og.png / og.svg share card, CNAME)
scripts/           generate-og.mjs — renders public/og.png from public/og.svg
src/layouts/       HTML document shell and SEO meta
src/pages/         index.astro — the single landing page
src/styles/        global.css
.github/workflows/ GitHub Pages build and deploy
```

## Social share card

The 1200×630 Open Graph / Twitter card lives at `public/og.png`. It is rendered from
`public/og.svg`. To change the card, edit the SVG and run:

```bash
node scripts/generate-og.mjs
```

Commit both `public/og.svg` and the regenerated `public/og.png`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`:

1. Installs dependencies with `npm ci` (cached between runs) and checks the project.
2. Builds the site.
3. Publishes it to GitHub Pages.

By default CI builds a **staging** copy on the project URL
(`https://bownie.github.io/tulipesque_website/`), so `astro.config.mjs` sets the
matching `base` path and the workflow removes `dist/CNAME`. The repository variable
`SITE_MODE=production` is set, so the live deploy targets `https://tulipesque.com/`.

### Going live on tulipesque.com

1. Point the `tulipesque.com` DNS at GitHub Pages:
   - Apex `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
     `185.199.111.153` (and/or `AAAA` to the GitHub Pages IPv6 addresses).
   - `www` CNAME to `bownie.github.io`.
   - Remove the Cloudflare proxy for these records, or set them to DNS-only.
2. In GitHub: **Settings → Pages** and set the custom domain to `tulipesque.com`
   (the `CNAME` file in `public/` covers the build).
3. In GitHub: **Settings → Variables → Actions** and add `SITE_MODE` with value
   `production`, so the next deploy builds for the root domain.
