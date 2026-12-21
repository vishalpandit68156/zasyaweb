This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Release check (T-29121)

One command that tests a release the way it will be deployed:

```bash
PLAYWRIGHT_PATH=/path/to/node_modules/playwright npm run release-check
npm run release-check -- --no-build                 # reuse the existing .next
npm run release-check -- --pages /about/,/ecosystem/ # override the page list
npm run release-check -- --base origin/develop       # diff base (default: the story 302 release branch)
```

It builds with `NEXT_PUBLIC_ALLOW_INDEXING=true next build` plus `next-sitemap`, starts `next start` on a free port
(killed at the end, always) and runs: changed pages answer 200; full-page screenshots at 1440, 768 and 390 with a
no-horizontal-overflow check; a crawl of every internal link on those pages plus the sitemap URLs (0 internal 404s,
0 redirect chains); every merged page and retired post redirects in one 301 hop; JSON-LD rules (Service and
BreadcrumbList on service pages, BreadcrumbList on industry pages, no FAQPage on rebuilt pages, Organization once on
/about/); `scripts/claims-crawl.mjs` (fails like the CI job); a stubbed lead test (`generate_lead` fires once for
`{ok:true}`, never for `{ok:true,ignored:true}`; GA4 and the contact API are stubbed, nothing is sent); and the www
to apex 301.

Output goes to `release-check-out/` (gitignored): `report.md` with a pass/fail line per check, and `shots/`. The exit
code is non-zero when any check fails. The changed pages come from `git diff` against the base mapped through the
curated list in `scripts/release-check-lib.mjs` plus every MERGED_PAGES target. Playwright is the repo's own if
installed, otherwise `PLAYWRIGHT_PATH`. A build rewrites `public/robots.txt` and `public/sitemap-0.xml`; revert them
(`git checkout public/robots.txt public/sitemap-0.xml`) before committing.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
