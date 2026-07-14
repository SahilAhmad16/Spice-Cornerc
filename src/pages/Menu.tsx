import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHero from "../components/PageHero";
import MenuCard from "../components/MenuCard";
import SectionHeading from "../components/SectionHeading";
import FinalCTA from "../sections/shared/FinalCTA";
import { menu } from "../data/restaurant";

type MainTab = "food" | "beverages";
type FoodTab = "veg" | "nonveg";

const VegBadge = () => (
  <span className="flex h-3.5 w-3.5 items-center justify-center border-2 border-green-600 rounded-[3px]">
    <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
  </span>
);
const NonVegBadge = () => (
  <span className="flex h-3.5 w-3.5 items-center justify-center border-2 border-red-600 rounded-[3px]">
    <span className="h-0 w-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-red-600" />
  </span>
);

export default function Menu() {
  const [tab, setTab] = useState<MainTab>("food");
  const [foodTab, setFoodTab] = useState<FoodTab>("nonveg");

  return (
    <div>
      <PageHero
        image="/images/dish-biryani.jpg"
        eyebrow="The Menu"
        title="Explore Our Menu"
        subtitle="Every dish rooted in Awadhi tradition — grilled over open flame, simmered low and slow, and served with genuine warmth."
      />

      <section className="relative bg-bg py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          {/* Main tabs */}
          <div className="flex justify-center">
            <div className="inline-flex rounded-full bg-white border border-black/[0.07] p-1.5 shadow-sm">
              {(["food", "beverages"] as MainTab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative rounded-full px-7 py-3 text-sm font-semibold capitalize transition-colors duration-300 ${
                    tab === t ? "text-white" : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {tab === t && (
                    <motion.span
                      layoutId="main-tab-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{t === "food" ? "Food" : "Beverages"}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {tab === "food" ? (
              <motion.div
                key="food"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mt-10 flex justify-center gap-3">
                  {(["nonveg", "veg"] as FoodTab[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setFoodTab(t)}
                      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                        foodTab === t
                          ? "border-accent bg-accent/10 text-accent-dark"
                          : "border-black/10 text-muted hover:border-accent/40"
                      }`}
                    >
                      {t === "veg" ? <VegBadge /> : <NonVegBadge />}
                      {t === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={foodTab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4 }}
                    className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5"
                  >
                    {(foodTab === "veg" ? menu.food.veg : menu.food.nonVeg).map((item, i) => (
                      <MenuCard key={item.name} item={item} index={i} />
                    ))}
                  </motion.div>
                </AnimatePresence>

                {/* Breads */}
                <div className="mt-24">
                  <SectionHeading eyebrow="Tandoor Fresh" title="Breads &amp; Accompaniments" align="left" className="mx-0" />
                  <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {menu.breads.map((item, i) => (
                      <MenuCard key={item.name} item={item} index={i} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="beverages"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {menu.beverages.map((item, i) => (
                  <MenuCard key={item.name} item={item} index={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-16 text-center text-xs text-muted tracking-wide">
            Prices available in-store &amp; on call · Menu items subject to seasonal availability
          </p>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
