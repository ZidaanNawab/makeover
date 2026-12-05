import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { GALLERY_ITEMS, SITE_CONFIG } from "../data/services";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { InstagramIcon } from "./Icons";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="py-8 sm:py-12">
      <div className="gold-divider mb-8 sm:mb-12" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Portfolio"
          title="Recent Looks"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <FadeUp key={item.id} delay={idx * 0.03}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative w-full aspect-square rounded-xl overflow-hidden border border-white/10 hover:border-gold/45 bg-charcoal text-left focus:outline-none focus:ring-1 focus:ring-gold cursor-pointer"
                aria-label={`View ${item.category} photo`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
                />
                <span className="absolute left-3 bottom-2.5 text-[11px] sm:text-xs font-medium tracking-wide text-ivory/90">
                  {item.category}
                </span>
              </button>
            </FadeUp>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-magenta/60 text-xs font-medium text-ivory transition-colors"
          >
            <InstagramIcon className="w-3.5 h-3.5 text-magenta-soft" />
            Follow {SITE_CONFIG.instagramHandle}
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.category}
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative max-w-lg w-full rounded-2xl overflow-hidden border border-white/15 bg-charcoal shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-obsidian/80 border border-white/15 text-ivory flex items-center justify-center hover:bg-obsidian cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-square bg-obsidian">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-obsidian/75 border border-white/15 text-ivory flex items-center justify-center hover:bg-obsidian cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-obsidian/75 border border-white/15 text-ivory flex items-center justify-center hover:bg-obsidian cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-3 border-t border-white/10">
                <p className="font-serif text-lg font-medium text-ivory">
                  {activeItem.category}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hi Vishakha! I'd like to book a ${activeItem.category} session at AM's Makeover.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      source: "gallery_lightbox",
                      category: activeItem.category,
                    })
                  }
                  className="shrink-0 px-4 py-2 rounded-full bg-magenta text-white text-xs font-medium hover:bg-magenta-soft"
                >
                  Book Look
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
