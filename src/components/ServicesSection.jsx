import {
  Check,
  Crown,
  Flower2,
  MessageCircle,
  Scissors,
  Sparkles,
} from "lucide-react";
import {
  EXTRA_SERVICES,
  PRICE_DISCLAIMER,
  SERVICE_CATEGORIES,
} from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

const CATEGORY_ICONS = {
  Scissors,
  Flower2,
  Crown,
};

export function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="py-10 sm:py-14 relative">
      <div className="gold-divider mb-10 sm:mb-12" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Hair • Spa • Bridal"
          title="Signature Services & Starting Prices"
          subtitle="Luxury treatments delivered at your doorstep across Nagpur or at our Vaishali Nagar studio."
        />

        {/* 3 Premium Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICE_CATEGORIES.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.iconName] || Sparkles;
            return (
              <FadeUp key={cat.id} delay={idx * 0.07}>
                <article
                  className={`group relative h-full flex flex-col rounded-2xl bg-charcoal border transition-all duration-300 p-5 sm:p-6 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(212,175,55,0.14)] ${
                    cat.featured
                      ? "border-gold/70 shadow-[0_0_32px_rgba(230,0,126,0.14)]"
                      : "border-gold/25 hover:border-gold/75"
                  }`}
                >
                  {/* Top Gold Foil Accent Strip */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold-light to-transparent opacity-70 group-hover:opacity-100 transition-opacity"
                  />

                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold/25 to-magenta/20 border border-gold/50 flex items-center justify-center shrink-0">
                        <Icon
                          className="w-5 h-5 text-gold-light"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-ivory">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-ivory/65">{cat.subtitle}</p>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${
                        cat.featured
                          ? "bg-magenta text-white"
                          : "bg-surface border border-gold/30 text-gold-light"
                      }`}
                    >
                      {cat.badge}
                    </span>
                  </div>

                  {/* Services Checklist */}
                  <ul className="space-y-2 text-sm text-ivory/85 mb-5">
                    {cat.services.map((service) => (
                      <li key={service} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-magenta-soft shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Starting From Prices inside the Card */}
                  <div className="mt-auto pt-4 border-t border-gold/20">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gold-light font-semibold mb-2.5">
                      Starting From
                    </p>
                    <div className="space-y-1.5 mb-5">
                      {cat.startingPrices.map((row) => (
                        <div
                          key={row.name}
                          className="flex items-center justify-between gap-2 text-xs sm:text-sm py-1 px-2.5 rounded-lg bg-obsidian/70 border border-white/5"
                        >
                          <span className="text-ivory/80">{row.name}</span>
                          <span className="font-bold text-gold-light shrink-0">
                            {row.price}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={buildWhatsAppUrl(cat.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("whatsapp_click", {
                            source: `service_card_${cat.id}`,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-magenta hover:bg-magenta-soft text-white font-semibold text-xs sm:text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectService(cat.title)}
                        className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl border border-gold/55 text-gold-light hover:bg-gold/10 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        Book Slot
                      </button>
                    </div>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>

        {/* Compact Row of Extras */}
        <FadeUp delay={0.12}>
          <div className="mt-6 rounded-2xl bg-surface/90 border border-gold/30 p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-light mr-1">
                Also Available:
              </span>
              {EXTRA_SERVICES.map((extra) => (
                <span
                  key={extra.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian border border-gold/35 text-xs sm:text-sm text-ivory"
                >
                  <span>{extra.name}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-magenta/25 text-magenta-soft">
                    {extra.note}
                  </span>
                </span>
              ))}
            </div>

            <a
              href={buildWhatsAppUrl(
                "Hi Vishakha! I'd like to enquire about Nail Art / Ear Lobing / Mole-Wart Remover."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { source: "extras_row" })
              }
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-gold/60 text-xs font-semibold text-gold-light hover:bg-gold/10 shrink-0 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              Enquire Extras
            </a>
          </div>
        </FadeUp>

        <p className="mt-3 text-center text-xs text-ivory/55">
          {PRICE_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
