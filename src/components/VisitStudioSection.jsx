import { Clock, MapPin, Navigation, Phone, UserCheck } from "lucide-react";
import { SITE_CONFIG } from "../data/services";
import { trackEvent } from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

export function VisitStudioSection() {
  return (
    <section id="studio" className="py-10 sm:py-14 relative">
      <div className="gold-divider mb-10 sm:mb-12" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Visit Our Salon"
          title="Studio in Vaishali Nagar, Nagpur"
          subtitle="Prefer visiting us in person? Drop by our studio near NIT Square."
        />

        <FadeUp>
          <div className="grid lg:grid-cols-12 gap-5 items-stretch rounded-3xl bg-charcoal border border-gold/35 overflow-hidden p-4 sm:p-6">
            {/* Address & Buttons */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5 p-2">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-magenta/15 border border-magenta/40 flex items-center justify-center shrink-0">
                    <MapPin
                      className="w-5 h-5 text-magenta-soft"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-gold-light">
                      {SITE_CONFIG.studio.title}
                    </h3>
                    <p className="mt-1 text-sm text-ivory/80 leading-relaxed">
                      {SITE_CONFIG.studio.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center shrink-0">
                    <Clock
                      className="w-5 h-5 text-gold-light"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Timings
                    </p>
                    <p className="mt-0.5 text-sm text-ivory/75">
                      {SITE_CONFIG.studio.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center shrink-0">
                    <UserCheck
                      className="w-5 h-5 text-gold-light"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Stylist &amp; Owner
                    </p>
                    <p className="mt-0.5 text-sm text-ivory/75">
                      {SITE_CONFIG.ownerName} &bull; WhatsApp:{" "}
                      {SITE_CONFIG.whatsappDisplay}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={SITE_CONFIG.studio.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-foil-btn inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-obsidian"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={`tel:${SITE_CONFIG.callNumber}`}
                  onClick={() =>
                    trackEvent("call_click", { source: "visit_studio_section" })
                  }
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gold/60 text-sm font-semibold text-gold-light hover:bg-gold/10 transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call {SITE_CONFIG.callDisplay}
                </a>
              </div>
            </div>

            {/* Lazy-Loaded Google Maps Embed */}
            <div className="lg:col-span-7 min-h-[250px] sm:min-h-[300px] rounded-2xl overflow-hidden border border-gold/25 bg-obsidian">
              <iframe
                title="AM's Makeover Studio Location in Vaishali Nagar, Nagpur"
                src={SITE_CONFIG.studio.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[250px] sm:min-h-[300px] border-0 grayscale-[20%] contrast-[1.05]"
                allowFullScreen
              />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
