import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { useEffect } from "react";
import { InstagramIcon } from "../components/Icons";
import { QR_PAGE_DATA } from "../data/links";
import { getTrafficSource, trackEvent } from "../utils/booking";

const ICON_MAP = {
  star: Star,
  whatsapp: MessageCircle,
  instagram: InstagramIcon,
  globe: Globe,
};

export function QrPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = QR_PAGE_DATA.pageTitle;

    let robotsMeta = document.querySelector('meta[name="robots"]');
    const createdMeta = !robotsMeta;
    const previousContent = robotsMeta?.getAttribute("content") ?? null;

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", "noindex");

    trackEvent("qr_page_view", { src: getTrafficSource() });

    return () => {
      document.title = previousTitle;
      if (createdMeta && robotsMeta?.parentNode) {
        robotsMeta.parentNode.removeChild(robotsMeta);
      } else if (robotsMeta && previousContent !== null) {
        robotsMeta.setAttribute("content", previousContent);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-plum to-black text-ivory flex flex-col items-center justify-between px-4 py-6 sm:py-10 relative overflow-hidden">
      {/* Soft magenta glow behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-magenta/35 blur-[110px]"
      />

      <main className="relative z-10 w-full max-w-[480px] flex-1 flex flex-col justify-center">
        {/* Header / Brand Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="text-center flex flex-col items-center"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-magenta/40 blur-xl"
            />
            <Sparkles
              aria-hidden="true"
              className="absolute -top-2 -right-3 w-5 h-5 text-gold-light sparkle-anim"
            />
            <Sparkles
              aria-hidden="true"
              className="absolute bottom-1 -left-3 w-4 h-4 text-gold sparkle-anim"
            />
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-gold bg-black p-1 shadow-[0_0_30px_rgba(212,175,55,0.28)] overflow-hidden">
              <img
                src={QR_PAGE_DATA.logoSrc}
                alt={QR_PAGE_DATA.logoAlt}
                width={128}
                height={128}
                decoding="async"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          <h1 className="mt-4 font-serif text-[34px] sm:text-[40px] font-bold leading-tight gold-text">
            {QR_PAGE_DATA.title}
          </h1>
          <p className="mt-1 text-[18px] font-semibold tracking-[0.18em] text-gold-light">
            {QR_PAGE_DATA.tagline}
          </p>
          <p className="mt-1.5 text-[18px] font-medium text-ivory leading-snug">
            {QR_PAGE_DATA.subtitle}
          </p>
        </motion.div>

        {/* Thin Gold Foil Divider */}
        <div className="gold-divider my-5 sm:my-6" />

        {/* 4 Full-Width Action Buttons */}
        <div className="space-y-3.5">
          {QR_PAGE_DATA.links.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Globe;
            const isPrimary = item.variant === "primary";

            return (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent(item.eventName, { source: "qr_link_hub" })
                }
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: 0.06 + idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group w-full min-h-[64px] rounded-2xl px-5 py-3.5 flex items-center justify-between gap-3 text-[20px] font-bold border-2 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] hover:shadow-[0_10px_28px_rgba(212,175,55,0.35)] ${
                  isPrimary
                    ? "bg-magenta hover:bg-plum text-white border-gold"
                    : "bg-ivory hover:bg-white text-black border-gold"
                }`}
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <Icon
                    className={`w-6 h-6 shrink-0 ${
                      isPrimary ? "text-white fill-white/20" : "text-plum"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                <ArrowUpRight
                  className={`w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isPrimary ? "text-gold-light" : "text-plum"
                  }`}
                  aria-hidden="true"
                />
              </motion.a>
            );
          })}
        </div>

        {/* First-time offer line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.28 }}
          className="mt-5 text-center"
        >
          <a
            href={QR_PAGE_DATA.offerUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("qr_whatsapp", { source: "qr_offer_line" })
            }
            className="inline-block text-[18px] font-semibold text-gold-light hover:text-white underline decoration-gold/70 underline-offset-4 transition-colors leading-relaxed"
          >
            {QR_PAGE_DATA.offerText}
          </a>
        </motion.div>
      </main>

      {/* Page Footer */}
      <footer className="relative z-10 w-full max-w-[480px] pt-6 mt-4 border-t border-gold/35 text-center space-y-1">
        <p className="text-[18px] font-medium text-ivory">
          {QR_PAGE_DATA.copyright}
        </p>
        {QR_PAGE_DATA.credit && (
          <p className="text-[18px] font-medium text-ivory/80">
            {QR_PAGE_DATA.credit}
          </p>
        )}
      </footer>
    </div>
  );
}
