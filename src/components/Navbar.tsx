import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { business } from "../data/restaurant";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About Us" },
  { to: "/visit", label: "Visit Us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-white/75 backdrop-blur-xl shadow-[0_8px_30px_-15px_rgba(0,0,0,0.2)] border-b border-black/5"
            : "py-5 bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3 group">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 font-display text-lg ${
                scrolled ? "border-accent/40 text-accent" : "border-white/50 text-white"
              }`}
            >
              SC
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-lg sm:text-xl tracking-wide transition-colors duration-300 ${
                  scrolled ? "text-ink" : "text-white"
                }`}
              >
                Spice Corner
              </span>
              <span
                className={`text-[10px] sm:text-xs tracking-[0.25em] uppercase transition-colors duration-300 ${
                  scrolled ? "text-muted" : "text-white/70"
                }`}
              >
                स्पाइस कॉर्नर
              </span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `link-underline text-sm font-medium tracking-wide transition-colors duration-300 ${
                    scrolled ? (isActive ? "text-accent" : "text-ink/80 hover:text-ink") : isActive ? "text-accent-light" : "text-white/85 hover:text-white"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${business.phone.replace(/\s/g, "")}`}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                scrolled
                  ? "bg-accent text-white hover:bg-accent-dark shadow-lg shadow-accent/20"
                  : "bg-white/15 text-white border border-white/40 hover:bg-white hover:text-ink backdrop-blur-md"
              }`}
            >
              <Phone size={15} strokeWidth={2.4} />
              Call Now
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
              className={`lg:hidden flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                scrolled ? "border-ink/15 text-ink" : "border-white/40 text-white"
              }`}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-500 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[82%] max-w-sm bg-[#0f0d0b] text-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full px-8 pt-28 pb-10">
            <nav className="flex flex-col gap-1">
              {links.map((l, i) => (
                <Link
                  key={l.to}
                  to={l.to}
                  style={{ transitionDelay: open ? `${i * 60 + 100}ms` : "0ms" }}
                  className={`font-display text-3xl py-3 border-b border-white/10 transition-all duration-500 ${
                    open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
                  } hover:text-accent-light`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto space-y-4">
              <a
                href={`tel:${business.phone.replace(/\s/g, "")}`}
                className="flex items-center justify-center gap-2 w-full rounded-full bg-accent py-3.5 text-sm font-semibold hover:bg-accent-dark transition-colors"
              >
                <Phone size={16} /> Call Now
              </a>
              <p className="text-center text-xs text-white/50 tracking-wide">{business.hours}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
