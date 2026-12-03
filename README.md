# Ankura Architects — website

React 19 + Vite + Tailwind CSS v4. Scroll-scrubbed video hero, editorial sections below.

## Commands

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the build locally
```

## Before launch — fill in verified content

Nothing on the site is invented fact. Anything left empty is hidden until it is filled in.

| What | Where |
| --- | --- |
| Email, phone, WhatsApp, address, hours, map | `src/data/business.js` → `contact` |
| Social links | `src/data/business.js` → `social` |
| Real project names, locations, briefs, photos | `src/data/projects.js` (currently a **DRAFT** written from the supplied photos) |
| Client testimonials (section hidden while empty) | `src/data/testimonials.js` |
| Budget ranges / currency | `src/data/business.js` → `enquiry.budgets` |
| Logo file (currently a text wordmark) | `Logo` in `src/components/Header.jsx` |

## Environment (`.env`)

```bash
# Where the enquiry form POSTs JSON (Formspree, Web3Forms, serverless fn, CRM webhook).
VITE_INQUIRY_ENDPOINT=https://formspree.io/f/xxxxxxx
# Live domain — enables canonical, og:url, og:image and sitemap.xml at build time.
SITE_URL=https://www.your-domain.com
```

Form behaviour: with an endpoint, success shows only after a 2xx response. With no endpoint but a studio email, it opens the visitor's email app pre-filled. With neither, it tells visitors online enquiries aren't connected.

## Content files

| File | Contents |
| --- | --- |
| `business.js` | Name, hero (do not edit — hero is locked), studio intro, section headings, contact, form options |
| `navigation.js` | Header/footer links and header CTA |
| `videoStages.js` | Hero story text over the video (hero — locked) |
| `productsOrServices.js` | Six expertise areas |
| `projects.js` | Portfolio + project presentations |
| `advantages.js` | Philosophy themes, process steps, "why choose us" |
| `testimonials.js` | Verified testimonials only |

Colours/fonts: `@theme` in `src/index.css`. The dark tokens (ink, sand, brass…) belong to the hero; the light editorial tokens (ivory, beige, charcoal…) are for sections below it.

## Assets

```
public/videos/hero-animation.mp4 / .webm   every frame a keyframe (smooth scrubbing)
public/images/video-poster*.webp, og-image.jpg
public/images/gallery/<name>-800.webp / -1600.webp
```

Adding a photo: export WebP at 800 and 1600 px wide as `public/images/gallery/<name>-800.webp` and `<name>-1600.webp`, then reference `<name>` in the data files.
