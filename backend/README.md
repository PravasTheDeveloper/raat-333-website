# রাত ৩:৩৩: backend

Empty for now. The API will live here.

The frontend is ready to read from it once `NEXT_PUBLIC_API_URL` is set in `frontend/.env.local`.

| Method | Path | Response |
| --- | --- | --- |
| GET | `/episodes` | `Episode[]`, in viewing order |
| GET | `/characters` | `Character[]` |
| GET | `/rules` | `Rule[]` |
| GET | `/faqs` | `FaqItem[]` |
| POST | `/newsletter` | Body `{ "email": string }`, any 2xx on success |

The types are in `frontend/lib/types.ts`. Upcoming episodes should include `releaseAt`, an ISO date with the Dhaka offset (`+06:00`). The newsletter request comes from the browser, so that route must allow the site's origin (CORS).
