# Dear Kanha · प्रिय कान्हा

A quiet place to write a letter to Shri Krishna and offer it with devotion.
Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Before going live

Copy `.env.example` to `.env.local` and set
`NEXT_PUBLIC_SITE_URL` to the public address, used for canonical links, the sitemap and social previews.
It is read at build time. The contact address is in `lib/site.ts`.

To count offered letters, deploy the counter in `worker/` and set `NEXT_PUBLIC_COUNTER_URL`.
See [worker/README.md](worker/README.md). Without it, the site sends nothing anywhere.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/(en)`, `app/hi` | Routes. English is at `/`, Hindi at `/hi`. Each is a thin wrapper around `components/pages`. |
| `lib/content` | All copy, in English and Hindi. TypeScript reports anything missing from the Hindi. |
| `lib/verses.ts` | The Gita verses shown after a letter is offered. |
| `lib/draft-store.ts` | The only code that stores a letter. |
| `lib/offering-counter.ts` | Sends the anonymous count when a letter is offered. Never the letter. |
| `worker/` | The Cloudflare Worker and D1 database behind the counter. |
| `components/letter` | Writing, the folding ceremony and the confirmation. |
| `components/illustrations` | Every drawing, as hand-written SVG. |
| `app/globals.css` | Colours, type sizes and the paper. |

## Privacy

Letters are never sent anywhere. Drafts stay in the browser's `localStorage` and are
erased when the letter is offered or discarded. If the counter is configured, offering a letter
sends only two random identifiers (see `worker/README.md`). In production a Content Security
Policy (`next.config.ts`) also stops pages from contacting any other origin. If you add analytics
or a form service, update the Privacy Policy text to match.
