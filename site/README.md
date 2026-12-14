# The Archive — portfolio site

Source for https://alaabousselmi.github.io/alaabousselmi/

- **Edit content:** everything on the site comes from [`src/content/portfolio.ts`](src/content/portfolio.ts). Placeholders say "To be added" and show on the site as unfinished field notes.
- **Images:** public-domain plates from Wikimedia Commons, listed with credits in [`assets.manifest.json`](assets.manifest.json). They're downloaded and converted to WebP at build time by `scripts/fetch-assets.mjs`, so no large binaries live in the repo.
- **Run locally:** `npm install`, then `node scripts/fetch-assets.mjs`, then `npm run dev`.
- **Deploy:** every push to `main` that touches `site/` builds and publishes through `.github/workflows/pages.yml`.

Stack: React, TypeScript, Vite, Tailwind CSS, Motion, Lenis, Lucide.
