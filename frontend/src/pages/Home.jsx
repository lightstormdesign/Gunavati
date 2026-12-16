import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HOME, JOURNEY, OFFER, QHHT, QUESTIONS_PDF, BOOK, TESTIMONIALS } from "@/data/site";
import { InductionWorld } from "@/components/site/InductionWorld";
import { Reveal } from "@/components/site/Reveal";
import { SYMBOLS, SeedOfLife, SriYantra, Vesica } from "@/components/site/Geometry";
import { NewsletterForm } from "@/components/site/Forms";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <main id="main">
      <InductionWorld />

      {/* QHHT in brief: what it is, how it unfolds, where to go next */}
      <section className="px-6 pb-16 pt-24 md:pt-28" aria-labelledby="brief">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="font-caps text-[0.66rem] text-[var(--g-gold)]">{HOME.briefKicker}</p>
            <h2 id="brief" className="font-display mt-4 text-[2.4rem] leading-tight md:text-[3.4rem]">
              {HOME.briefTitle}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-[1.12rem] leading-relaxed text-white/80 md:text-[1.25rem]">{QHHT.oneLine}</p>
          </Reveal>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.steps.map((s, i) => {
              const Sym = SYMBOLS[s.symbol] || SeedOfLife;
              return (
                <li key={s.number} className="h-full">
                  <Reveal delay={i * 0.08} className="glass h-full rounded-2xl p-6">
                    <Sym className="h-12 w-12 text-[var(--g-gold)]" strokeWidth={s.symbol === "flower" || s.symbol === "sriyantra" ? 1 : 1.4} />
                    <p className="font-caps mt-5 text-[0.62rem] text-[var(--g-gold)]">{s.number}</p>
                    <h3 className="font-display mt-1 text-[1.6rem] leading-tight">{s.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-white/65">{s.body[0]}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
          <Reveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/what-is-qhht" className="btn-gold">
              {HOME.briefButton} <ArrowRight size={16} />
            </Link>
            <Link to="/session" className="btn-ghost">
              {OFFER.name}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Meet Gunavati */}
      <section className="px-6 py-20" aria-labelledby="meet">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 text-[var(--g-gold)] opacity-25" aria-hidden>
              <SriYantra className="spin-slower h-full w-full" strokeWidth={0.4} />
            </div>
            <div className="relative overflow-hidden rounded-t-full border border-[var(--g-line)] shadow-[0_40px_120px_-40px_rgba(24,140,152,0.6)]">
              <img
                src="/images/gunavati-bamboo-1200.webp"
                srcSet="/images/gunavati-bamboo-700.webp 700w, /images/gunavati-bamboo-1200.webp 1200w"
                sizes="(max-width: 768px) 90vw, 448px"
                alt={HOME.meetPhotoAlt}
                loading="lazy"
                width="1200"
                height="1815"
                className="aspect-[4/5] w-full object-cover object-[50%_25%]"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-caps text-[0.66rem] text-[var(--g-gold)]">{HOME.meetKicker}</p>
            <h2 id="meet" className="font-display mt-3 text-[2.6rem] leading-tight md:text-[3.4rem]">
              {HOME.meetTitle}
            </h2>
            <p className="mt-6 text-[1.08rem] leading-[1.85] text-[var(--g-muted)]">{HOME.meetText}</p>
            <Link to="/meet-gunavati" className="btn-ghost mt-8">
              {HOME.meetButton} <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* In her clients' words */}
      {TESTIMONIALS.featuredQuote && (
        <section className="px-6 py-16" aria-label="From a client">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Vesica className="mx-auto h-10 w-10 text-[var(--g-teal)]" strokeWidth={1.2} />
            <blockquote className="font-display mt-6 text-[1.9rem] leading-snug text-white/90 md:text-[2.5rem]">
              “{TESTIMONIALS.featuredQuote}”
            </blockquote>
            <p className="font-caps mt-5 text-[0.66rem] text-[var(--g-gold)]">{TESTIMONIALS.featuredName}</p>
            <Link to="/testimonials" className="btn-ghost mt-8">
              Read More Experiences <ArrowRight size={16} />
            </Link>
          </Reveal>
        </section>
      )}

      {/* Preparing + Begin */}
      <section className="px-6 py-20" aria-labelledby="begin">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <Reveal className="glass rounded-3xl p-8 md:p-10">
            <p className="font-caps text-[0.62rem] text-[var(--g-gold)]">a free guide</p>
            <h2 className="font-display mt-3 text-[2rem] leading-tight">Preparing Your Questions</h2>
            <p className="mt-4 text-white/70">A Guide to Connecting with Your Higher Self: how to formulate meaningful questions for your session, with examples for every area of life.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/preparing-your-questions" className="btn-ghost">
                Read the Guide
              </Link>
              <a href={QUESTIONS_PDF} className="btn-ghost" download>
                Printable PDF
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl border border-[var(--g-gold)]/40 p-8 md:p-10" style={{ background: "linear-gradient(150deg, rgba(227,192,127,0.2), rgba(24,140,152,0.2) 60%, rgba(11,13,31,0.4))" }}>
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 text-[var(--g-gold)] opacity-20" aria-hidden>
              <SriYantra className="spin-slower h-full w-full" strokeWidth={0.5} />
            </div>
            <p className="font-caps relative text-[0.62rem] text-[var(--g-gold)]">{HOME.offerKicker}</p>
            <h2 id="begin" className="font-display relative mt-3 text-[2.2rem] leading-tight">
              {OFFER.name}
            </h2>
            <p className="relative mt-4 text-white/80">{OFFER.promise}</p>
            <ul className="relative mt-5 space-y-1.5 text-[0.95rem] text-white/75">
              {(OFFER.heroFacts || []).map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[var(--g-teal)]" aria-hidden /> {f}
                </li>
              ))}
            </ul>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <Link to="/session" className="btn-gold">
                {HOME.offerButton}
              </Link>
              <Link to="/book#request" className="btn-ghost">
                Book
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 pb-8 pt-12" aria-labelledby="newsletter">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="newsletter" className="font-display text-[2rem] md:text-[2.4rem]">
            {BOOK.newsletterTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-white/70">{BOOK.newsletterText}</p>
          <div className="mx-auto mt-7 max-w-xl">
            <NewsletterForm source="home" />
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
