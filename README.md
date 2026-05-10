# Oh!MeaL Hongdae Global Website

Next.js 15 multilingual restaurant website for Oh!MeaL Hongdae.

## Stack

- Next.js 15 + TypeScript + App Router
- `next-intl` for `ko`, `en`, `ja`, `zh-cn`, `zh-tw`
- Sanity schema and Studio scaffold
- Supabase reservation schema
- Stripe deposit checkout
- Resend confirmation emails

## Pages

- `/{locale}` homepage
- `/{locale}/menu`
- `/{locale}/reservation`
- `/{locale}/occasions`
- `/{locale}/nearby`
- `/{locale}/directions`
- `/{locale}/story`
- `/admin`
- `/admin/reservations`
- `/studio`

## Currency mapping

The site now localizes display and deposit pricing by language:

- `ko` -> `KRW`
- `en` -> `USD`
- `ja` -> `JPY`
- `zh-cn` -> `CNY`
- `zh-tw` -> `HKD`

Rates are stored in `src/lib/currency.ts` and were verified on `2026-05-07`.

## Local setup

1. Copy `.env.example` to `.env.local`
2. Fill in Sanity, Supabase, Stripe, and Resend keys as needed
3. Install dependencies with `npm install`
4. Start the site with `npm run dev`

## Notes

- When Sanity is not configured, the site falls back to local seed content in `src/data/site-content.ts`.
- When Stripe is not configured, the reservation flow falls back to a demo success redirect.
- The admin dashboard is cookie-protected with `ADMIN_DASHBOARD_PASSWORD`.
