# AM's Makeover — Hair | Spa | Bridal (Nagpur)

Mobile-first, single-page lead-generation landing page for **AM's Makeover** by **Vishakha**, built with **Vite + React + Tailwind CSS + Framer Motion + Lucide Icons**.

## Sections
1. **Hero** (Doorstep USP, 15% first-time home-service offer badge, dual CTAs, hexagon collage)
2. **How It Works** (3 steps)
3. **Signature Services** (Hair, Spa, Bridal, Beauty + Special Services strip)
4. **Portfolio Gallery** (Gold-framed grid + Lightbox + Instagram CTA)
5. **Client Reviews** (`What Our Clients Say`, mobile swipe carousel + desktop 2×2 grid)
6. **Book Slot Form** (Validated form with Home Visit / Visit Studio toggle -> WhatsApp prefill)
7. **Visit Us** (`AM's Makeover Studio, Vaishali Nagar, Nagpur`, Google Maps embed, Directions & Call CTAs)

---

## 1. Updating Contact Info, Services & Reviews
- Business config, offer copy, services, and gallery metadata live in [`src/data/services.js`](./src/data/services.js).
- Client reviews live in [`src/data/reviews.json`](./src/data/reviews.json).

---

## 2. Replacing Gallery Images
Placeholder editorial images are stored in `public/gallery/`:
- `bridal-makeup.jpg`
- `bridal-mehandi.jpg`
- `hair-styling.jpg`
- `nail-art.jpg`
- `spa-facial.jpg`
- `guest-glam.jpg`

Compress replacement photos (recommended: max `800x800` JPEG/WebP under `120 KB`) and replace files in `public/gallery/` (or update `GALLERY_ITEMS` in `src/data/services.js`).

---

## 3. Lead Webhook & Analytics
- **Lead Storage Webhook**: Paste your Google Apps Script or Supabase Edge Function URL into `SITE_CONFIG.leadWebhookUrl` in `src/data/services.js`.
- **GA4 & Meta Pixel**: Uncomment the snippets in `index.html` and add your measurement/pixel IDs.

---

## 4. Local Development & Deploy to Vercel

```bash
npm install
npm run dev
npm run build
npm run preview
```
