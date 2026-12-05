# AM's Makeover — Hair | Spa | Bridal (Nagpur)

Mobile-first, single-page lead-generation landing page for **AM's Makeover** by **Vishakha**, built with **Vite + React + Tailwind CSS + Framer Motion + Lucide Icons**.

Designed for high conversion from Instagram bio links, WhatsApp shares, and QR code scans, with a compact 7-section layout:
1. **Hero** (Doorstep USP, merged 20% OFF offer badge, dual CTAs, hexagon image collage)
2. **How It Works** (3 steps)
3. **Services & Starting Prices** (Hair, Spa, Bridal cards + starting prices + Extras row)
4. **Classes — "Learn the Art"** (Makeup/Mehandi/Nail Art & Summer Kids Art classes)
5. **Gallery** (Gold-framed grid + Lightbox + Instagram CTA)
6. **Lead Booking Form** (Validated form with conditional Nagpur area field -> WhatsApp prefill + Thank-you state)
7. **Visit Studio** (Vaishali Nagar address, Google Maps embed, Directions & Call CTAs)

---

## 1. Updating Contact Info, Services & Prices
All business details, offer text, service lists, starting prices, classes, and gallery metadata live in one single file:
- [`src/data/services.js`](./src/data/services.js)

Edit:
- `SITE_CONFIG` for phone numbers, WhatsApp, Instagram handle, studio address, and offer headline.
- `SERVICE_CATEGORIES` (`startingPrices` inside Hair, Spa, Bridal) to verify and update prices with the client.
- `EXTRA_SERVICES` and `CLASSES_DATA` for add-ons and training batches.

---

## 2. Replacing Gallery & Hero Images
Placeholder editorial images are stored in `public/gallery/`:
- `bridal-makeup.jpg`
- `bridal-mehandi.jpg`
- `hair-styling.jpg`
- `nail-art.jpg`
- `spa-facial.jpg`
- `guest-glam.jpg`

To replace them with real client photos:
1. Compress your photos (recommended: max `800x800` JPEG/WebP under `120 KB` for fast mobile loading).
2. Drop them into `public/gallery/` using the same filenames (or update `GALLERY_ITEMS` in `src/data/services.js`).
3. Replace `public/og-image.jpg` (`1200x630`) for social sharing previews.

---

## 3. Adding Testimonials Later (Optional)
Testimonials were intentionally omitted to keep mobile scroll short (7 sections total). If you later collect verified client reviews:
1. Create `src/data/testimonials.json` with an array of `{ name, service, area, quote }`.
2. Add a compact `TestimonialsSection` component and render it above `LeadFormSection` in `src/App.jsx`.

---

## 4. Connecting Lead Storage (Google Sheets / Supabase) & Analytics
- **Lead Storage Webhook**: In `src/data/services.js`, paste your Google Apps Script Web App URL or Supabase Edge Function URL into `SITE_CONFIG.leadWebhookUrl`. `submitLeadWebhook()` in `src/utils/booking.js` automatically sends every valid submission as JSON without blocking WhatsApp redirection.
- **GA4 & Meta Pixel**: Uncomment the GA4 and Meta Pixel snippets in `index.html` and add your measurement/pixel IDs. Click events (`whatsapp_click`, `call_click`, `lead_form_submit`) are already wired via `trackEvent()` in `src/utils/booking.js`.

---

## 5. Local Development & Deploy to Vercel

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Create production bundle in dist/
npm run preview  # Preview production build locally
```

### Deploy to Vercel
1. Push this folder to GitHub (or run `npx vercel` directly in the project root).
2. Framework preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
3. Update canonical URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` once your custom domain or `.vercel.app` URL is finalized.
