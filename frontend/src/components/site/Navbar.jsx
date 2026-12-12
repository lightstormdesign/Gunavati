import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BOOK_LINK, NAV_LINKS } from "@/data/site";
import { SYMBOLS } from "@/components/site/Geometry";

// The menu: small sacred geometry symbols beside each page. On phones, a
// full-screen menu. On Home it stays out of the way during the opening
// journey (Home tells it when the journey has arrived: the "gunavati:world"
// event), then appears.
export const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [worldDone, setWorldDone] = useState(pathname !== "/");

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => setWorldDone(pathname !== "/"), [pathname]);
  useEffect(() => {
    const onWorld = (e) => setWorldDone(!!e.detail);
    window.addEventListener("gunavati:world", onWorld);
    return () => window.removeEventListener("gunavati:world", onWorld);
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const hidden = !worldDone && !open;
  const BookIcon = SYMBOLS[BOOK_LINK.icon];

  return (
    <>
      <nav
        aria-label="Main"
        className={`fixed inset-x-0 top-0 z-[1000] transition-all duration-700 ${scrolled && worldDone ? "bg-[#0b0d1f]/70 backdrop-blur-md" : ""} ${hidden ? "pointer-events-none -translate-y-3 opacity-0" : "opacity-100"}`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link to="/" className="group flex items-center gap-3" aria-label="Gunavati, home">
            {(() => {
              const Seed = SYMBOLS.flower;
              return <Seed className="h-8 w-8 text-[var(--g-gold)] transition-transform duration-[2000ms] group-hover:rotate-[60deg]" strokeWidth={1.1} />;
            })()}
            <span className="leading-none">
              <span className="font-display block text-[1.55rem] tracking-wide">Gunavati</span>
              <span className="font-caps mt-1 block text-[0.52rem] text-[var(--g-gold)]/85">QHHT · Maui</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => {
              const Icon = SYMBOLS[l.icon];
              return (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end
                    className={({ isActive }) =>
                      `group flex items-center gap-2 rounded-full px-3 py-2 text-[0.78rem] tracking-[0.08em] transition-colors ${isActive ? "text-[var(--g-gold-light)]" : "text-white/75 hover:text-white"}`
                    }
                  >
                    <Icon className="h-4 w-4 text-[var(--g-gold)] opacity-70 transition-opacity group-hover:opacity-100" />
                    {l.label}
                  </NavLink>
                </li>
              );
            })}
            <li className="ml-2">
              <Link to={BOOK_LINK.to} className="btn-gold !px-5 !py-2.5 !text-[0.7rem]">
                <BookIcon className="h-4 w-4" strokeWidth={1.4} />
                {BOOK_LINK.label}
              </Link>
            </li>
          </ul>

          <button
            type="button"
            className="relative z-[960] -mr-2 p-2 text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[950] overflow-y-auto bg-[#0b0d1f]/97 backdrop-blur-xl transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[140vw] w-[140vw] -translate-x-1/2 -translate-y-1/2 text-[var(--g-gold)] opacity-[0.06]">
          {(() => {
            const F = SYMBOLS.flower;
            return <F className="spin-slow h-full w-full" strokeWidth={0.4} />;
          })()}
        </div>
        <ul className="relative flex min-h-full flex-col justify-center gap-1 px-8 pb-12 pt-28">
          {NAV_LINKS.map((l, i) => {
            const Icon = SYMBOLS[l.icon];
            return (
              <li key={l.to} style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }} className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
                <NavLink
                  to={l.to}
                  end
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) => `flex items-center gap-4 py-3 ${isActive ? "text-[var(--g-gold-light)]" : "text-white/85"}`}
                >
                  <Icon className="h-6 w-6 shrink-0 text-[var(--g-gold)]" />
                  <span className="font-display text-[1.9rem] leading-tight">{l.long || l.label}</span>
                </NavLink>
              </li>
            );
          })}
          <li className={`mt-6 transition-all duration-500 ${open ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: open ? "450ms" : "0ms" }}>
            <Link to={BOOK_LINK.to} tabIndex={open ? 0 : -1} className="btn-gold w-full">
              <BookIcon className="h-4 w-4" strokeWidth={1.4} />
              {BOOK_LINK.label}
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};
