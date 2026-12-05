import { motion } from "framer-motion";

export function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = "center" }) {
  const alignClass = align === "left" ? "text-left" : "text-center mx-auto";
  return (
    <div className={`max-w-2xl mb-8 md:mb-10 ${alignClass}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold-light font-semibold mb-2">
          <span className="w-5 h-px bg-gradient-to-r from-transparent to-gold" />
          {eyebrow}
          <span className="w-5 h-px bg-gradient-to-l from-transparent to-gold" />
        </span>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ivory">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base text-ivory/70 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
