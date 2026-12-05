import { Crown, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

const ICON_MAP = {
  Sparkles,
  MapPin,
  Crown,
};

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-10 sm:py-14 relative">
      <div className="gold-divider mb-10 sm:mb-12" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Simple Booking"
          title="3 Steps to Effortless Glam"
          subtitle="Zero salon traffic. Pick doorstep convenience or visit our Vaishali Nagar studio."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Sparkles;
            return (
              <FadeUp key={item.step} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-charcoal/90 border border-gold/25 hover:border-gold/60 transition-colors p-5 flex sm:flex-col items-start sm:items-center sm:text-center gap-4 sm:gap-3">
                  <div className="relative shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-magenta/25 to-gold/15 border border-gold/50 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gold-light" aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-obsidian border border-gold/60 text-gold-light">
                      {item.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-ivory/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <a
            href={buildWhatsAppUrl(
              "Hi Vishakha! I'd like to book a Home Visit / Studio appointment with AM's Makeover."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "how_it_works_cta" })
            }
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gold-light hover:text-white transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-magenta-soft" aria-hidden="true" />
            <span>Doorstep Glam — Book on WhatsApp &rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
