# Maison Verde — Café & Pâtisserie

An editorial portfolio website and café management demo built with Next.js App Router, React, TypeScript and Tailwind CSS.

## Website preview

<table>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/AtulSwain/Cafe-Website_one/main/public/images/maison-hero.webp" alt="Maison Verde café hero and pastry photography" width="100%"></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/AtulSwain/Cafe-Website_one/main/public/images/maison-interior.webp" alt="Warm Maison Verde café interior" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub>The Maison Verde pâtisserie</sub></td>
    <td align="center"><sub>A welcoming café interior</sub></td>
  </tr>
</table>

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add Supabase settings if you want to connect a project.
4. Run `npm run dev -- --port 3001` and open `http://localhost:3001`.

Public pages: `/`, `/story`, `/menu`, `/qr-menu`, `/gallery`, `/experience`, `/contact`, `/reserve`. Demo management view: `/admin`.

## Portfolio demo behaviour

Menu data is provided in `lib/menu.ts`. Reservation requests validate required fields in the browser and are kept in local browser storage. The admin page can confirm/cancel demo requests and export them as CSV. No email, WhatsApp message or external booking is sent. Demo data can be reset from `/admin`.

The contact details and location are illustrative. The homepage uses original AI-generated portfolio photography in `public/images/` and a custom SVG wordmark mark in `public/maison-verde-mark.svg`. Replace the illustrative business details before commercial use and clearly disclose generated imagery when the site is presented as a real operating café.

## Supabase foundation

Apply `supabase/migrations/001_initial.sql` in Supabase SQL Editor. It creates menu, reservation, content and audit tables with RLS enabled. Public reads are limited to available catalog items and explicitly public content. Reservation creation and staff mutations intentionally have no anonymous policies: implement a server-only API using Zod, rate limiting, Supabase service credentials, and transaction-safe capacity checks before enabling live bookings. Configure Supabase Auth with an `admin` role claim for staff, add role-aware RLS policies, and audit every management mutation. Never expose `SUPABASE_SERVICE_ROLE_KEY` to the client.

## Production checklist

- Create a Supabase project, apply migrations and add authenticated server routes for menu CRUD, reservation slot locking, cancellations and content management.
- Configure Supabase Auth and staff roles; add storage upload policies for approved photography.
- Add a transactional booking function that checks business hours, capacity and duplicate requests under a database lock.
- Add email provider integration only after configuring sender/domain and consent copy. Keep automatic confirmation off until operationally configured.
- Replace demo business information and temporary Unsplash imagery with licensed café assets.
- Set `NEXT_PUBLIC_SITE_URL`, add canonical URLs, sitemap and Restaurant/Menu JSON-LD when a real business domain is configured.
- Review privacy and reservation terms with the operating business before collecting customer information.

The demo is intentionally `noindex` until a real business is configured. Lighthouse and WCAG targets should be measured on the deployed, production-configured site; they are not claimed as verified here.
