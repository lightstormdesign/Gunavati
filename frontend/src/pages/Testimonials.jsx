import { Link } from "react-router-dom";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Vesica } from "@/components/site/Geometry";
import { Footer } from "@/components/site/Footer";

// Her clients' own words (shared with their permission). A photo shows
// when one is added in the editor; until then, their initials.
const initials = (name = "") =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
export default function Testimonials() {
  const items = TESTIMONIALS.items || [];
  return (
    <main id="main">
      <PageHeader kicker={TESTIMONIALS.kicker} title={TESTIMONIALS.title} symbol={Vesica}>
        <p className="mx-auto mt-8 max-w-xl text-[1.08rem] text-white/75">{TESTIMONIALS.intro}</p>
      </PageHeader>
      <section className="mx-auto max-w-6xl px-6 py-8">
        <ul className="columns-1 gap-6 md:columns-2 lg:columns-3">
          {items.map((t, i) => (
            <li key={i} className="mb-6 break-inside-avoid">
              <Reveal delay={(i % 3) * 0.08} className={`glass rounded-2xl p-7 ${t.placeholder ? "!border-dashed !border-[var(--g-gold)]/50" : ""}`} data-placeholder={t.placeholder || undefined}>
                <Quote className="h-7 w-7 text-[var(--g-gold)]/70" strokeWidth={1.3} aria-hidden />
                <blockquote className={`font-display mt-4 text-[1.35rem] leading-snug ${t.placeholder ? "italic text-white/50" : "text-white/90"}`}>{t.quote}</blockquote>
                <div className="mt-6 flex items-center gap-4">
                  {t.photo ? (
                    <img src={t.photo} alt={t.name} loading="lazy" className="h-14 w-14 rounded-full border border-[var(--g-gold)]/40 object-cover" />
                  ) : (
                    <div className="font-display flex h-14 w-14 items-center justify-center rounded-full border border-[var(--g-teal)]/50 bg-[var(--g-teal)]/10 text-lg text-[var(--g-teal-light)]" aria-hidden>
                      {initials(t.name)}
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-white/85">{t.name}</p>
                    {t.place && <p className="text-xs text-white/50">{t.place}</p>}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <section className="px-6 py-16 text-center">
        <Reveal>
          <h2 className="font-display text-[2.2rem] md:text-[2.8rem]">Explore your own inner world</h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/book" className="btn-gold">Contact & Book</Link>
            <Link to="/journey" className="btn-ghost">Your QHHT Journey</Link>
          </div>
        </Reveal>
      </section>
      <Footer />
    </main>
  );
}
