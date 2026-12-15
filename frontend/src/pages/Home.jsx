import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HOME, JOURNEY, QUESTIONS_PDF, BOOK, TESTIMONIALS } from "@/data/site";
import { InductionWorld } from "@/components/site/InductionWorld";
import { Reveal } from "@/components/site/Reveal";
import { FlowerOfLife, GeoDivider, SYMBOLS, SeedOfLife, SriYantra, Vesica } from "@/components/site/Geometry";
import { NewsletterForm } from "@/components/site/Forms";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <main id="main">
      <InductionWorld />

      {/* What is QHHT */}
      <section className="relative px-6 pb-20 pt-24 md:pt-32" aria-labelledby="what-is">
        <div className="mx-auto max-w-3xl">
          <Reveal className="text-center">
            <p className="font-caps text-[0.66rem] text-[var(--g-gold)]">Quantum Healing Hypnosis Technique</p>
            <h2 id="what-is" className="font-display mt-4 text-[2.6rem] leading-tight md:text-[3.6rem]">
              {HOME.whatIsTitle}
            </h2>
            <GeoDivider symbol={SeedOfLife} className="mt-7" />
          </Reveal>
          <div className="prose-g mt-10 space-y-5">
            {HOME.whatIs.map((para, i) => (
              <Reveal key={i} delay={0.05}>
                <p className={i === 3 ? "font-display !text-[1.6rem] !leading-snug !text-[var(--g-gold-light)] md:!text-[1.9rem]" : ""}>{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Anything you wish to explore */}
      <section className="relative overflow-hidden px-6 py-20" aria-labelledby="explore">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 text-[var(--g-gold)] opacity-[0.08]" aria-hidden>
          <FlowerOfLife className="spin-slow h-full w-full" strokeWidth={0.4} />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <h2 id="explore" className="font-display text-[2rem] leading-tight md:text-[2.8rem]">
              {HOME.exploreTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
              {HOME.exploreTopics.map((t) => (
                <li key={t} className="glass rounded-full px-5 py-2.5 text-[0.95rem] text-white/85">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-script mx-auto mt-12 max-w-2xl text-[1.35rem] leading-relaxed text-white/85 md:text-[1.6rem]">{HOME.whatIsClosing}</p>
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
                src="/images/gunavati-rainbow-1040.webp"
                srcSet="/images/gunavati-rainbow-640.webp 640w, /images/gunavati-rainbow-1040.webp 1040w"
                sizes="(max-width: 768px) 90vw, 448px"
                alt={HOME.meetPhotoAlt}
                loading="lazy"
                width="1040"
                height="1036"
                className="aspect-[4/5] w-full object-cover object-[50%_35%]"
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

      {/* Your journey, in brief */}
      <section className="px-6 py-20" aria-labelledby="journey-teaser">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <h2 id="journey-teaser" className="font-display text-[2.4rem] leading-tight md:text-[3.2rem]">
              {HOME.journeyTeaserTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">{HOME.journeyTeaserText}</p>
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
          <Reveal className="mt-10 text-center">
            <Link to="/journey" className="btn-ghost">
              Explore Your QHHT Journey <ArrowRight size={16} />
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
          <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl border border-[var(--g-gold)]/30 p-8 md:p-10" style={{ background: "linear-gradient(150deg, rgba(227,192,127,0.18), rgba(24,140,152,0.18) 60%, rgba(11,13,31,0.4))" }}>
            <p className="font-caps text-[0.62rem] text-[var(--g-gold)]">begin</p>
            <h2 id="begin" className="font-display mt-3 text-[2rem] leading-tight">
              Book a Session
            </h2>
            <p className="mt-4 text-white/75">{BOOK.facts[0].value}</p>
            <p className="mt-2 text-white/75">{BOOK.facts[2].value}</p>
            <Link to="/book" className="btn-gold mt-7">
              Contact & Book
            </Link>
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
