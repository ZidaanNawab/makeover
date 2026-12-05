import { MessageCircle } from "lucide-react";
import { CLASSES_DATA } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { FadeUp } from "./MotionPrimitives";

export function ClassesSection() {
  return (
    <section id="classes" className="py-8 sm:py-12">
      <div className="gold-divider mb-8 sm:mb-12" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="rounded-2xl bg-charcoal/70 border border-white/10 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <span className="block text-[10px] uppercase tracking-[0.28em] text-gold-light/80 font-medium mb-1.5">
                {CLASSES_DATA.eyebrow}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ivory leading-tight">
                {CLASSES_DATA.title}
              </h2>
              <a
                href={buildWhatsAppUrl(CLASSES_DATA.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { source: "classes_enquire" })
                }
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/45 text-xs font-medium text-gold-light hover:bg-gold/10 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {CLASSES_DATA.ctaText}
              </a>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 flex-1">
              {CLASSES_DATA.tracks.map((track) => (
                <div
                  key={track.title}
                  className="rounded-xl bg-obsidian/70 border border-white/[0.08] p-4"
                >
                  <span className="text-[10px] uppercase tracking-[0.18em] text-magenta-soft font-medium">
                    {track.tag}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-ivory mt-1">
                    {track.title}
                  </h3>
                  <p className="mt-1 text-xs text-ivory/60 leading-relaxed">
                    {track.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
