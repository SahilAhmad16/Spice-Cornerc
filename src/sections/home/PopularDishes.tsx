import { useRef, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";

const dishes = [
  {
    name: "Chicken Tikka",
    description: "Char-grilled overnight in yogurt and Kashmiri chilli, served sizzling with mint chutney.",
    image: "/images/dish-tikka.jpg",
    tag: "Signature",
  },
  {
    name: "Mutton Biryani",
    description: "Long-grain basmati dum-cooked with tender mutton, saffron and hand-ground spices.",
    image: "/images/dish-biryani.jpg",
    tag: "Chef Special",
  },
  {
    name: "Seekh Kebab",
    description: "Hand-pounded mince layered with herbs, smoked to perfection in the open flame.",
    image: "/images/dish-kebab.jpg",
    tag: "Fan Favourite",
  },
  {
    name: "Mutton Nihari",
    description: "A Lucknowi classic — slow braised overnight into a deep, richly spiced curry.",
    image: "/images/dish-nihari.jpg",
    tag: "Signature",
  },
];

function TiltCard({ dish }: { dish: (typeof dishes)[number] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`,
    });
  }

  function onLeave() {
    setStyle({ transform: "perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)" });
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onLeave}
      style={style}
      className="group relative rounded-[28px] bg-card overflow-hidden shadow-[0_10px_40px_-16px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-out"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold tracking-wide text-accent-dark">
          {dish.tag}
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl text-ink">{dish.name}</h3>
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-accent opacity-0 -translate-x-2 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{dish.description}</p>
      </div>
    </div>
  );
}

export default function PopularDishes() {
  return (
    <section className="relative bg-[#fbf7f1] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <SectionHeading
            align="left"
            eyebrow="Popular Dishes"
            title="Flavours our guests keep coming back for"
            className="mx-0"
          />
          <Reveal delay={0.2}>
            <Link
              to="/menu"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-all hover:border-accent hover:text-accent"
            >
              Full Menu <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {dishes.map((dish, i) => (
            <Reveal key={dish.name} delay={i * 0.1}>
              <TiltCard dish={dish} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:hidden">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink"
          >
            Full Menu <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
