# Architecture and release notes

The Astro branch is a static site. No client framework, server runtime, database,
CMS, or contact form is required. Page navigation uses native links. The original
root HTML/CSS/JS remain a recoverable baseline while the new site lives in
`src/` and `public/`.

Case studies, curated articles, and projects use Astro content collections with
schemas. Draft entries are excluded from listings and generated routes.

The article sync runs at build time against author-specific freeCodeCamp and
Hashnode RSS feeds. It validates author identity, domain, URL scheme, title,
date, and duplicates. A failed source retains its own previous cache. Curated
articles remain visible if both feeds fail. The cached JSON is public article
metadata only and should be reviewed before release.

Theme selection uses CSS variables and a small script. System preference works
without JavaScript; an explicit choice uses localStorage when available. The
site keeps existing homepage fragment IDs for old links.

No production deployment has been made. The Netlify configuration builds `dist`.
The branch must be tested as a preview, then reviewed before production cutover.

Content gates: approved public PDF, final contact email, Document360 designation,
direct curriculum contribution records, additional case study outcomes, and
event-specific speaking media. The HTML résumé is intentionally concise until
those details are approved.
