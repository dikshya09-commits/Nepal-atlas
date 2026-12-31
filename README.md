# Nepal Atlas — React (Vite)

React 18 + Vite + React Router + TypeScript + GSAP + Three.js. Same design, animations and features as before:
3D Himalayan hero, pinned horizontal gallery, curtain page transitions, intro, cursor/tilt/magnetic effects,
search, filters, My Trip planner, booking flow, and real photography.

```bash
npm install
npm run images     # one time: downloads all 59 real photos into public/images (recommended before going live)
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # test the production build
```

## Real photos
- 59 real photos from **Wikimedia Commons** (free CC / public-domain licenses). List: `src/lib/photos.ts`.
- Every photographer is credited on **/credits** (linked in the footer and on each destination hero). Keep that page — the licences require attribution.
- Order of loading: `public/images/<group>/<slug>.jpg` (your server) → Wikimedia → illustrated SVG.
  So the site works even before `npm run images`, but run it before going live for speed and reliability.
- Want your own photo somewhere? Put it at the same path (e.g. `public/images/place/boudhanath.jpg`) — it wins automatically.
  Which photo is used where: `src/lib/images.ts`.
- Sample hotels are fictional, so their cards show a photo of their destination.
- Samay Baji has no free photo on Commons yet, so it keeps the illustration until you add `public/images/food/samay-baji.jpg`.

## Folder structure
```
src/
├─ main.tsx / App.tsx      # router + layout (Nav, Footer, drawer, search, intro, motion)
├─ pages/                  # Home, Explore, Destinations, Destination, Places, Place, Food, Dish,
│                          # Restaurants, Hotels, Hotel, Experiences, Guides, Guide, Planner, AboutNepal, About, Credits, NotFound
├─ components/             # layout/ home/ cards/ pages/ map/ trip/ providers/ ui/
├─ lib/
│  ├─ data/                # sample content (destinations, attractions, food, hotels…)
│  ├─ api.ts               # data access layer → swap to your Express API later
│  ├─ types.ts             # shared types (use for DB models)
│  ├─ photos.ts images.ts  # real photos + where they are used
│  └─ motion.ts terrain.ts scenes.ts trip.ts search.ts …
└─ styles/                 # design system CSS
public/                    # favicon, _redirects (Netlify), images/ (after npm run images)
scripts/fetch-images.mjs   # photo downloader
vercel.json                # SPA rewrites for Vercel
```

## Going live
- **Vercel:** import the repo → framework "Vite" → build `npm run build`, output `dist`. `vercel.json` already handles deep links like `/destinations/pokhara`.
- **Netlify:** build `npm run build`, publish `dist`. `public/_redirects` handles deep links.
- **Any static host / Nginx:** serve `dist/` and send unknown paths to `index.html` (`try_files $uri /index.html;`).
- Commit `public/images/` after running `npm run images`, so the host serves photos itself.

## Backend later
All pages read data through `src/lib/api.ts`. When the Express API is ready, fetch there (React Query recommended) and keep the shapes in `src/lib/types.ts`.
Booking submit: `components/pages/BookingPanel.tsx` · Partner form: `components/pages/ContactForm.tsx` · My Trip: `components/providers/TripProvider.tsx` (localStorage today).
Admin dashboard: add `/admin/*` routes behind auth.

All hotel/restaurant names, ratings, prices and availability are illustrative sample data.
