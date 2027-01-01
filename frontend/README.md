# রাত ৩:৩৩: frontend

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Redux Toolkit and Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000, for editing
npm run lint

npm run build && npm start   # the real site
```

`npm run dev` compiles each page the first time you open it, so it always feels slower than the real site. Judge speed with `npm run build && npm start`.

## Changing content

All text, links and image URLs are in `lib/data.ts`. The few labels used by interactive components are in `lib/ui-text.ts`, so the browser does not download the whole file.

**Real artwork:** replace `heroUrl`, `ogImageUrl`, `aboutImageUrl`, `posterUrl` and `portraitUrl`, then:

1. Set `siteConfig.demoImageTint` to `false` so your colours show as drawn.
2. If the images are on another host, add it to `images.remotePatterns` in `next.config.ts`. Files in `public/` need no setup.

**Announcing an episode:** add it to `episodes` with `status: "upcoming"` and a `releaseAt` such as `"2027-01-05T21:00:00+06:00"`. It appears as a locked card with a countdown. Without `releaseAt` the card says the date will be announced.

**Releasing an episode:** set its `status` to `"published"` and `watchUrl` to the Facebook video link. This is never automatic: if `releaseAt` passes first, the card says the episode is coming any moment.

The home page shows the latest two published and the next three upcoming episodes. `/episodes` shows all of them, 12 at a time.

## Connecting the API

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL`. `lib/api.ts` and `lib/newsletter.ts` then use the API instead of local data; components stay the same. The expected endpoints are in `../backend/README.md`.

Until then the newsletter form shows its success message but **does not save the email address**.

Set `NEXT_PUBLIC_SITE_URL` to the real domain before launch.

## Structure

| Path | Contents |
| --- | --- |
| `app/` | Pages, loading skeleton, 404, sitemap |
| `components/sections/` | Page sections |
| `components/episodes/` | Episode cards, locked cards, filter grid, dialog |
| `components/common/` | Shared pieces: section shell, countdown, images, moon |
| `components/layout/`, `components/motion/` | Navbar and footer; animation helpers |
| `components/ui/` | shadcn/ui |
| `lib/` | `data.ts`, `ui-text.ts`, `types.ts`, `api.ts`, `episodes.ts` |
| `store/` | Redux slices: `episodes`, `ui`, `player` |
| `hooks/useCountdown.ts` | Countdowns: daily 21:00 Asia/Dhaka, and per episode |
