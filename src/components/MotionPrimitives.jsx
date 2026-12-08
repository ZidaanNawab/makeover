import { motion } from "framer-motion";

export function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.36, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
  titleAccent = "default",
}) {
  const alignClass = align === "left" ? "text-left" : "text-center mx-auto";

  const eyebrowColor =
    tone === "light"
      ? "text-plum"
      : tone === "magenta"
        ? "text-ivory"
        : "text-gold-light";

  const titleColor =
    titleAccent === "gold"
      ? "gold-text"
      : tone === "light"
        ? "text-black"
        : "text-white";

  const subtitleColor =
    tone === "light"
      ? "text-black"
      : tone === "magenta"
        ? "text-white"
        : "text-ivory";

  return (
    <div className={`max-w-3xl mb-8 md:mb-10 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`block font-display text-[18px] uppercase tracking-[0.16em] font-bold mb-2 ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-[36px] md:text-[56px] font-bold leading-[1.12] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-[20px] md:text-[22px] leading-[1.6] font-medium ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
