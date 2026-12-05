import { motion } from "framer-motion";

export function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = "center" }) {
  const alignClass = align === "left" ? "text-left" : "text-center mx-auto";
  return (
    <div className={`max-w-xl mb-6 sm:mb-9 ${alignClass}`}>
      {eyebrow && (
        <span className="block text-[10px] uppercase tracking-[0.28em] text-gold-light/80 font-medium mb-1.5">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.08] text-ivory">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-xs sm:text-sm text-ivory/60 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
