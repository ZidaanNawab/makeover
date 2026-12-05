import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";

function HexagonTile({ src, alt, className = "" }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <div
        className="absolute inset-0 hex-clip bg-gradient-to-br from-gold/80 via-gold-light/70 to-gold/40 p-[1.5px]"
        aria-hidden="true"
      />
      <div className="absolute inset-[2px] hex-clip overflow-hidden bg-charcoal">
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
      className="relative overflow-hidden pt-6 pb-10 sm:pt-12 sm:pb-16 lg:py-20"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[360px] h-[280px] rounded-full bg-magenta/12 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Minimal Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {/* Single Minimal Offer Pill */}
          <a
            href={buildWhatsAppUrl(SITE_CONFIG.offer.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "hero_offer_badge" })
            }
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-white/[0.03] hover:border-gold/60 transition-colors mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-magenta" />
            <span className="text-[11px] tracking-wide text-gold-light font-medium">
              {SITE_CONFIG.offer.headline}
            </span>
            <ArrowUpRight className="w-3 h-3 text-gold-light/75" aria-hidden="true" />
          </a>

          <h1 className="font-serif text-[2.6rem] sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.03] text-ivory">
            {SITE_CONFIG.hero.headline}
            <span className="block italic gold-text mt-0.5">
              {SITE_CONFIG.hero.headlineAccent}
            </span>
          </h1>

          <p className="mt-3.5 text-sm sm:text-base text-ivory/70 max-w-md mx-auto lg:mx-0 leading-relaxed font-light">
            {SITE_CONFIG.hero.subheadline}
          </p>

          {/* Clean Dual CTAs */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { source: "hero_primary_cta" })
              }
              className="gold-foil-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-obsidian"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {SITE_CONFIG.hero.primaryCta}
            </a>

            <button
              type="button"
              onClick={onRequestCallback}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-white/15 bg-white/[0.03] text-ivory hover:border-gold/45 transition-colors cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
              {SITE_CONFIG.hero.secondaryCta}
            </button>
          </div>

          {/* Quiet Minimal Trust Line */}
          <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-ivory/50">
            {SITE_CONFIG.hero.trustLine}
          </p>
        </motion.div>

        {/* Right: Clean Hexagon Collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[290px] sm:max-w-[360px] h-[230px] sm:h-[295px]">
            <HexagonTile
              src="/gallery/bridal-makeup.jpg"
              alt="Bridal makeup artistry by AM's Makeover Nagpur"
              className="w-[155px] sm:w-[195px] absolute left-2 top-2 z-20 drop-shadow-[0_14px_28px_rgba(0,0,0,0.75)]"
            />
            <HexagonTile
              src="/gallery/bridal-mehandi.jpg"
              alt="Intricate bridal mehandi art by AM's Makeover"
              className="w-[118px] sm:w-[142px] absolute right-2 top-0 z-10 drop-shadow-[0_12px_24px_rgba(0,0,0,0.75)]"
            />
            <HexagonTile
              src="/gallery/hair-styling.jpg"
              alt="Luxury keratin & hair styling at AM's Makeover Nagpur"
              className="w-[126px] sm:w-[156px] absolute right-4 bottom-0 z-30 drop-shadow-[0_12px_24px_rgba(0,0,0,0.75)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
