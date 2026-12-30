# ibrahimayodeji.dev

My personal site: one static page with projects, experience and a way to get in touch.

Next.js (App Router), TypeScript and Tailwind CSS, exported to plain HTML. No analytics, no cookies.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run lint
```

## Edit it

- Words, links, projects, experience: `app/content.ts`
- Hero picture: `app/hero-fret.svg` (inlined so its colours follow the theme). Clicking it opens a
  dialog with Fret, playable; its words are in `app/content.ts`
- Fret himself: `public/fret-room.js` is the build of the fret repo. Run `npm run build` there and
  copy `packages/widget/dist/fret-room.js` over it. The memory every visitor shares is that repo's
  Cloudflare Worker, at the `api` address in `app/content.ts`
- Colours and dark mode: CSS variables at the top of `app/globals.css`
- Project video: put the MP4 and a poster image in `public/` and add `video` to the project in `app/content.ts`
- Project screenshot: put the file in `public/` and add `image: { src, alt }` to the project in `app/content.ts`

## Deploy

Hosted on Vercel, connected to this repository: every push to `main` builds and
publishes the site, and other branches get preview URLs. No settings are needed
beyond the defaults (the framework is detected as Next.js, and the build is
a static export).

The custom domain `ibrahimayodeji.dev` is added in the Vercel project's
Domains settings, with the DNS records set at the domain registrar.
