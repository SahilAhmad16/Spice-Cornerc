import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../../components/SectionHeading";
import { reviews } from "../../data/restaurant";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, []);

  const review = reviews[index];

  return (
    <section className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Guest Stories"
          title="Loved by our neighbours in Lucknow"
          description="Real words from the people who make Spice Corner what it is."
        />

        <div className="relative mt-16">
          <div className="relative rounded-[32px] bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] px-8 sm:px-14 py-12 sm:py-16 text-center overflow-hidden">
            <Quote className="mx-auto text-accent/30" size={40} />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mt-6 font-display text-xl sm:text-2xl leading-relaxed text-ink text-balance">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-7 flex items-center justify-center gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} strokeWidth={1.4} />
                  ))}
                </div>
                <p className="mt-4 text-sm font-semibold tracking-wide text-muted uppercase">{review.name}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={() => setIndex((i) => (i - 1 + reviews.length) % reviews.length)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink hover:border-accent hover:text-accent transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-400 ${
                    i === index ? "w-8 bg-accent" : "w-1.5 bg-ink/15"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => (i + 1) % reviews.length)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink hover:border-accent hover:text-accent transition-colors"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
