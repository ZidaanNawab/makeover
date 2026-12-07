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
    <section
      id="gallery"
      className="bg-black text-ivory py-12 sm:py-16 border-t-2 border-b-2 border-gold"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Portfolio"
          title="Recent Looks"
          tone="dark"
          titleAccent="gold"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <FadeUp key={item.id} delay={idx * 0.03}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-gold hover:border-gold-light bg-black text-left focus:outline-none focus:ring-2 focus:ring-gold cursor-pointer"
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
                <div className="absolute inset-x-0 bottom-0 bg-black/85 border-t border-gold/40 px-4 py-3">
                  <span className="text-[18px] md:text-[20px] font-semibold text-gold-light block">
                    {item.category}
                  </span>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[56px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full border-2 border-gold bg-black hover:bg-gold/10 text-[20px] font-bold text-gold-light transition-colors"
          >
            <InstagramIcon className="w-5 h-5 text-magenta shrink-0" />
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
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.category}
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative max-w-lg w-full rounded-3xl overflow-hidden border-2 border-gold bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-12 h-12 rounded-full bg-black/90 border-2 border-gold text-gold-light flex items-center justify-center hover:bg-plum cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative aspect-square bg-black">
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/85 border-2 border-gold text-gold-light flex items-center justify-center hover:bg-plum cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/85 border-2 border-gold text-gold-light flex items-center justify-center hover:bg-plum cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t-2 border-gold/50">
                <p className="font-serif text-[26px] font-bold text-gold-light">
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
                  className="min-h-[56px] inline-flex items-center justify-center px-6 rounded-full bg-magenta hover:bg-plum text-white text-[20px] font-bold"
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
