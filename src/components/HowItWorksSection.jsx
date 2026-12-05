import { HOW_IT_WORKS_STEPS } from "../data/services";
import { FadeUp } from "./MotionPrimitives";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-6 sm:py-10">
      <div className="gold-divider mb-6 sm:mb-10" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 rounded-2xl border border-white/[0.08] bg-charcoal/60">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="px-4 py-3.5 sm:px-6 sm:py-5 flex sm:flex-col items-center sm:items-start gap-3.5 sm:gap-1.5"
              >
                <span className="font-serif italic text-xl sm:text-2xl text-gold-light shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-ivory leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ivory/55 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
