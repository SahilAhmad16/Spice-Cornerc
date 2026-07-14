import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  image: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export default function PageHero({ image, eyebrow, title, subtitle, children }: Props) {
  return (
    <section className="relative h-[62vh] min-h-[460px] w-full overflow-hidden flex items-end">
      <motion.img
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 pb-16 sm:pb-20">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold text-accent-light"
        >
          <span className="h-px w-8 bg-current opacity-70" />
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="font-display mt-4 text-4xl sm:text-6xl md:text-7xl text-white leading-[1.05] text-balance"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-5 max-w-xl text-white/75 text-base sm:text-lg leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
