# Sunrise Engineers frontend

Premium responsive website built with Next.js App Router and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then serve it with `npm start`.

## Project layout

```text
src/
  app/                 App Router page, layout, and global styles
  components/          Landing page and interactive navigation/form
  data/                Sunrise service, client, and contact content
public/
  images/              Sunrise-hosted image assets
  images/extracted/    Homepage image archive and source manifest
scripts/               Source image inventory utility
```

The enquiry form posts to the Google Apps Script URL used by the original Sunrise website. Update that endpoint in `src/components/landing-page.tsx` if Sunrise changes its form integration.
