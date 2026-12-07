import { Crown, MapPin, Sparkles } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "../data/services";
import { FadeUp } from "./MotionPrimitives";

const STEP_ICONS = [Sparkles, MapPin, Crown];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-ivory text-black py-10 sm:py-14 border-t-2 border-b-2 border-gold"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || Sparkles;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border-2 border-gold p-6 flex flex-col gap-3 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-xl bg-black border-2 border-gold flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-gold" aria-hidden="true" />
                    </div>
                    {/* Gold step number on black pill for strict WCAG AA contrast */}
                    <span className="px-3.5 py-1 rounded-full bg-black border-2 border-gold font-serif text-[20px] font-bold text-gold-light">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="font-serif text-[28px] md:text-[32px] font-bold text-black leading-[1.2] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-[20px] md:text-[22px] leading-[1.6] font-medium text-black">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
