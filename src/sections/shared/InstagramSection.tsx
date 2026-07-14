import { ArrowUpRight } from "lucide-react";
import Reveal from "../../components/Reveal";
import InstagramIcon from "../../components/icons/InstagramIcon";
import { business } from "../../data/restaurant";

const previewImages = [
  "/images/dish-tikka.jpg",
  "/images/dish-biryani.jpg",
  "/images/dish-kebab.jpg",
  "/images/gallery-tandoor.jpg",
  "/images/dish-nihari.jpg",
  "/images/gallery-bread.jpg",
];

export default function InstagramSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`relative bg-[#fbf7f1] ${compact ? "py-20" : "py-24 sm:py-32"}`}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-8 mb-14">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold text-accent">
                <span className="h-px w-8 bg-current opacity-70" /> Follow Along
              </span>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl md:text-5xl text-ink text-balance">
                @ the table with Spice Corner
              </h2>
              <p className="mt-3 text-muted max-w-md">
                Behind-the-scenes kitchen moments, new dishes and daily specials — straight from our Instagram.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-3xl bg-white border border-black/[0.06] px-6 py-5 shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-light via-accent to-accent-dark text-white">
                <InstagramIcon size={24} />
              </span>
              <div>
                <p className="font-display text-lg text-ink">{business.instagramHandle}</p>
                <p className="text-xs text-muted">Spice Corner · Lucknow</p>
              </div>
              <a
                href={business.instagram}
                target="_blank"
                rel="noreferrer"
                className="ml-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-dark transition-colors"
              >
                Follow <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {previewImages.map((src, i) => (
            <Reveal key={src + i} delay={i * 0.06}>
              <a
                href={business.instagram}
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-2xl"
              >
                <img
                  src={src}
                  alt="Spice Corner Instagram preview"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-accent/0 group-hover:bg-accent/60 transition-colors duration-400">
                  <InstagramIcon
                    size={20}
                    className="text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
