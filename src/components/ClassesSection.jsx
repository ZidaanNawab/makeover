import { GraduationCap, MessageCircle, Palette, Sparkles } from "lucide-react";
import { CLASSES_DATA } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { FadeUp } from "./MotionPrimitives";

export function ClassesSection() {
  return (
    <section id="classes" className="py-10 sm:py-12 relative">
      <div className="gold-divider mb-10 sm:mb-12" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-surface via-charcoal to-obsidian border border-gold/40 p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-magenta/15 blur-3xl"
            />

            <div className="relative grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-gold-light font-semibold mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-magenta-soft" aria-hidden="true" />
                  {CLASSES_DATA.eyebrow}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
                  {CLASSES_DATA.title}
                </h2>
                <p className="mt-2.5 text-sm text-ivory/75 leading-relaxed">
                  {CLASSES_DATA.subtitle}
                </p>

                <a
                  href={buildWhatsAppUrl(CLASSES_DATA.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { source: "classes_enquire" })
                  }
                  className="mt-5 gold-foil-btn inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-obsidian shadow-md"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {CLASSES_DATA.ctaText}
                </a>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {CLASSES_DATA.tracks.map((track, index) => {
                  const Icon = index === 0 ? GraduationCap : Palette;
                  return (
                    <div
                      key={track.title}
                      className="rounded-2xl bg-obsidian/80 border border-gold/25 p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-magenta/15 border border-magenta/40 flex items-center justify-center">
                            <Icon
                              className="w-5 h-5 text-magenta-soft"
                              aria-hidden="true"
                            />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold/15 text-gold-light border border-gold/30">
                            {track.tag}
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-ivory">
                          {track.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-ivory/70 leading-relaxed">
                          {track.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
