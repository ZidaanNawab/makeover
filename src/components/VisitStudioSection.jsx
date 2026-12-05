import { MapPin, Navigation, Phone } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { trackEvent } from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

export function VisitStudioSection() {
  return (
    <section id="studio" className="py-8 sm:py-12">
      <div className="gold-divider mb-8 sm:mb-12" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Visit Us"
          title="Vaishali Nagar Studio"
        />

        <FadeUp>
          <div className="grid lg:grid-cols-12 gap-4 items-stretch rounded-2xl bg-charcoal/80 border border-white/10 p-4 sm:p-5">
            <div className="lg:col-span-5 flex flex-col justify-between gap-4 p-1">
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-gold-light shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm text-ivory/80 leading-relaxed">
                    {SITE_CONFIG.studio.address}
                  </p>
                </div>
                <p className="text-xs text-ivory/50 pl-6.5">
                  {SITE_CONFIG.studio.hours}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SITE_CONFIG.studio.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-foil-btn inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-semibold text-obsidian"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  Directions
                </a>
                <a
                  href={`tel:${SITE_CONFIG.callNumber}`}
                  onClick={() =>
                    trackEvent("call_click", { source: "visit_studio_section" })
                  }
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border border-white/15 text-xs font-medium text-ivory hover:border-gold/50 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[210px] sm:min-h-[250px] rounded-xl overflow-hidden border border-white/10 bg-obsidian">
              <iframe
                title="AM's Makeover Studio Location in Vaishali Nagar, Nagpur"
                src={SITE_CONFIG.studio.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[210px] sm:min-h-[250px] border-0 grayscale-[25%]"
                allowFullScreen
              />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
