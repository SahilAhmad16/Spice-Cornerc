import { motion } from "framer-motion";
import type { MenuItem } from "../data/restaurant";

export default function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex items-center gap-5 rounded-2xl bg-card border border-black/[0.06] p-4 sm:p-5 transition-all duration-400 hover:shadow-[0_20px_45px_-20px_rgba(217,119,6,0.3)] hover:-translate-y-1"
    >
      {item.image ? (
        <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      ) : (
        <div className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent font-display text-2xl">
          {item.name.charAt(0)}
        </div>
      )}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg text-ink truncate">{item.name}</h3>
          {item.tag && (
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-dark">
              {item.tag}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted line-clamp-2">{item.description}</p>
      </div>
    </motion.div>
  );
}
