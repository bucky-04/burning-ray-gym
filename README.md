# Burning Ray-Gym & Wellness Website

Premium Next.js App Router website for Burning Ray-Gym & Wellness, Berhampore.

## Stack

- Next.js latest, React, TypeScript
- Tailwind CSS, shadcn/ui-style components, Lucide React, Framer Motion
- Next.js Route Handlers on Node.js runtime
- Supabase PostgreSQL and Auth-ready project setup
- Sanity CMS schemas
- Vercel-friendly deployment

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and fill only the services you want to activate.

```bash
cp .env.example .env.local
```

Required for local preview: none. Forms will log safely when Supabase is not configured.

Recommended production variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
GOOGLE_PLACES_API_KEY=
GOOGLE_PLACE_ID=
```

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Copy the project URL into `NEXT_PUBLIC_SUPABASE_URL`.
5. Copy anon key into `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Copy service role key into `SUPABASE_SERVICE_ROLE_KEY` for server-side inserts.
7. Keep service role key private and only set it in Vercel environment variables.

Tables created:

- `contact_submissions`
- `booking_requests`

Supabase Auth is dependency-ready for future member login or admin workflows.

## Sanity Setup

1. Create a Sanity project.
2. Add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
3. Run:

```bash
npx sanity dev
```

Schemas included:

- Trainers
- Reviews
- Membership Plans
- Gallery Media
- Hero Content
- Testimonials

The current UI uses local fallback data. You can connect Sanity queries incrementally without changing the page structure.

## Instagram Media Updates

Use the lightweight approach first:

1. Open Sanity Studio.
2. Create a `Gallery Media` item.
3. Add an image, video file, or public Instagram post/reel URL.
4. Keep the Instagram URL public and from `@burnin_ray`.

No Instagram Graph API is required. For public embeds, render the post URL as an Instagram blockquote and load `https://www.instagram.com/embed.js` only on gallery pages. For best performance, manually sync important reels/photos into Sanity media fields and lazy load them in the grid.

## Google Reviews Integration

The route `/api/reviews` is ready for Google Places API.

1. Create a Google Cloud project.
2. Enable Places API.
3. Add `GOOGLE_PLACES_API_KEY`.
4. Add `GOOGLE_PLACE_ID` for the gym listing.

The API route uses cached fetch revalidation for 24 hours to reduce calls. If credentials are missing or the API fails, the site uses manual fallback reviews.

## Vercel Deployment

1. Push the project to GitHub.
2. Import the repo in Vercel.
3. Add environment variables from `.env.example`.
4. Deploy with default Next.js settings.

Vercel build command:

```bash
npm run build
```

Start command:

```bash
npm run start
```

## Recommended Free API Strategy

- Use Sanity for trainers, plans, testimonials and gallery updates.
- Use Supabase free tier only for lead capture.
- Cache Google Places reviews for 24 hours and keep manual CMS reviews as fallback.
- Avoid Instagram Graph API until the business needs automated syncing.
- Manually upload high-value reels/photos to Sanity for faster, more reliable gallery loading.

## Future Integrations

Booking UI is prepared for Fresha or Mindbody, but no heavy integration is implemented yet. Replace the slot preview panel with live availability only when the business needs online payments or staff scheduling.
