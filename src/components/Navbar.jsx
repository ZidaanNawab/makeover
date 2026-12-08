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
          width={140}
          height={140}
          loading="lazy"
          decoding="async"
          className="h-28 sm:h-32 w-28 sm:w-32 rounded-full object-cover shadow-[0_0_24px_rgba(212,175,55,0.28)]"
        />
        <span className="mt-2 font-display text-[18px] tracking-[0.14em] text-gold-light font-bold">
          {SITE_CONFIG.tagline}
        </span>
      </a>
    );
  }

  return (
    <a
      href="#hero"
      className="inline-flex items-center gap-2.5 group focus:outline-none min-w-0"
      aria-label={`${SITE_CONFIG.brandName} Home`}
    >
      <img
        src="/logo-mark.jpg"
        alt=""
        width={48}
        height={48}
        decoding="async"
        aria-hidden="true"
        className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover shrink-0 shadow-[0_0_16px_rgba(212,175,55,0.25)]"
      />

      <span className="font-display text-[18px] sm:text-[24px] font-bold tracking-wide gold-text truncate uppercase">
        {SITE_CONFIG.brandName}
      </span>
    </a>
  );
}

export function Navbar() {
  return (
    <>
      {/* Black header with thin gold bottom line */}
      <header className="sticky top-0 z-40 border-b-2 border-gold bg-black/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-[76px] py-2.5 flex items-center justify-between gap-3">
          <BrandLogo />

          {/* Gold nav links (18px+ semibold) */}
          <nav className="hidden lg:flex items-center gap-8 text-[18px] font-semibold text-gold-light">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
          </nav>

          {/* Magenta Book Now button */}
          <a
            href="#book-now"
            className="inline-flex items-center justify-center min-h-[56px] px-4 sm:px-7 rounded-full bg-magenta hover:bg-plum text-white text-[18px] sm:text-[20px] font-bold whitespace-nowrap transition-colors shrink-0"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* Mobile Sticky Bottom Bar (56px+ tap targets) */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t-2 border-gold bg-black/95 backdrop-blur-lg px-3 py-2.5 shadow-[0_-8px_28px_rgba(0,0,0,0.85)]"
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
            className="flex items-center justify-center gap-2 min-h-[56px] px-3 rounded-full bg-magenta text-white font-bold text-[18px] sm:text-[20px]"
          >
            <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={`tel:${SITE_CONFIG.callNumber}`}
            onClick={() =>
              trackEvent("call_click", { source: "mobile_sticky_bar" })
            }
            className="flex items-center justify-center gap-2 min-h-[56px] px-3 rounded-full border-2 border-gold bg-black text-gold-light font-bold text-[18px] sm:text-[20px]"
          >
            <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
            Call Now
          </a>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Button (56px+ tap target) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { source: "floating_btn" })}
        aria-label="Chat on WhatsApp with AM's Makeover"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center justify-center gap-2.5 min-h-[56px] px-6 rounded-full bg-magenta text-white font-bold text-[20px] shadow-xl whatsapp-pulse hover:bg-plum transition-colors"
      >
        <MessageCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
