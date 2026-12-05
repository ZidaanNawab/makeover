import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { InstagramIcon } from "./Icons";
import { BrandLogo } from "./Navbar";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-charcoal/80 pt-10 pb-24 md:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <BrandLogo variant="full" />
            <p className="mt-3 text-xs sm:text-sm text-ivory/65 max-w-md">
              {SITE_CONFIG.studio.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-magenta/20 border border-magenta/50 text-xs sm:text-sm text-ivory hover:bg-magenta/30 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-magenta-soft" aria-hidden="true" />
              {SITE_CONFIG.whatsappDisplay}
            </a>

            <a
              href={`tel:${SITE_CONFIG.callNumber}`}
              onClick={() => trackEvent("call_click", { source: "footer" })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-obsidian border border-gold/40 text-xs sm:text-sm text-gold-light hover:border-gold transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {SITE_CONFIG.callDisplay}
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-obsidian border border-white/15 text-xs sm:text-sm text-ivory/85 hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-magenta-soft" />
              {SITE_CONFIG.instagramHandle}
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ivory/55">
          <p>&copy; {CURRENT_YEAR} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>{SITE_CONFIG.credit}</p>
        </div>
      </div>
    </footer>
  );
}
