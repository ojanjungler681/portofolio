# Muhammad Fauzan Suharman Portfolio

Static portfolio prepared for Vercel and GitHub Pages.

## Build locally

```bash
npm run build
```

The deployable site is written to `dist/`.

## Vercel

Import the repository in Vercel. The included `vercel.json` runs the static
build and publishes `dist/` automatically.

## GitHub Pages

Push the repository to GitHub, then open **Settings > Pages** and select
**GitHub Actions** as the source. The included workflow deploys pushes to
`main` or `master`.

## Background music

Browsers block audible autoplay before user interaction. The page attempts
playback on load and, when blocked, starts `musik.mp3` on the visitor's first
pointer, keyboard, or touch interaction. The fixed control can pause or resume
the soundtrack.
