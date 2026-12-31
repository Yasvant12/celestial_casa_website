# Hotel Celestial Casa

The current milestone is the responsive homepage for Hotel Celestial Casa in
Ashiyana, Lucknow. It uses the supplied Stitch export as a visual reference and
locally optimized photographs from the hotel’s official website.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and
`npm run build` before publishing.

Set `NEXT_PUBLIC_SITE_URL` when deploying to a different canonical domain; the
default is `https://celestialcasa.in`. Copy `.env.example` to `.env.local` to
override it locally.

## Project structure

```text
app/
  layout.tsx                 Root fonts and metadata
  page.tsx                   Homepage composition and Hotel JSON-LD
  globals.css                Tailwind theme and responsive design system
  loading.tsx
  not-found.tsx
  robots.ts
  sitemap.ts
components/
  common/
    reveal.tsx               Reusable reduced-motion-aware section entrance
  home/
    enquiry-form.tsx         Validated frontend-only enquiry preview
    gallery-carousel.tsx     Responsive Swiper gallery
  layout/
    site-header.tsx          Sticky header and mobile navigation
    site-footer.tsx
config/
  site.ts                    Canonical URL and hotel contact-page settings
data/
  home.ts                    Homepage copy, image references, and facilities
public/
  images/hotel/              Optimized official hotel photographs
```

The enquiry form validates details in the browser only; it does not transmit
requests, check availability, or confirm a booking. Connect a reservation
service before accepting enquiries through this form.
