# Lumière & Co. — Luxury Beauty Salon

A premium, production-ready marketing site built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```
cd "lumiere-salon"
node -v
npm install
npm run dev
Open http://localhost:3000.

## Stack

- **Next.js 15** (App Router, React 19, `next/image`, `next/font`)
- **TypeScript** throughout
- **Tailwind CSS** with a custom design-token theme (see `tailwind.config.ts`)
- **Framer Motion** for scroll reveals, the mobile menu and the FAQ accordion
- **lucide-react** for icons
- **react-hook-form** for the booking form
- **next-themes** for light/dark mode

## Project structure

```
app/
  layout.tsx        Root layout, fonts, metadata, theme provider
  page.tsx           Assembles all homepage sections
  globals.css        Design tokens & shared utility classes
components/
  Header.tsx          Sticky nav, mobile menu, theme toggle
  Hero.tsx             Full-bleed hero
  WhyChooseUs.tsx
  ServiceCategories.tsx
  FeaturedServices.tsx
  Gallery.tsx          Grid + keyboard-navigable lightbox
  Process.tsx          7-step timeline
  Transformations.tsx  Before/after showcase
  Team.tsx
  Testimonials.tsx
  Packages.tsx         Pricing cards
  FAQ.tsx              Accordion
  Contact.tsx          Booking form (react-hook-form) + map + info
  Footer.tsx
  WhatsAppButton.tsx
data/
  services.ts, gallery.ts, process.ts, transformations.ts,
  team.ts, testimonials.ts, packages.ts, faq.ts
```

All copy and content lives in `data/*.ts` — edit those files to update services, team members, pricing, FAQs, etc. without touching component code.

## Things to wire up before launch

1. **Real photography** — every image currently points to a licensed Unsplash URL as a placeholder. Replace the `image` fields in `data/*.ts` with your studio's own photography (drop files in `/public` and reference them with a leading `/`).
2. **Booking form backend** — `components/Contact.tsx` calls `onSubmit` with the form values but doesn't send them anywhere yet. Wire it to an API route that calls Resend or EmailJS, e.g.:
   ```ts
   // app/api/booking/route.ts
   export async function POST(req: Request) {
     const data = await req.json();
     // send via Resend / EmailJS / your CRM here
     return Response.json({ ok: true });
   }
   ```
3. **Google Maps** — the embed in `Contact.tsx` uses a plain `maps.google.com` iframe (no API key needed). Swap in your real address, or upgrade to `@react-google-maps/api` if you want an interactive map.
4. **WhatsApp number & contact details** — update the phone/email/address in `components/Contact.tsx`, `components/Footer.tsx` and `components/WhatsAppButton.tsx`.
5. **Instagram feed** — the footer/social icons are placeholders; plug in the Instagram Basic Display API or an embed service if you want a live feed.
6. **Analytics / SEO** — `app/layout.tsx` has base metadata filled in; add your real Open Graph image, `sitemap.ts`, and `robots.ts` before launch.

## Notes on scope

This ships hand-built, accessible components rather than the full shadcn/ui library, to keep the codebase lean and dependency-light — the visual language (spacing, radii, shadows, motion) matches what shadcn components would produce, so swapping in shadcn primitives later is a drop-in exercise if you want the CLI-managed component set.
