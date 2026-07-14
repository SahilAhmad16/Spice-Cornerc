import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";
import { galleryImages } from "../../data/restaurant";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  function close() {
    setActiveIndex(null);
  }
  function next(e?: React.MouseEvent) {
    e?.stopPropagation();
    setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));
  }
  function prev(e?: React.MouseEvent) {
    e?.stopPropagation();
    setActiveIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length));
  }

  return (
    <section className="relative bg-[#0f0d0b] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments captured, one plate at a time"
          description="A cinematic glimpse into our kitchen, our tables and the food that brings people together."
          light
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-[160px] sm:auto-rows-[220px]">
          {galleryImages.map((img, i) => (
            <Reveal
              key={img.src + i}
              delay={(i % 4) * 0.08}
              className={`${img.tall ? "row-span-2" : "row-span-1"} ${i === 0 ? "col-span-2 sm:col-span-2" : ""}`}
            >
              <button
                onClick={() => setActiveIndex(i)}
                className="group relative h-full w-full overflow-hidden rounded-2xl block"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
                  <Expand
                    size={22}
                    className="text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-400"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center px-4"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-ink transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <button
              onClick={prev}
              className="absolute left-3 sm:left-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-ink transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 sm:right-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-ink transition-colors"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
            <motion.img
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              src={galleryImages[activeIndex].src}
              alt={galleryImages[activeIndex].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
