import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, PhoneCall, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";

function GoldCornerOrnament({ className = "" }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none w-12 h-12 sm:w-16 sm:h-16 text-gold ${className}`}
    >
      <path
        d="M4 76V18C4 10.268 10.268 4 18 4H76"
        stroke="url(#cornerGold)"
        strokeWidth="2.5"
      />
      <path
        d="M14 54V22C14 17.582 17.582 14 22 14H54"
        stroke="url(#cornerGold)"
        strokeWidth="1.5"
        strokeOpacity="0.75"
      />
      <circle cx="14" cy="14" r="3.5" fill="#F5D77A" />
      <path
        d="M24 14C28 14 31 11 31 7C31 11 34 14 38 14C34 14 31 17 31 21C31 17 28 14 24 14Z"
        fill="#D4AF37"
      />
      <defs>
        <linearGradient id="cornerGold" x1="4" y1="4" x2="76" y2="76" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5D77A" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#F5D77A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function HexagonTile({ src, alt, className = "" }) {
  return (
    <div className={`aspect-square ${className}`}>
      <div
        className="absolute inset-0 hex-clip bg-gradient-to-br from-gold-light via-gold to-gold-light"
        aria-hidden="true"
      />
      <div className="absolute inset-[3px] hex-clip overflow-hidden bg-black">
        <img
          src={src}
          alt={alt}
          width={400}
          height={400}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </div>
  );
}

export function HeroSection({ onRequestCallback }) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-black py-6 sm:py-10 lg:py-14"
    >
      {/* Soft Magenta / Plum Radial Glow matching mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(230,0,126,0.34),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(138,0,80,0.45),transparent_55%)]"
      />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6">
        {/* Ornate Gold Foil Corner Frame */}
        <div className="relative rounded-3xl border-2 border-gold/65 bg-black/45 px-4 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <GoldCornerOrnament className="absolute top-2 left-2" />
          <GoldCornerOrnament className="absolute top-2 right-2 rotate-90" />
          <GoldCornerOrnament className="absolute bottom-2 right-2 rotate-180" />
          <GoldCornerOrnament className="absolute bottom-2 left-2 -rotate-90" />

          {/* Subtle Sparkle Accents */}
          <Sparkles
            aria-hidden="true"
            className="hidden sm:block absolute top-10 right-1/2 w-5 h-5 text-gold-light sparkle-anim"
          />
          <Sparkles
            aria-hidden="true"
            className="hidden sm:block absolute bottom-10 right-14 w-4 h-4 text-gold sparkle-anim"
          />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Hero Copy & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              {/* Offer Badge + Fine Print */}
              <div className="mb-5 flex flex-col items-center lg:items-start gap-2">
                <a
                  href={buildWhatsAppUrl(SITE_CONFIG.offer.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { source: "hero_offer_badge" })
                  }
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl sm:rounded-full border-2 border-gold bg-black/85 hover:bg-plum/30 transition-colors"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-magenta shrink-0" />
                  <span className="text-[18px] font-semibold text-gold-light text-left leading-snug">
                    {SITE_CONFIG.offer.headline}
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 text-gold-light shrink-0"
                    aria-hidden="true"
                  />
                </a>
                <span className="text-[18px] font-medium text-ivory pl-1">
                  {SITE_CONFIG.offer.finePrint}
                </span>
              </div>

              {/* H1: 44px mobile / 72px desktop */}
              <h1 className="font-serif text-[44px] md:text-[72px] font-bold leading-[1.08] text-white">
                {SITE_CONFIG.hero.headline}
                <span className="block italic gold-text mt-1">
                  {SITE_CONFIG.hero.headlineAccent}
                </span>
              </h1>

              {/* Subheadline: 20px mobile / 22px desktop, weight 500+ */}
              <p className="mt-4 text-[20px] md:text-[22px] leading-[1.6] font-medium text-ivory max-w-xl mx-auto lg:mx-0">
                {SITE_CONFIG.hero.subheadline}
              </p>

              {/* CTAs: 20px bold, min-h 56px, full width on mobile */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { source: "hero_primary_cta" })
                  }
                  className="w-full sm:w-auto min-h-[56px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-magenta hover:bg-plum text-white text-[20px] font-bold shadow-lg shadow-magenta/30 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  {SITE_CONFIG.hero.primaryCta}
                </a>

                <button
                  type="button"
                  onClick={onRequestCallback}
                  className="w-full sm:w-auto min-h-[56px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full border-2 border-gold bg-black/75 text-gold-light hover:bg-gold/10 text-[20px] font-bold transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
                  {SITE_CONFIG.hero.secondaryCta}
                </button>
              </div>

              {/* Trust Line (18px+ medium) */}
              <p className="mt-6 text-[18px] md:text-[20px] font-medium text-ivory tracking-wide">
                {SITE_CONFIG.hero.trustLine}
              </p>
            </motion.div>

            {/* Right: Gold-Framed Hexagon Photo Collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-[320px] sm:max-w-[400px] h-[265px] sm:h-[330px]">
                <HexagonTile
                  src="/gallery/bridal-makeup.jpg"
                  alt="Bridal makeup artistry by AM's Makeover Nagpur"
                  className="w-[170px] sm:w-[210px] absolute left-1 top-3 z-20 drop-shadow-[0_14px_28px_rgba(0,0,0,0.85)]"
                />
                <HexagonTile
                  src="/gallery/bridal-mehandi.jpg"
                  alt="Intricate bridal mehandi art by AM's Makeover"
                  className="w-[128px] sm:w-[155px] absolute right-1 top-0 z-10 drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
                />
                <HexagonTile
                  src="/gallery/hair-styling.jpg"
                  alt="Luxury keratin & hair styling at AM's Makeover Nagpur"
                  className="w-[138px] sm:w-[170px] absolute right-4 bottom-0 z-30 drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
