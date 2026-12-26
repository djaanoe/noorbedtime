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

## Adding a story

A story is a package of three parts. Ship them together:

1. **Text:** `../stories/<slug>.json`
2. **Pictures:** `public/illustrations/<slug>/page-00.webp` (cover) onwards, then `python ../scripts/make-cover-thumbs.py`
3. **Audio in both voices:** `python scripts/make-story-audio.py --missing`. Setup is explained at the top of that file. Add new Arabic names to `SOUNDS` there first, or the voice will misread them.

Prophet stories also get an entry in `lib/parent-guide.ts`. Record a story again whenever its text changes.
The build prints a warning for every story without up-to-date audio, and the reader hides the Listen button for it.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy

noorbedtime.com runs on Cloudflare Workers (static export in `./out`, settings in `wrangler.jsonc`).

- A push to `main` builds and deploys the live site. Other branches get a preview URL on `workers.dev`, which also shows stories that are not released yet.
- Redirects live in `public/_redirects`, headers in `public/_headers`. The copies in `vercel.json` are not used by the live site.
- `worker/index.js` only handles `/audio/*`, so audio can be played in parts (needed for Safari and for seeking).
- Vercel no longer deploys this repo (`git.deploymentEnabled` is `false` in `vercel.json`).
