# Hillary Nyakundi — Developer Relations Portfolio

A focused professional portfolio presenting Hillary Nyakundi's work across
Developer Relations, developer education, technical documentation, open source,
community leadership, and speaking.

## Project structure

The site is being migrated to Astro, TypeScript, native CSS, and content collections
on the `redesign/astro-v2` development branch. The original static files remain
at the repository root as a production reference. The Astro site lives in `src/`
and uses `public/` for static assets.

## Run locally

Use the Astro development server:

```bash
pnpm install
pnpm dev
```

## Content maintenance

- Update case studies, articles, and projects in `src/content/`.
- Update shared page structure in `src/layouts/` and the homepage in `src/pages/index.astro`.
- Update styling in `public/default.css` and `public/pages.css`.
- Run `pnpm sync:articles` to refresh freeCodeCamp and Hashnode entries. Failures
  preserve the previous cache, and manually curated articles remain available.
- Run `pnpm check` and `pnpm build` before previewing.
- Keep both image dimensions and descriptive `alt` text when replacing images.
- Add a downloadable CV file and replace the current email-based “Request CV”
  links when a public CV is ready.
- Verify recognition claims and external URLs before publishing changes.

## Accessibility and performance

The site includes semantic landmarks, a skip link, keyboard focus styles,
accessible mobile navigation, reduced-motion support, and responsive layouts.
No framework or client-side content API is required.
