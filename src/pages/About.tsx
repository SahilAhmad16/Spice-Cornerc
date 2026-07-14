import { Leaf, ChefHat, Users, ShieldCheck, Sparkles } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import FinalCTA from "../sections/shared/FinalCTA";

const values = [
  { icon: Leaf, title: "Fresh Ingredients", text: "Sourced daily from trusted local suppliers, never compromised." },
  { icon: ChefHat, title: "Experienced Chefs", text: "Decades of combined expertise in authentic Awadhi cooking." },
  { icon: Users, title: "Friendly Staff", text: "A team that treats every guest like a welcomed friend." },
  { icon: ShieldCheck, title: "Quality Service", text: "Consistent, careful preparation on every single order." },
];

const timeline = [
  { year: "The Beginning", text: "Spice Corner opened its doors in Umaima Market as a small, humble eatery with a big appetite for authentic flavour." },
  { year: "Building Trust", text: "Word spread through Pani Gaon and beyond — our tandoori kebabs and biryani became local favourites." },
  { year: "175+ Reviews", text: "Guests kept returning, and their kind words grew into a loyal community rating us 4.3★ across 175+ reviews." },
  { year: "Today", text: "We continue serving Lucknow daily till midnight — with Dine-In, Drive Through and No Contact Delivery." },
];

export default function About() {
  return (
    <div>
      <PageHero
        image="/images/about-chef.jpg"
        eyebrow="Our Story"
        title="Our Story"
        subtitle="A small corner in Lucknow, built on big flavour, honest ingredients, and a genuine love for feeding people well."
      />

      {/* Story */}
      <section className="bg-bg py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative rounded-[32px] overflow-hidden shadow-[0_30px_70px_-25px_rgba(0,0,0,0.35)]">
              <img
                src="/images/gallery-tandoor.jpg"
                alt="Chef preparing food in the tandoor at Spice Corner"
                loading="lazy"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold text-accent">
              <span className="h-px w-8 bg-current opacity-70" /> Who We Are
            </span>
            <h2 className="font-display mt-5 text-3xl sm:text-4xl md:text-5xl leading-tight text-ink text-balance">
              Rooted in tradition, served with heart
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted">
              Spice Corner (स्पाइस कॉर्नर) was born from a simple idea — that great food doesn't need to be
              complicated, only honest. Nestled in Umaima Market, Pani Gaon, we set out to bring the rich,
              layered flavours of Awadhi and North Indian cuisine to our neighbourhood, one plate at a time.
            </p>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
              From our slow-cooked nihari to our smoky tandoori kebabs, every recipe carries the patience and
              care of traditional cooking — nothing rushed, nothing shortcut. It's this dedication that has
              earned us a 4.3★ rating and the trust of over 175 guests across Lucknow.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision / Promise */}
      <section className="bg-[#fbf7f1] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading eyebrow="What Drives Us" title="Mission, Vision &amp; Our Promise" />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: "Our Mission",
                text: "To serve authentic, soulful Indian food that makes every guest feel at home, one warm plate at a time.",
              },
              {
                icon: ChefHat,
                title: "Our Vision",
                text: "To be Lucknow's most trusted neighbourhood kitchen — known for consistency, care and genuine flavour.",
              },
              {
                icon: ShieldCheck,
                title: "Quality Promise",
                text: "Fresh ingredients, time-tested recipes, and hygienic preparation — on every order, every single day.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.12}>
                <div className="h-full rounded-3xl bg-card border border-black/[0.06] p-8 shadow-sm hover:shadow-xl transition-shadow duration-500">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <item.icon size={24} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display mt-6 text-xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-bg py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading eyebrow="Our Journey" title="From a small eatery to a local favourite" />
          <div className="mt-16 relative pl-8 sm:pl-10">
            <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent/40 to-transparent" />
            <div className="space-y-12">
              {timeline.map((step, i) => (
                <Reveal key={step.year} delay={i * 0.1}>
                  <div className="relative">
                    <span className="absolute -left-8 sm:-left-10 top-1.5 h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-accent/15" />
                    <p className="font-display text-xl sm:text-2xl text-accent-dark">{step.year}</p>
                    <p className="mt-2 text-muted leading-relaxed max-w-xl">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#0f0d0b] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading eyebrow="Our Values" title="What we stand for, every single day" light />
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl bg-white/[0.04] border border-white/10 p-8 hover:bg-white/[0.07] transition-colors duration-500">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent-light">
                    <v.icon size={24} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display mt-6 text-xl text-white">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
