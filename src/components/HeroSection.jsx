import { motion } from "framer-motion";
import {
  CheckCircle2,
  Home,
  MessageCircle,
  PhoneCall,
  Sparkles,
  Tag,
} from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";

function HexagonTile({ src, alt, className = "", priority = false }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      {/* Metallic Gold Outer Frame */}
      <div
        className="absolute inset-0 hex-clip bg-gradient-to-br from-gold via-gold-light to-gold/70 p-[2px]"
        aria-hidden="true"
      />
      {/* Inner Photo */}
      <div className="absolute inset-[3px] hex-clip overflow-hidden bg-charcoal">
        <img
          src={src}
          alt={alt}
          width={400}
          height={400}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      </div>
    </div>
  );
}

export function HeroSection({ onRequestCallback }) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-7 pb-12 sm:pt-12 sm:pb-16 lg:py-16"
    >
      {/* Ambient Gold + Hot Magenta Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-magenta/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full bg-gold/15 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Copy + Offer + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {/* Merged Limited-Time 20% OFF Offer Badge */}
          <a
            href={buildWhatsAppUrl(SITE_CONFIG.offer.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "hero_offer_badge" })
            }
            className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/60 bg-surface/90 hover:border-gold-light transition-colors mb-5 shadow-[0_0_24px_rgba(230,0,126,0.22)]"
          >
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-magenta text-[10px] font-bold uppercase tracking-wider text-white">
              <Tag className="w-2.5 h-2.5" aria-hidden="true" />
              {SITE_CONFIG.offer.badgeLabel}
            </span>
            <span className="text-xs sm:text-sm font-semibold gold-text">
              {SITE_CONFIG.offer.headline}
            </span>
            <Sparkles
              className="w-3.5 h-3.5 text-gold-light sparkle-anim"
              aria-hidden="true"
            />
          </a>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.12] tracking-tight text-ivory">
            {SITE_CONFIG.hero.headline}{" "}
            <span className="block mt-1 gold-text">
              {SITE_CONFIG.hero.headlineAccent}
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-lg text-ivory/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {SITE_CONFIG.hero.subheadline}
          </p>

          {/* Dual Service Mode Pill Callout */}
          <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm text-gold-light/95 bg-charcoal/90 border border-gold/25 rounded-xl px-3.5 py-2">
            <Home className="w-4 h-4 text-magenta-soft shrink-0" aria-hidden="true" />
            <span>
              <strong>Door-to-Door Home Service</strong> across Nagpur &bull;{" "}
              <a
                href="#studio"
                className="underline decoration-gold/60 hover:text-white"
              >
                Studio at Vaishali Nagar
              </a>
            </span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { source: "hero_primary_cta" })
              }
              className="gold-foil-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-bold text-obsidian shadow-lg"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              {SITE_CONFIG.hero.primaryCta}
            </a>

            <button
              type="button"
              onClick={onRequestCallback}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-magenta/70 bg-magenta/15 text-ivory hover:bg-magenta/25 transition-colors cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-magenta-soft" aria-hidden="true" />
              {SITE_CONFIG.hero.secondaryCta}
            </button>
          </div>

          {/* Trust Chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            {SITE_CONFIG.hero.trustChips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-charcoal/90 border border-white/10 text-xs text-ivory/85"
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 text-gold"
                  aria-hidden="true"
                />
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right: Luxury Hexagon Collage (inspired by visiting card) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[390px] h-[270px] sm:h-[330px]">
            {/* Decorative Subtle Magenta Glow Behind Collage */}
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full bg-magenta/25 blur-3xl"
            />

            {/* Main Center-Left Hexagon */}
            <HexagonTile
              src="/gallery/bridal-makeup.jpg"
              alt="Bridal makeup artistry by AM's Makeover Nagpur"
              priority
              className="w-[175px] sm:w-[215px] absolute left-2 top-3 z-20 drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
            />

            {/* Top-Right Hexagon */}
            <HexagonTile
              src="/gallery/bridal-mehandi.jpg"
              alt="Intricate bridal mehandi art by AM's Makeover"
              priority
              className="w-[132px] sm:w-[155px] absolute right-2 top-0 z-10 drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
            />

            {/* Bottom-Right Hexagon */}
            <HexagonTile
              src="/gallery/hair-styling.jpg"
              alt="Luxury keratin & hair styling at AM's Makeover Nagpur"
              priority
              className="w-[142px] sm:w-[168px] absolute right-4 bottom-0 z-30 drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)]"
            />

            {/* Tiny Floating Card Tag */}
            <div className="absolute left-3 bottom-3 z-30 px-3 py-1.5 rounded-xl bg-obsidian/90 border border-gold/50 backdrop-blur-sm shadow-lg flex items-center gap-2">
              <img
                src="/logo-mark.jpg"
                alt=""
                width={32}
                height={20}
                aria-hidden="true"
                className="h-5 w-auto object-contain mix-blend-lighten shrink-0"
              />
              <div>
                <p className="text-[11px] font-semibold text-gold-light leading-tight">
                  Doorstep Glam
                </p>
                <p className="text-[10px] text-ivory/70 leading-tight">
                  By {SITE_CONFIG.ownerName} &bull; {SITE_CONFIG.city}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
