import { motion } from "framer-motion";
import Reveal from "../../components/Reveal";

export default function Experience() {
  return (
    <section className="relative bg-bg py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative">
            <motion.div
              className="absolute -top-8 -left-8 h-24 w-24 rounded-full bg-accent/10 blur-xl animate-float-slow hidden sm:block"
            />
            <motion.div
              className="absolute -bottom-10 -right-6 h-32 w-32 rounded-full bg-accent/15 blur-2xl animate-float-slower hidden sm:block"
            />
            <div className="relative rounded-[32px] overflow-hidden shadow-[0_30px_70px_-25px_rgba(0,0,0,0.35)]">
              <img
                src="/images/interior.jpg"
                alt="Warm dining interior at Spice Corner, Lucknow"
                loading="lazy"
                className="w-full h-[520px] object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 hidden md:flex items-center gap-4 rounded-2xl bg-white px-6 py-5 shadow-2xl border border-black/5 max-w-[240px]">
              <div className="font-display text-3xl text-accent">4.3★</div>
              <p className="text-xs leading-snug text-muted">
                Rated by 175+ guests across Lucknow for taste and hospitality.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold text-accent">
            <span className="h-px w-8 bg-current opacity-70" /> The Experience
          </span>
          <h2 className="font-display mt-5 text-3xl sm:text-4xl md:text-5xl leading-tight text-ink text-balance">
            A cosy corner, built around
            <span className="italic text-accent"> genuine flavour</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted">
            Tucked inside Umaima Market in Pani Gaon, Spice Corner began as a small eatery with a simple
            promise — cook everything the way it's always been done, with patience, fresh ingredients and
            real spice. Today, that same promise fills every plate we serve, from smoky tandoori kebabs to
            slow-simmered nihari.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
            Whether you're stopping in for a quick bite, driving through, or settling in for a long, leisurely
            dinner with family, our team treats every guest with the same warmth that's made us a neighbourhood
            favourite.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 max-w-sm">
            <div>
              <p className="font-display text-3xl text-ink">175+</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted">Happy Reviews</p>
            </div>
            <div>
              <p className="font-display text-3xl text-ink">Daily</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted">Fresh Preparations</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
