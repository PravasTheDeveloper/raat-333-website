# রাত ৩:৩৩: frontend

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Redux Toolkit and Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Changing content

All text, links and image URLs are in `lib/data.ts`.

**Real artwork:** replace `heroUrl`, `ogImageUrl`, `aboutImageUrl`, `posterUrl`, `portraitUrl` and `imageUrl`, then:

1. Set `siteConfig.demoImageTint` to `false` so your colours show as drawn.
2. If the images are on another host, add it to `images.remotePatterns` in `next.config.ts`. Files in `public/` need no setup.

**Releasing an episode:** set its `status` to `"published"` and `watchUrl` to the Facebook video link.

## Connecting the API

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL`. `lib/api.ts` and `lib/newsletter.ts` then use the API instead of local data; components stay the same. The expected endpoints are in `../backend/README.md`.

Until then the newsletter form shows its success message but **does not save the email address**.

Set `NEXT_PUBLIC_SITE_URL` to the real domain before launch.

## Structure

| Path | Contents |
| --- | --- |
| `app/` | Pages, loading skeletons, 404, sitemap |
| `components/sections/` | Page sections |
| `components/common/` | Shared pieces: cards, dialog, countdown, images |
| `components/layout/`, `components/motion/` | Navbar and footer; animation helpers |
| `components/ui/` | shadcn/ui |
| `lib/` | `data.ts`, `types.ts`, `api.ts` |
| `store/` | Redux slices: `episodes`, `ui`, `player` |
| `hooks/useCountdown.ts` | Daily 21:00 Asia/Dhaka countdown |
