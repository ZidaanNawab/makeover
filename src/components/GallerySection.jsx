import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  X,
} from "lucide-react";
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
    <section id="gallery" className="py-10 sm:py-14 relative">
      <div className="gold-divider mb-10 sm:mb-12" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Our Portfolio"
          title="Glam Transformations"
          subtitle="Bridal elegance, intricate mehandi, glossy hair & luxury nail artistry."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <FadeUp key={item.id} delay={idx * 0.04}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative w-full aspect-square rounded-2xl overflow-hidden border border-gold/35 hover:border-gold-light bg-charcoal text-left focus:outline-none focus:ring-2 focus:ring-gold cursor-pointer"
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
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-ivory">
                    {item.category}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-obsidian/70 border border-gold/45 flex items-center justify-center text-gold-light opacity-85 group-hover:opacity-100">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>

        {/* Instagram + WhatsApp CTA Row */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-magenta/70 bg-magenta/15 hover:bg-magenta/25 text-sm font-semibold text-ivory transition-colors"
          >
            <InstagramIcon className="w-4 h-4 text-magenta-soft" />
            Follow {SITE_CONFIG.instagramHandle}
          </a>
          <a
            href={buildWhatsAppUrl(
              "Hi Vishakha! I loved your gallery looks and want to enquire for a booking."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "gallery_cta" })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-gold/55 text-sm font-semibold text-gold-light hover:bg-gold/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Ask About a Look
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
              className="relative max-w-xl w-full rounded-2xl overflow-hidden border border-gold/50 bg-charcoal shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-obsidian/80 border border-gold/40 text-ivory flex items-center justify-center hover:bg-obsidian cursor-pointer"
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-obsidian/75 border border-gold/40 text-ivory flex items-center justify-center hover:bg-obsidian cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-obsidian/75 border border-gold/40 text-ivory flex items-center justify-center hover:bg-obsidian cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-3 border-t border-gold/20">
                <div>
                  <p className="font-serif text-base font-bold text-gold-light">
                    {activeItem.category}
                  </p>
                  <p className="text-xs text-ivory/70 line-clamp-1">
                    {activeItem.alt}
                  </p>
                </div>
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
                  className="shrink-0 px-4 py-2 rounded-full bg-magenta text-white text-xs font-semibold hover:bg-magenta-soft"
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
