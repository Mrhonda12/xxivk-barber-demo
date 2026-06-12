# XXIVk Barber & Beauty Studio

> **The Gold Standard in Grooming** — a premium, mobile-first website for XXIVk Barber & Beauty Studio in Oxnard, CA.

A modern luxury barbershop & beauty brand site built with React + Vite. Black-and-gold theme, smooth animations, full e-commerce scaffolding (cart, wishlist, shop), online booking, and SEO best practices — engineered to scale into the leading barbershop brand in Ventura County.

---

## ✨ Features

| Area | What's included |
| --- | --- |
| **7 Pages** | Home, About, Services, Gallery, Shop, Book Appointment, Contact (+ a styled 404) |
| **Home sections** | Hero, Featured Services, Why Choose Us, Google Reviews, Featured Products, CTA banner, Instagram feed, Location map |
| **Shop** | Category filters, product cards, **add-to-cart**, **wishlist**, gift-card amount selector, trust badges |
| **Cart** | Slide-in drawer, quantity controls, free-shipping meter, `localStorage` persistence |
| **Booking** | Validated appointment form (name, phone, email, service, date, time) with confirmation state |
| **Contact** | Validated message form + Google Map embed + hours |
| **Gallery** | Filterable masonry grid, lightbox, **drag-to-reveal before/after** slider |
| **Animations** | Scroll reveals, hover states & page interactions via Framer Motion |
| **SEO** | Per-route `<title>`/meta/OG tags, semantic HTML, `HairSalon` JSON-LD structured data, sitemap-ready |
| **A11y** | Skip link, focus states, ARIA labels, `prefers-reduced-motion` support |
| **Performance** | Code-split vendor/motion chunks, lazy images with branded fallbacks, system-font fallbacks |

### Future-ready (scaffolded / flagged "coming soon")
Customer accounts · Order tracking · Loyalty rewards · Memberships · Online payments. The data and component structure are organized so these can be added without a rewrite.

---

## 🧱 Tech Stack

- **React 18** + **Vite 5**
- **React Router 6** (client-side routing)
- **Framer Motion** (animation)
- **lucide-react** (icons)
- Custom **CSS design system** (no UI framework) — tokens in [`src/index.css`](src/index.css)
- **Context + localStorage** for cart & wishlist state

No backend required to run — forms and checkout are simulated client-side and ready to wire to your provider of choice.

---

## 🚀 Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server → http://localhost:5173
npm run build    # production build → /dist
npm run preview  # preview the production build locally
```

> Requires Node 18+ (developed on Node 24).

---

## 📁 Project Structure

```
src/
├── main.jsx               # App entry + context providers
├── App.jsx                # Routes & layout shell
├── index.css              # Design tokens, reset, utilities, animations
├── context/
│   ├── CartContext.jsx    # Cart state + drawer + persistence
│   └── WishlistContext.jsx
├── data/                  # ← single source of truth (edit these)
│   ├── site.js            # business info, hours, nav, socials
│   ├── services.js        # service menu & pricing
│   ├── products.js        # shop catalog
│   ├── reviews.js         # testimonials
│   └── gallery.js         # gallery + before/after
├── components/
│   ├── layout/            # Navbar, Footer, ScrollToTop
│   ├── cart/              # CartDrawer
│   ├── home/              # Home page sections
│   └── ui/                # Logo, Button styles, SmartImage, SEO, cards…
└── pages/                 # Home, About, Services, Gallery, Shop, Booking, Contact
```

---

## 🎨 Customization

- **Business details, hours, phone, address, socials** → [`src/data/site.js`](src/data/site.js)
- **Services & prices** → [`src/data/services.js`](src/data/services.js)
- **Products** → [`src/data/products.js`](src/data/products.js)
- **Reviews** → [`src/data/reviews.js`](src/data/reviews.js)
- **Brand colors & fonts** → CSS variables at the top of [`src/index.css`](src/index.css) (`--gold`, `--black`, fonts, etc.)

### Images
The site is **demo-safe**: every image uses `SmartImage`, which renders an on-brand
gold/black placeholder if a photo is missing or fails to load — so the layout is
never broken. To go live with real photography:

1. Drop your photos in `public/` (e.g. `public/products/pomade.jpg`).
2. Set the matching `image` path in the data file (e.g. `image: '/products/pomade.jpg'`).

Placeholder/demo photos currently point to Unsplash and should be replaced with the studio's own shots.

---

## 🔌 Wiring up the "real" backend

These are intentionally stubbed for easy integration:

- **Booking form** (`src/pages/Booking.jsx`) → POST to your scheduler (Square, Booksy, Calendly, or a custom API) in `submit()`.
- **Contact / Newsletter** → connect to Formspree, Resend, Mailchimp, etc.
- **Checkout** (`CartDrawer`) → Stripe / Square Checkout. Cart shape lives in `CartContext`.

---

## ☁️ Deployment

Static SPA — deploys anywhere. Build command `npm run build`, output `dist/`.

- **Vercel** — zero config (`vercel.json` included for SPA routing).
- **Netlify** — `public/_redirects` included for SPA routing.
- **GitHub Pages / S3 / Cloudflare Pages** — serve `dist/` with an SPA fallback to `index.html`.

---

## 📍 Business Info

**XXIVk Barber & Beauty Studio**
2860 Vineyard Ave, Suite C, Oxnard, CA 93036 · (805) 816-8323
Mon–Fri 9AM–6PM · Sat 9AM–5PM · Sun Closed

---

© XXIVk Barber & Beauty Studio. Built to be the gold standard.
