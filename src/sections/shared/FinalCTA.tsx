import { Link } from "react-router-dom";
import { Phone, MapPin } from "lucide-react";
import Reveal from "../../components/Reveal";
import { business } from "../../data/restaurant";

export default function FinalCTA() {
  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      <img
        src="/images/dish-nihari.jpg"
        alt="Signature dish at Spice Corner"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/70" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 sm:px-8 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold text-accent-light">
            <span className="h-px w-8 bg-current opacity-70" /> Join Us Today
          </span>
          <h2 className="font-display mt-5 text-4xl sm:text-5xl md:text-6xl text-white leading-tight text-balance">
            Ready to Experience
            <br /> Authentic Flavours?
          </h2>
          <p className="mt-6 text-white/70 max-w-lg mx-auto text-base sm:text-lg">
            Walk in, drive through, or have it delivered — however you choose to enjoy Spice Corner, we're
            ready to welcome you.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${business.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-accent/30 hover:bg-accent-dark hover:scale-[1.03] transition-all"
            >
              <Phone size={16} /> Call Now
            </a>
            <Link
              to="/visit"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md hover:bg-white hover:text-ink transition-all"
            >
              <MapPin size={16} /> Visit Us
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
