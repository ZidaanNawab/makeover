import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";

export function BrandLogo({ variant = "header" }) {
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
          width={128}
          height={128}
          loading="lazy"
          decoding="async"
          className="h-20 sm:h-24 w-auto object-contain mix-blend-lighten"
        />
        <span className="mt-1 text-[10px] tracking-[0.28em] text-gold-light/75 font-medium">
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
        width={56}
        height={35}
        decoding="async"
        aria-hidden="true"
        className="h-8 sm:h-9 w-auto object-contain mix-blend-lighten shrink-0"
      />

      <div className="leading-none">
        <span className="block font-serif text-xl sm:text-2xl font-medium tracking-tight text-ivory">
          {SITE_CONFIG.brandName}
        </span>
        <span className="hidden sm:block text-[9px] tracking-[0.28em] text-gold-light/75 mt-0.5 font-medium">
          {SITE_CONFIG.tagline}
        </span>
      </div>
    </a>
  );
}

export function Navbar() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-obsidian/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <BrandLogo />

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.18em] text-ivory/70 font-medium">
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
            className="gold-foil-btn inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold tracking-wide text-obsidian"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* Sleek Mobile Sticky Bottom Bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-obsidian/92 backdrop-blur-lg px-3 py-2"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "mobile_sticky_bar" })
            }
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-magenta text-white font-medium text-xs tracking-wide"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={`tel:${SITE_CONFIG.callNumber}`}
            onClick={() =>
              trackEvent("call_click", { source: "mobile_sticky_bar" })
            }
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border border-gold/45 bg-charcoal text-gold-light font-medium text-xs tracking-wide"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 px-4 py-2.5 rounded-full bg-magenta text-white font-medium text-xs tracking-wide shadow-xl whatsapp-pulse hover:bg-magenta-soft transition-colors"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
