# PRD — World of Coffee Website

## Original Problem Statement
Build a production-ready, bilingual (Arabic/English) website for "World of Coffee", a specialty coffee shop in Al Sulaymaniyah, Jeddah. Goals: professional online presence, clear offering, easy contact (call/WhatsApp/visits), trust, mobile-first, SEO-friendly, accessible, no over-engineering. Premium/luxurious dark design direction chosen by owner. Arabic is the default language.

## Architecture
- Static single-page React app (no backend, no database — per project rules)
- Tailwind CSS + framer-motion (scroll reveals, kinetic hero) + Lenis (smooth scrolling)
- Central business config: `frontend/src/data/business.js` (phone, WhatsApp, address, hours, socials, images)
- Translations: `frontend/src/i18n/translations.js` (ar/en), language context with RTL/LTR switching
- SEO: meta tags + CafeOrCoffeeShop JSON-LD in `public/index.html`

## User Personas
- Local Jeddah coffee drinker (Arabic-first, mobile, wants menu + location + WhatsApp)
- Expats/visitors (English toggle)
- Business owner (non-technical; edits one config file for contact info)

## Core Requirements (static)
- Bilingual AR/EN with full RTL support, Arabic default
- Sections: Hero, marquee, story (manifesto), menu, gallery, testimonials, contact, footer
- WhatsApp CTA with pre-filled message; call and directions CTAs
- Real Google Maps data only (rating 4.3, hours 6 AM–12 AM daily, real reviews)
- No invented facts, no prices (not provided)

## Implemented
- 2026-08-05: Full site build — kinetic masked-reveal hero with parallax, editorial marquee, numbered manifesto chapters, bilingual menu (hot/iced, no prices), asymmetric gallery, real Google reviews (2) + 4.3 rating badge, contact section with live map embed, floating WhatsApp button, footer with watermark wordmark. SEO meta + LocalBusiness structured data. Mobile-first responsive, verified at 390px and 1920px, no console errors, no horizontal overflow.
- 2026-08-05: Real data update — full bilingual menu with SAR prices from owner's menu.json (hot coffee, iced, fresh juices, bakery & desserts, retail bean blends 250g, add-ons note); 3 real verbatim Google reviews per language (from 100-review scrape dataset); "Good to know" amenities chips (Wi-Fi, laptop friendly, drive-through, dine-in, takeaway, delivery, free parking, family friendly) from Google Maps attributes; JSON-LD enriched with cuisines + payments.
- 2026-08-05: Replaced stock interior photo with owner's real shop photo (optimized 2MB PNG → 233KB JPEG at /public/images/interior.jpg), alt text updated in both languages.
- 2026-08-05: Added Facebook (facebook.com/worldofcoffeesa) to footer, contact section, and JSON-LD sameAs. Removed net-ceiling stock café photo per owner request (replaced with espresso flat-lay). Testimonials upgraded to auto-rotating carousel (6s interval, prev/next + dots, 3 per page desktop / 1 mobile) with 9 Arabic + 6 English real Google reviews.

## Known Placeholders (owner to provide)
- Email address: `[ADD BUSINESS EMAIL]` in `src/data/business.js` (not displayed on site yet)
- Business description/story: currently brand copy, owner can refine
- Photos: professional stock coffee photography, replaceable in `src/data/business.js`

## Backlog
- P0: Replace stock photos with real shop photography; add real email when provided
- P1: More real Google reviews (100-review dataset available at /tmp/reviews.json — currently showing 3 per language)
- P2: Instagram feed embed; favicon/logo mark; online ordering or table booking if the business wants it

## Next Tasks
1. Collect real photos + email + any menu prices from owner
2. Add more testimonials as provided
3. Custom favicon
