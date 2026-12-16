import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { JOURNEY, QHHT, OFFER } from "@/data/site";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { FlowerOfLife, GeoDivider, SYMBOLS, SeedOfLife, SriYantra, TriangleOfLight } from "@/components/site/Geometry";
import { Footer } from "@/components/site/Footer";

// Teaches QHHT, then leads to the offer (/session). The "What is QHHT?"
// words are hers, moved here from the home page unchanged.
export default function WhatIsQHHT() {
  return (
    <main id="main">
      <PageHeader kicker={QHHT.kicker} title={QHHT.title} symbol={TriangleOfLight}>
        <p className="font-display mx-auto mt-9 max-w-2xl text-[1.55rem] leading-snug text-[var(--g-gold-light)] md:text-[2rem]">{QHHT.oneLine}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/session" className="btn-gold">
            {QHHT.ctaButton}
          </Link>
          <a href="#how" className="btn-ghost">
            {QHHT.stepsTitle}
          </a>
        </div>
      </PageHeader>

      {/* Her explanation */}
      <section className="px-6 py-14" aria-label={QHHT.whatIsTitle}>
        <div className="prose-g mx-auto max-w-3xl space-y-5">
          {QHHT.whatIs.map((para, i) => (
            <Reveal key={i} delay={0.05}>
              <p className={i === 3 ? "font-display !text-[1.6rem] !leading-snug !text-[var(--g-gold-light)] md:!text-[1.9rem]" : ""}>{para}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Anything you wish to explore */}
      <section className="relative overflow-hidden px-6 py-20" aria-labelledby="explore">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 text-[var(--g-teal)] opacity-[0.09]" aria-hidden>
          <FlowerOfLife className="spin-slow h-full w-full" strokeWidth={0.4} />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <h2 id="explore" className="font-display text-[2rem] leading-tight md:text-[2.8rem]">
              {QHHT.exploreTitle}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
              {QHHT.exploreTopics.map((t) => (
                <li key={t} className="glass rounded-full px-5 py-2.5 text-[0.95rem] text-white/85">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-script mx-auto mt-12 max-w-2xl text-[1.35rem] leading-relaxed text-white/85 md:text-[1.6rem]">{QHHT.whatIsClosing}</p>
          </Reveal>
        </div>
      </section>

      {/* How a session unfolds */}
      <section id="how" className="scroll-mt-24 px-6 py-20" aria-labelledby="how-title">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <h2 id="how-title" className="font-display text-[2.4rem] leading-tight md:text-[3.2rem]">
              {QHHT.stepsTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">{QHHT.stepsText}</p>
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
              Read the Full Journey <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Where it comes from */}
      <section className="px-6 py-16" aria-labelledby="origin">
        <Reveal className="mx-auto max-w-3xl">
          <GeoDivider symbol={SeedOfLife} />
          <h2 id="origin" className="font-display mt-8 text-center text-[2rem] leading-tight md:text-[2.6rem]">
            {QHHT.originTitle}
          </h2>
          <div className="prose-g mt-8 space-y-5">
            {QHHT.origin.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-8 rounded-2xl border border-[var(--g-teal)]/30 bg-[var(--g-teal)]/[0.06] px-6 py-4 text-center text-[0.98rem] text-white/80">{QHHT.inPersonNote}</p>
          <p className="mt-6 text-center text-sm text-white/60">
            More questions?{" "}
            <Link to="/faq" className="text-[var(--g-gold)] underline-offset-4 hover:underline">
              Read the FAQ
            </Link>
          </p>
        </Reveal>
      </section>

      {/* On to the session */}
      <section className="px-6 py-16" aria-labelledby="next">
        <Reveal className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[var(--g-gold)]/35 px-7 py-14 text-center md:px-14" style={{ background: "linear-gradient(150deg, rgba(227,192,127,0.16), rgba(24,140,152,0.2) 60%, rgba(11,13,31,0.5))" }}>
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-[var(--g-gold)] opacity-20" aria-hidden>
            <SriYantra className="spin-slower h-full w-full" strokeWidth={0.5} />
          </div>
          <p className="font-caps relative text-[0.66rem] text-[var(--g-gold)]">{OFFER.name}</p>
          <h2 id="next" className="font-display relative mt-4 text-[2.3rem] leading-tight md:text-[3.2rem]">
            {QHHT.ctaTitle}
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-white/75">{QHHT.ctaText}</p>
          <Link to="/session" className="btn-gold relative mt-8">
            {QHHT.ctaButton} <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
