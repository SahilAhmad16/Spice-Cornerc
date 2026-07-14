import { Leaf, ChefHat, HeartHandshake, Sofa } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";

const features = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "Sourced daily and prepared with care, every ingredient is chosen for freshness and flavour.",
  },
  {
    icon: ChefHat,
    title: "Authentic Recipes",
    description: "Time-honoured Awadhi recipes passed down through generations, kept true to tradition.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    description: "Every guest is welcomed like family — attentive, genuine and full of warmth.",
  },
  {
    icon: Sofa,
    title: "Comfortable Dining",
    description: "A relaxed, inviting space designed for unhurried, memorable meals with loved ones.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Why Spice Corner"
          title="Crafted for moments worth savouring"
          description="Four simple promises guide everything we serve — from the first aroma to the last bite."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.12}>
              <div className="group relative h-full rounded-3xl bg-card border border-black/[0.06] p-8 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(217,119,6,0.25)]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-white group-hover:rotate-6">
                  <f.icon size={26} strokeWidth={1.6} />
                </div>
                <h3 className="font-display mt-6 text-xl text-ink">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.description}</p>
                <div className="absolute bottom-0 left-8 right-8 h-px scale-x-0 bg-accent/40 transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
