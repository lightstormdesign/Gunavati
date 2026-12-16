import { Link } from "react-router-dom";
import { BOOK, BOOK_LINK, LINKS, MORE_LINKS, NAV_LINKS } from "@/data/site";
import { FlowerOfLife } from "@/components/site/Geometry";
import { NewsletterForm } from "@/components/site/Forms";

export const Footer = () => (
  <footer className="relative mt-24 border-t border-[var(--g-line)] bg-[#0b0d1f]/80 backdrop-blur-sm">
    <div className="mx-auto max-w-6xl px-6 py-16 md:px-8">
      <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <FlowerOfLife className="h-10 w-10 text-[var(--g-gold)]" strokeWidth={1} />
            <div>
              <p className="font-display text-2xl">Gunavati</p>
              <p className="font-caps text-[0.55rem] text-[var(--g-gold)]/85">Quantum Healing Hypnosis Technique</p>
            </div>
          </div>
          <p className="font-script mt-6 text-xl text-white/80">{LINKS.footerLine}</p>
          <p className="mt-6 text-sm text-white/60">{LINKS.location}</p>
          <a href={`mailto:${LINKS.contactEmail}`} className="mt-1 inline-block text-sm text-[var(--g-gold)] hover:underline">
            {LINKS.contactEmail}
          </a>
          <div className="mt-3 flex gap-4">
            {(LINKS.socials || []).filter((s) => s.href).map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 underline-offset-4 hover:text-white hover:underline">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-caps text-[0.62rem] text-[var(--g-gold)]">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {[...NAV_LINKS, ...MORE_LINKS, BOOK_LINK].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-white/70 hover:text-white">
                  {l.long || l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-caps text-[0.62rem] text-[var(--g-gold)]">{BOOK.newsletterTitle}</p>
          <p className="mt-4 text-sm text-white/65">{BOOK.newsletterText}</p>
          <div className="mt-4">
            <NewsletterForm source="footer" compact />
          </div>
        </div>
      </div>
      <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl">{LINKS.footerNote}</p>
        <p>
          © {new Date().getFullYear()} Gunavati Gobbi ·{" "}
          <Link to="/privacy" className="hover:text-white/80">
            Privacy
          </Link>{" "}
          · Site by{" "}
          <a href="https://lightstorm.co" target="_blank" rel="noopener noreferrer" className="hover:text-white/80">
            LightStorm
          </a>
        </p>
      </div>
    </div>
  </footer>
);
