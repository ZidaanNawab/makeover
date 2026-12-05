import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";

export function BrandLogo({ compact = false, variant = "header" }) {
  if (variant === "full") {
    return (
      <a
        href="#hero"
        className="inline-flex flex-col items-start group focus:outline-none"
        aria-label={`${SITE_CONFIG.brandName} Home`}
      >
        <img
          src="/logo.jpg"
          alt={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`}
          width={140}
          height={140}
          loading="lazy"
          decoding="async"
          className="h-24 sm:h-28 w-auto object-contain mix-blend-lighten"
        />
        <span className="mt-1 text-[10px] tracking-[0.28em] text-gold-light/85 font-semibold">
          {SITE_CONFIG.tagline}
        </span>
      </a>
    );
  }

  return (
    <a
      href="#hero"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label={`${SITE_CONFIG.brandName} Home`}
    >
      <img
        src="/logo-mark.jpg"
        alt=""
        width={64}
        height={40}
        decoding="async"
        aria-hidden="true"
        className="h-9 sm:h-10 w-auto object-contain mix-blend-lighten shrink-0 transition-transform duration-300 group-hover:scale-105"
      />

      <div className="leading-none">
        <span className="block font-serif text-base sm:text-lg font-bold tracking-wide gold-text">
          {SITE_CONFIG.brandName}
        </span>
        {!compact && (
          <span className="block text-[9px] sm:text-[10px] tracking-[0.26em] text-ivory/75 mt-1 font-medium">
            {SITE_CONFIG.tagline}
          </span>
        )}
      </div>
    </a>
  );
}

export function Navbar() {
  return (
    <>
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-gold/20 bg-obsidian/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <BrandLogo />

          <nav className="hidden md:flex items-center gap-6 text-sm text-ivory/80">
            <a href="#services" className="hover:text-gold-light transition-colors">
              Services
            </a>
            <a href="#classes" className="hover:text-gold-light transition-colors">
              Classes
            </a>
            <a href="#gallery" className="hover:text-gold-light transition-colors">
              Gallery
            </a>
            <a href="#studio" className="hover:text-gold-light transition-colors">
              Studio
            </a>
          </nav>

          <a
            href="#book-now"
            className="gold-foil-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-obsidian shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Book Now
          </a>
        </div>
      </header>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-gold/25 bg-obsidian/95 backdrop-blur-md px-3 py-2.5 shadow-[0_-8px_25px_rgba(0,0,0,0.75)]"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "mobile_sticky_bar" })
            }
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-magenta text-white font-semibold text-sm shadow-lg shadow-magenta/30 active:scale-[0.98] transition-transform"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={`tel:${SITE_CONFIG.callNumber}`}
            onClick={() =>
              trackEvent("call_click", { source: "mobile_sticky_bar" })
            }
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-gold/70 bg-charcoal text-gold-light font-semibold text-sm active:scale-[0.98] transition-transform"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            Call Now
          </a>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { source: "floating_btn" })}
        aria-label="Chat on WhatsApp with AM's Makeover"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-magenta text-white font-semibold text-sm shadow-xl whatsapp-pulse hover:bg-magenta-soft transition-colors"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span>WhatsApp Us</span>
      </a>
    </>
  );
}
