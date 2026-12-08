import { MessageCircle } from "lucide-react";
import { Fragment } from "react";
import {
  QUOTE_NOTE,
  SERVICE_CATEGORIES,
  SPECIAL_SERVICES,
} from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

function getCardStyle(accent) {
  if (accent === "rose") {
    // Distinct accent for Beauty using blush header highlight + same 2px gold border
    return {
      card: "bg-ivory border-2 border-gold shadow-[0_12px_32px_rgba(138,0,80,0.22)]",
      badge: "bg-blush border-2 border-plum text-plum",
      dot: "bg-magenta",
    };
  }
  if (accent === "magenta") {
    return {
      card: "bg-ivory border-2 border-gold shadow-[0_12px_32px_rgba(11,11,11,0.2)]",
      badge: "bg-plum text-white border-2 border-plum",
      dot: "bg-plum",
    };
  }
  return {
    card: "bg-ivory border-2 border-gold shadow-[0_12px_32px_rgba(11,11,11,0.18)]",
    badge: "bg-white border-2 border-gold text-plum",
    dot: "bg-plum",
  };
}

function ServiceCard({ cat }) {
  const styles = getCardStyle(cat.accent);

  return (
    <article
      className={`flex flex-col h-full rounded-3xl p-6 sm:p-8 transition-transform duration-200 hover:-translate-y-1 ${styles.card}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          {/* Card title: 28px mobile / 32px desktop, plum text on ivory */}
          <h3 className="font-serif text-[28px] md:text-[32px] font-bold text-plum leading-[1.2]">
            {cat.title}
          </h3>
          <p className="text-[18px] md:text-[20px] font-medium text-black mt-1">
            {cat.subtitle}
          </p>
        </div>
        <span
          className={`text-[18px] font-semibold px-3.5 py-1 rounded-full shrink-0 ${styles.badge}`}
        >
          {cat.badge}
        </span>
      </div>

      {/* Service List: 20px+ black text on ivory */}
      <ul className="space-y-2.5 text-[20px] md:text-[22px] leading-[1.6] font-medium text-black mb-7">
        {cat.services.map((service) => (
          <li key={service} className="flex items-start gap-3">
            <span
              className={`w-2.5 h-2.5 rounded-full mt-3 shrink-0 ${styles.dot}`}
            />
            <span>{service}</span>
          </li>
        ))}
      </ul>

      {/* Magenta Book Slot WhatsApp button (20px bold, min-h 56px) */}
      <div className="mt-auto pt-4 border-t-2 border-gold/50">
        <a
          href={buildWhatsAppUrl(cat.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", {
              source: `service_card_${cat.id}`,
            })
          }
          className="w-full min-h-[56px] inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-full bg-magenta hover:bg-plum text-white font-bold text-[20px] transition-colors"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          Book Slot
        </a>
      </div>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-magenta text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Our Menu"
          title="Signature Services"
          subtitle="Door-to-door home service across Nagpur."
          tone="magenta"
        />

        {/* 1 column on mobile, 2x2 grid on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_CATEGORIES.map((cat, idx) => (
            <FadeUp key={cat.id} delay={idx * 0.04}>
              <ServiceCard cat={cat} />
            </FadeUp>
          ))}
        </div>

        {/* SPECIAL SERVICES Strip */}
        <FadeUp delay={0.08}>
          <div className="mt-10 pt-2">
            <div className="gold-divider mb-7" />
            <p className="font-display text-center text-[20px] md:text-[22px] uppercase tracking-[0.18em] text-white font-bold mb-5">
              SPECIAL SERVICES
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
              {SPECIAL_SERVICES.map((item, idx) => (
                <Fragment key={item}>
                  <span className="inline-flex items-center px-5 py-2.5 rounded-full bg-ivory border-2 border-gold text-black font-semibold text-[18px] md:text-[20px] shadow-sm">
                    {item}
                  </span>
                  {idx < SPECIAL_SERVICES.length - 1 && (
                    <span
                      className="text-white text-[22px] font-bold"
                      aria-hidden="true"
                    >
                      &bull;
                    </span>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </FadeUp>

        <p className="mt-6 text-center text-[20px] md:text-[22px] font-semibold text-white">
          {QUOTE_NOTE}
        </p>
      </div>
    </section>
  );
}
