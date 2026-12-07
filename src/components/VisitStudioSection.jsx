import { MapPin, Navigation, Phone } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { trackEvent } from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

export function VisitStudioSection() {
  return (
    <section id="studio" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Visit Us"
          title={SITE_CONFIG.studio.heading}
          tone="dark"
          titleAccent="gold"
        />

        <FadeUp>
          <div className="grid lg:grid-cols-12 gap-6 items-stretch rounded-3xl bg-black/50 border-2 border-gold p-5 sm:p-7">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-6 h-6 text-gold shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <p className="text-[20px] md:text-[22px] leading-[1.6] font-medium text-ivory">
                    {SITE_CONFIG.studio.address}
                  </p>
                </div>
                <p className="text-[18px] md:text-[20px] font-medium text-gold-light pl-9">
                  {SITE_CONFIG.studio.hours}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={SITE_CONFIG.studio.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 min-h-[56px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-magenta hover:bg-black border-2 border-gold text-[20px] font-bold text-white transition-colors"
                >
                  <Navigation className="w-5 h-5 shrink-0" aria-hidden="true" />
                  Directions
                </a>
                <a
                  href={`tel:${SITE_CONFIG.callNumber}`}
                  onClick={() =>
                    trackEvent("call_click", { source: "visit_studio_section" })
                  }
                  className="w-full sm:flex-1 min-h-[56px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border-2 border-gold bg-black/60 hover:bg-gold/10 text-[20px] font-bold text-gold-light transition-colors"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[260px] sm:min-h-[320px] rounded-2xl overflow-hidden border-2 border-gold bg-black">
              <iframe
                title="AM's Makeover Studio Location in Vaishali Nagar, Nagpur"
                src={SITE_CONFIG.studio.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[260px] sm:min-h-[320px] border-0"
                allowFullScreen
              />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
