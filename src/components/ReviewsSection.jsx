import { MessageCircle, Star } from "lucide-react";
import reviews from "../data/reviews.json";
import { buildWhatsAppUrl, trackEvent } from "../utils/booking";
import { FadeUp, SectionHeader } from "./MotionPrimitives";

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-blush text-black py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Client Love"
          title="What Our Clients Say"
          tone="light"
        />

        {/* Mobile: swipe carousel | Desktop: 2x2 grid */}
        <div className="flex md:grid md:grid-cols-2 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {reviews.map((review, idx) => (
            <FadeUp
              key={review.id}
              delay={idx * 0.04}
              className="shrink-0 w-[88%] sm:w-[75%] md:w-auto snap-center"
            >
              <article className="h-full flex flex-col justify-between rounded-3xl bg-white border-2 border-gold p-6 sm:p-8 shadow-sm">
                <div>
                  {/* 5 Gold Stars (icons on light bg) */}
                  <div
                    className="flex items-center gap-1.5 mb-4"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-6 h-6 text-gold fill-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* 20px+ Readable Review Quote in black */}
                  <p className="text-[20px] md:text-[22px] leading-[1.6] font-medium text-black">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t-2 border-gold/40 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-[26px] md:text-[30px] font-bold text-plum leading-tight">
                      {review.name}
                    </p>
                    <p className="text-[18px] font-medium text-black mt-0.5">
                      {review.area}, Nagpur
                    </p>
                  </div>
                  <span className="text-[18px] font-semibold px-3.5 py-1.5 rounded-full bg-blush border-2 border-gold text-plum">
                    {review.service}
                  </span>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>

        <p className="md:hidden mt-3 text-center text-[18px] font-semibold text-plum">
          Swipe for more reviews &rarr;
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href={buildWhatsAppUrl(
              "Hi Vishakha! I saw the client reviews and would like to book my look with AM's Makeover."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "reviews_cta" })
            }
            className="w-full sm:w-auto min-h-[56px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-magenta hover:bg-plum text-white text-[20px] font-bold shadow-md transition-colors"
          >
            <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            Book Your Look on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
