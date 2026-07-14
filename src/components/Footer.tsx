import { Link } from "react-router-dom";
import { MapPin, Phone, Clock } from "lucide-react";
import InstagramIcon from "./icons/InstagramIcon";
import { business } from "../data/restaurant";

export default function Footer() {
  return (
    <footer className="bg-[#0f0d0b] text-white/80">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 text-accent font-display text-lg">
              SC
            </span>
            <div>
              <p className="font-display text-2xl text-white">Spice Corner</p>
              <p className="text-xs tracking-[0.25em] uppercase text-white/50">स्पाइस कॉर्नर</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
            A cherished corner of Lucknow serving authentic Awadhi flavours since day one —
            crafted with fresh ingredients, time-honoured recipes and warm hospitality.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={business.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 hover:border-accent hover:text-accent transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon size={16} />
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapsQuery)}`}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 hover:border-accent hover:text-accent transition-colors"
              aria-label="Google Maps"
            >
              <MapPin size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">Navigate</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
            <li><Link to="/menu" className="hover:text-accent transition-colors">Menu</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
            <li><Link to="/visit" className="hover:text-accent transition-colors">Visit Us</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">Contact</p>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin size={16} className="shrink-0 mt-0.5 text-accent" />
              <span>{business.address.line1}, {business.address.line2}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="shrink-0 mt-0.5 text-accent" />
              <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="hover:text-accent transition-colors">{business.phone}</a>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="shrink-0 mt-0.5 text-accent" />
              <span>{business.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Spice Corner. All rights reserved.</p>
          <p>Crafted with care for authentic Awadhi dining.</p>
        </div>
      </div>
    </footer>
  );
}
