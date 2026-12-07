import { MessageCircle, Phone, QrCode } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { InstagramIcon } from "./Icons";
import { BrandLogo } from "./Navbar";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t-2 border-gold/60 pt-10 pb-24 md:pb-10 text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b-2 border-gold/50">
          <BrandLogo variant="full" />

          {/* Contact items with thin gold dividers */}
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center divide-y sm:divide-y-0 sm:divide-x divide-gold/50 rounded-2xl border-2 border-gold/50 bg-black/50 w-full lg:w-auto">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
              className="w-full sm:w-auto min-h-[56px] inline-flex items-center gap-2.5 px-5 py-3 text-[18px] sm:text-[20px] font-semibold text-gold-light hover:text-white transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-magenta shrink-0" aria-hidden="true" />
              {SITE_CONFIG.whatsappDisplay}
            </a>

            <a
              href={`tel:${SITE_CONFIG.callNumber}`}
              onClick={() => trackEvent("call_click", { source: "footer" })}
              className="w-full sm:w-auto min-h-[56px] inline-flex items-center gap-2.5 px-5 py-3 text-[18px] sm:text-[20px] font-semibold text-gold-light hover:text-white transition-colors"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              {SITE_CONFIG.callDisplay}
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[56px] inline-flex items-center gap-2.5 px-5 py-3 text-[18px] sm:text-[20px] font-semibold text-gold-light hover:text-white transition-colors"
            >
              <InstagramIcon className="w-5 h-5 text-magenta shrink-0" />
              {SITE_CONFIG.instagramHandle}
            </a>

            <a
              href="/qr"
              className="w-full sm:w-auto min-h-[56px] inline-flex items-center gap-2.5 px-5 py-3 text-[18px] sm:text-[20px] font-semibold text-gold-light hover:text-white transition-colors"
            >
              <QrCode className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
              Scan &amp; Connect
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[18px] font-medium text-ivory">
          <p>&copy; {CURRENT_YEAR} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p className="text-gold-light">{SITE_CONFIG.city}, India</p>
        </div>
      </div>
    </footer>
  );
}
