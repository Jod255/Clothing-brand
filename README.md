# SEIRI & SEITON storefront

Online store for SEIRI & SEITON ("Quiet design. Heavyweight form."). Built with Next.js (React + TypeScript) and Tailwind CSS. It uses Supabase for products, stock, accounts and sign-ups, Stripe Checkout for payments, and deploys to Vercel.

Live site: https://seiriandseiton.co.uk

The store sells a single piece, the BLCK ORIGIN Hoodie in washed charcoal grey, on **paid pre-order** at £50 (£70 at full release). Menus only link to categories that have products, so new categories appear on their own as products are added.

## Run it locally

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
```

No keys are needed to see the site. Without Supabase it uses the sample products in `src/lib/catalog/seed.ts`. Without Stripe, checkout replies "Checkout isn't set up yet".

## What's in it

| Feature | Where |
| --- | --- |
| Scroll-driven wordmark hero (scattered letters sort into line as you scroll) | `src/components/home/ScrollHero.tsx` |
| Single-piece drop feature on the home page (switches to a grid when there are more products) | `src/components/home/DropFeature.tsx` |
| Drop countdown (announcement bar, home, product page) | `src/components/drops/Countdown.tsx` |
| Stock badges: Pre order / Coming soon / Drops 4 Dec / Restocked / Low stock / Sold out | `src/lib/stock.ts`, `src/components/product/StockBadge.tsx` |
| S&S Club popup (email → 10% code) and footer sign-up | `src/components/marketing/`, `src/app/api/subscribe/route.ts` |
| Cart drawer, Stripe Checkout, order webhook | `src/components/cart/`, `src/app/api/checkout/`, `src/app/api/webhooks/stripe/` |
| Customer accounts (email sign-in link, order history) | `src/app/account/`, `src/app/auth/` |
| Brand story + FAQ (with FAQ structured data for search) | `src/components/home/`, copy in `src/lib/content.ts` |
| Search (header, products + guides + help pages) | `src/components/layout/SearchDialog.tsx`, index built in `src/app/layout.tsx` |
| Search-engine landing pages, sitemap and robots | `src/lib/guides.ts`, `src/app/guides/`, `src/app/sitemap.ts`, `src/app/robots.ts` |
| January sale banner (hides itself after its end date) | `SALE_BANNER` in `src/lib/config.ts` |
| Palette and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

`src/lib/stock.ts` decides whether a product can be bought. The badges, the product page and the checkout API all use it, so they always agree.

## Managing products (Supabase dashboard → Table editor)

- **Go live:** set a product's `status` from `coming_soon` to `live`.
- **Pre-order:** set `preorder` to true (with `status` = `live`) and put the estimate in `dispatch_estimate`, for example `early February 2027`. Customers see it on the site and at checkout. Turn `preorder` off once stock ships.
- **Introductory price:** `price_pence` is what customers pay and `full_price_pence` is the price it moves to at full release. Clear `full_price_pence` when the price goes up.
- **Timed drop:** create a row in `drops` with `starts_at`, then set the product's `drop_id`. A product stays locked until that time even if it's `live`, and unlocks on its own when the countdown ends.
- **Stock:** edit `stock` on each row in `variants` (one row per size). Sales lower it automatically.
- **Restocked badge:** set `restocked_at` to now. The badge shows for 14 days.
- **Photos:** upload to Supabase Storage (public bucket) and put the URLs in `images`. Files in `public/` also work, written as `/products/name.webp`. Use 4:5 portrait images. With no images, the silhouette is shown.
- **Hide a product:** set `status` to `archived`.

## Setup on the brand's accounts

Everything is configured with environment variables, so it runs on whoever's accounts the keys come from. Use the brand owner's Supabase, Stripe and Vercel accounts.

### 1. Supabase
1. Create a project (London region is closest to UK customers).
2. In the SQL editor, run `supabase/migrations/0001_init.sql` and `0002_preorder_pricing.sql`, then `supabase/seed.sql` for the starter catalogue (the Drop 001 hoodie).
   One-off data changes for the live project are kept in `supabase/updates/`. Each file says whether it has been applied.
3. Authentication → URL Configuration: set **Site URL** to the live domain and add `https://<domain>/auth/callback` (and `http://localhost:3000/auth/callback` for development) to **Redirect URLs**.
4. Project Settings → API Keys: copy the URL, publishable key and secret key into the env vars.
5. Authentication → Emails → SMTP Settings: host `smtp.resend.com`, port `465`, username `resend`, password = a Resend API key with Sending access, sender `no-reply@seiriandseiton.co.uk`.
6. Authentication → Emails → Templates: paste in the branded templates from `supabase/templates/`:

   | Template | File | Subject |
   | --- | --- | --- |
   | Magic Link | `magic-link.html` | `Your SEIRI & SEITON sign-in link` |
   | Confirm signup | `confirm-signup.html` | `Confirm your SEIRI & SEITON account` |

   Their links go to `/auth/confirm`, which verifies the token on the server, so a link works even when opened in a different browser or email app from the one that requested it.

### 2. Stripe
1. Copy the secret key (`sk_test_…` while testing) into `STRIPE_SECRET_KEY`.
2. Developers → Webhooks → add endpoint `https://<domain>/api/webhooks/stripe` with the events `checkout.session.completed` and `checkout.session.async_payment_succeeded`. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
   For local testing: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.
3. Create a 10%-off coupon with a promotion code (for example `PRIVATE10`). Put the code in `PRIVATE_ACCESS_CODE`.
4. Settings → Payment methods: turn on Apple Pay, Google Pay, Klarna and the rest as needed.

### 3. Vercel
Import the Git repo, add every variable from `.env.example` under Project → Settings → Environment Variables, and deploy. Set `NEXT_PUBLIC_SITE_URL` to the production domain.

## Before launch (open items)

- **Dispatch date:** pre-orders are promised for early February 2027. If that slips, update `dispatch_estimate` and email everyone who has ordered.
- **Logo:** the header uses a text wordmark (`src/components/layout/Wordmark.tsx`). Swap in the logo file when it exists.
- **Fabric description:** add it to the hoodie's `fabric` column. Until then the product page shows only the weight.
- **Legal details:** the terms and privacy pages (`INFO_PAGES` in `src/lib/content.ts`) need a review by the brand. The seller's name, address and email are in `SITE` in `src/lib/config.ts`. Search for `TODO`.
- **Overselling on drops:** stock is checked when checkout starts and taken off when payment succeeds. Two people can both pay for the last unit of a size. If drops are expected to sell out in seconds, add stock reservation (hold units while a checkout session is open).
- **Discount code is shared:** everyone who signs up gets the same code. For one code per person, generate a single-use Stripe promotion code per sign-up in `src/app/api/subscribe/route.ts`.
- **Email marketing:** sign-ups are stored in the `subscribers` table but not sent to an email tool. Connect Klaviyo or Mailchimp, or export the table as CSV.

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run lint    # ESLint
```
