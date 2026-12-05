import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { InstagramIcon } from "./Icons";
import { BrandLogo } from "./Navbar";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-charcoal/60 pt-8 pb-20 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <BrandLogo variant="full" />

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs text-ivory/85 hover:border-magenta/50 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-magenta-soft" aria-hidden="true" />
              {SITE_CONFIG.whatsappDisplay}
            </a>

            <a
              href={`tel:${SITE_CONFIG.callNumber}`}
              onClick={() => trackEvent("call_click", { source: "footer" })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs text-gold-light hover:border-gold/50 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              {SITE_CONFIG.callDisplay}
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs text-ivory/85 hover:border-white/25 transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-magenta-soft" />
              {SITE_CONFIG.instagramHandle}
            </a>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-ivory/45">
          <p>&copy; {CURRENT_YEAR} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>{SITE_CONFIG.city}, India</p>
        </div>
      </div>
    </footer>
  );
}
