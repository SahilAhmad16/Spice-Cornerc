import { Phone, MapPin, Clock, Car, PackageCheck, UtensilsCrossed, Navigation } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import FAQAccordion from "../components/FAQAccordion";
import InstagramSection from "../sections/shared/InstagramSection";
import { business } from "../data/restaurant";

const services = [
  { icon: UtensilsCrossed, title: "Dine In", text: "Settle into our warm, relaxed dining room for a full table-service experience." },
  { icon: Car, title: "Drive Through", text: "Quick and convenient — pick up your favourites without leaving your car." },
  { icon: PackageCheck, title: "No Contact Delivery", text: "Safe, hygienic delivery straight to your doorstep, just a call away." },
];

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapsQuery)}`;

export default function Visit() {
  return (
    <div>
      <PageHero
        image="/images/exterior.jpg"
        eyebrow="Find Us"
        title="Visit Spice Corner"
        subtitle="Tucked inside Umaima Market, Pani Gaon — come by for a warm meal any day of the week, till midnight."
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href={`tel:${business.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-accent/30 hover:bg-accent-dark hover:scale-[1.03] transition-all"
          >
            <Phone size={16} /> Call Now
          </a>
          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white hover:text-ink transition-all"
          >
            <Navigation size={16} /> Get Directions
          </a>
        </div>
      </PageHero>

      {/* Contact info + map */}
      <section className="bg-bg py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-[32px] bg-[#0f0d0b] text-white p-9 sm:p-11 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase font-semibold text-accent-light">
                  <span className="h-px w-8 bg-current opacity-70" /> Contact
                </span>
                <h3 className="font-display mt-5 text-3xl">Get in touch</h3>

                <ul className="mt-10 space-y-7 text-sm">
                  <li className="flex gap-4">
                    <MapPin size={20} className="shrink-0 text-accent-light" />
                    <span className="text-white/75 leading-relaxed">{business.address.full}</span>
                  </li>
                  <li className="flex gap-4">
                    <Phone size={20} className="shrink-0 text-accent-light" />
                    <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="text-white/85 hover:text-accent-light transition-colors">
                      {business.phone}
                    </a>
                  </li>
                  <li className="flex gap-4">
                    <Clock size={20} className="shrink-0 text-accent-light" />
                    <span className="text-white/75">{business.hours}</span>
                  </li>
                </ul>
              </div>

              <div className="mt-12 flex flex-wrap gap-3">
                {business.services.map((s) => (
                  <span key={s} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/70">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <div className="relative h-full min-h-[420px] rounded-[32px] overflow-hidden border border-black/[0.06] shadow-sm">
              <iframe
                title="Spice Corner Location Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&z=15&output=embed`}
                className="absolute inset-0 h-full w-full grayscale-[15%] contrast-[1.05]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={mapsLink}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink shadow-xl hover:bg-accent hover:text-white transition-colors"
              >
                <Navigation size={15} /> Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#fbf7f1] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <SectionHeading eyebrow="How To Enjoy" title="Dine your way" description="However suits your day best, Spice Corner meets you there." />
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <div className="h-full rounded-3xl bg-card border border-black/[0.06] p-9 text-center shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-500">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <s.icon size={28} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display mt-6 text-xl text-ink">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <InstagramSection compact />

      {/* FAQ */}
      <section className="bg-bg py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <SectionHeading eyebrow="Good To Know" title="Frequently Asked Questions" />
          <div className="mt-14">
            <FAQAccordion />
          </div>
        </div>
      </section>
    </div>
  );
}
