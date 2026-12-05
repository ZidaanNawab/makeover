import { MessageCircle } from "lucide-react";
import { useState } from "react";
import {
  EXTRA_SERVICES,
  PRICE_DISCLAIMER,
  SERVICE_CATEGORIES,
} from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

function ServiceCard({ cat, onSelectService }) {
  return (
    <article
      className={`flex flex-col h-full rounded-2xl bg-charcoal/80 border p-5 sm:p-6 transition-colors ${
        cat.featured
          ? "border-gold/50"
          : "border-white/10 hover:border-gold/35"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-4">
        <div>
          <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium text-ivory leading-none">
            {cat.title}
          </h3>
          <p className="text-xs text-ivory/55 mt-1">{cat.subtitle}</p>
        </div>
        <span
          className={`text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full font-medium shrink-0 ${
            cat.featured
              ? "bg-magenta/20 text-magenta-soft border border-magenta/40"
              : "bg-white/[0.04] text-gold-light/85 border border-white/10"
          }`}
        >
          {cat.badge}
        </span>
      </div>

      {/* Compact 2-column list of included services */}
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-ivory/80 mb-5">
        {cat.services.map((service) => (
          <li key={service} className="flex items-start gap-1.5 leading-snug">
            <span className="w-1 h-1 rounded-full bg-gold-light/80 mt-1.5 shrink-0" />
            <span>{service}</span>
          </li>
        ))}
      </ul>

      {/* Clean Minimal Starting Prices */}
      <div className="mt-auto pt-3 border-t border-white/10">
        <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/45 mb-2">
          Starting From
        </p>
        <div className="divide-y divide-white/[0.06] mb-5">
          {cat.startingPrices.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between py-1.5 text-xs sm:text-sm"
            >
              <span className="text-ivory/75">{row.name}</span>
              <span className="font-medium text-gold-light">{row.price}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(cat.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                source: `service_card_${cat.id}`,
              })
            }
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-magenta hover:bg-magenta-soft text-white font-medium text-xs tracking-wide transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => onSelectService(cat.title)}
            className="py-2.5 px-4 rounded-full border border-white/15 text-xs font-medium text-ivory/85 hover:border-gold/50 hover:text-gold-light transition-colors cursor-pointer"
          >
            Book Slot
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({ onSelectService }) {
  const [mobileTab, setMobileTab] = useState("bridal");
  const activeMobileCategory =
    SERVICE_CATEGORIES.find((c) => c.id === mobileTab) || SERVICE_CATEGORIES[0];

  return (
    <section id="services" className="py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Menu & Pricing"
          title="Services & Starting Rates"
          subtitle="Doorstep service across Nagpur or at our Vaishali Nagar studio."
        />

        {/* Mobile Category Tabs (eliminates vertical clutter on small screens) */}
        <div className="lg:hidden mb-4">
          <div
            className="grid grid-cols-3 p-1 rounded-full bg-charcoal border border-white/10 max-w-sm mx-auto"
            role="tablist"
            aria-label="Service categories"
          >
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={mobileTab === cat.id}
                onClick={() => setMobileTab(cat.id)}
                className={`py-2 px-3 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  mobileTab === cat.id
                    ? "bg-gold text-obsidian font-semibold"
                    : "text-ivory/70 hover:text-ivory"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="mt-4">
            <ServiceCard
              cat={activeMobileCategory}
              onSelectService={onSelectService}
            />
          </div>
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-5">
          {SERVICE_CATEGORIES.map((cat, idx) => (
            <FadeUp key={cat.id} delay={idx * 0.05}>
              <ServiceCard cat={cat} onSelectService={onSelectService} />
            </FadeUp>
          ))}
        </div>

        {/* Minimal Extras Line */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-ivory/70">
          {EXTRA_SERVICES.map((extra) => (
            <span key={extra.name} className="inline-flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-magenta" />
              <span>{extra.name}</span>
              {extra.note && (
                <span className="text-[10px] text-gold-light font-medium">
                  ({extra.note})
                </span>
              )}
            </span>
          ))}
        </div>

        <p className="mt-2.5 text-center text-[11px] text-ivory/45">
          {PRICE_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
