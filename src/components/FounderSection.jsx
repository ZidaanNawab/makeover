import { FOUNDER_DATA } from "../data/services";
import { FadeUp } from "./MotionPrimitives";

export function FounderSection() {
  return (
    <section
      id="founder"
      className="bg-plum text-ivory py-10 sm:py-12 border-t-2 border-gold"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="rounded-3xl bg-ivory text-black border-2 border-gold p-5 sm:p-7 shadow-xl flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7">
            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl border-2 border-gold overflow-hidden bg-black shrink-0 shadow-md">
              <img
                src={FOUNDER_DATA.imageSrc}
                alt={FOUNDER_DATA.imageAlt}
                width={320}
                height={320}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="text-center sm:text-left">
              <span className="block font-display text-[18px] uppercase tracking-[0.14em] font-bold text-plum">
                {FOUNDER_DATA.eyebrow}
              </span>
              <h2 className="mt-1 font-serif text-[28px] md:text-[32px] font-bold text-plum leading-[1.2]">
                {FOUNDER_DATA.name}
              </h2>
              <p className="mt-3 text-[20px] md:text-[22px] leading-[1.6] font-medium text-black">
                &ldquo;{FOUNDER_DATA.quote}&rdquo;
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
