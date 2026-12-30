import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Quote } from "lucide-react";
import { BOOK, OFFER, QUESTIONS_PDF, TESTIMONIALS } from "@/data/site";
import { Reveal } from "@/components/site/Reveal";
import { FlowerOfLife, GeoDivider, SYMBOLS, SeedOfLife, SriYantra } from "@/components/site/Geometry";
import { Footer } from "@/components/site/Footer";

// The offer: The Higher Self Session. Built to answer, in order: what is it,
// what do I get, is it real (proof), what does it cost, is it for me, and
// what if I'm not sure. Every word is in content/offer.json (editable).

const initials = (name = "") =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

const where = (BOOK.facts || []).find((f) => /where/i.test(f.label));
const howLong = (BOOK.facts || []).find((f) => /long/i.test(f.label));

export default function Session() {
  const heroRef = useRef(null);
  const [showBar, setShowBar] = useState(false);
  const proof = (OFFER.proofNames || []).map((n) => (TESTIMONIALS.items || []).find((t) => t.name === n)).filter(Boolean);

  // phones: a slim "Book" bar once the hero's buttons have scrolled away
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting), { rootMargin: "0px 0px -20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <main id="main">
      {/* Hero */}
      <header className="relative overflow-hidden px-6 pb-20 pt-36 text-center md:pb-28 md:pt-44">
        <div className="pointer-events-none absolute left-1/2 top-[46%] h-[150vmin] w-[150vmin] -translate-x-1/2 -translate-y-1/2 text-[var(--g-teal)] opacity-[0.13]" aria-hidden>
          <FlowerOfLife className="spin-slow h-full w-full" strokeWidth={0.3} />
        </div>
        <div className="pointer-events-none absolute left-1/2 top-[46%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 text-[var(--g-gold)] opacity-25" aria-hidden>
          <SriYantra className="spin-slower h-full w-full" strokeWidth={0.45} />
        </div>
        <div className="pointer-events-none absolute left-1/2 top-[46%] h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(11,13,31,0.75), rgba(11,13,31,0.35) 60%, rgba(11,13,31,0))" }} aria-hidden />
        <Reveal className="relative mx-auto max-w-3xl">
          <p className="font-caps text-[0.66rem] text-[var(--g-gold)]">{OFFER.kicker}</p>
          <h1 className="font-display text-gold-gradient mt-5 text-[3rem] leading-[1.02] md:text-[5.4rem]">{OFFER.name}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-[1.18rem] leading-relaxed text-white/85 md:text-[1.35rem]">{OFFER.promise}</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {(OFFER.heroFacts || []).map((f) => (
              <li key={f} className="rounded-full border border-[var(--g-teal)]/35 bg-[var(--g-night)]/50 px-4 py-2 text-[0.88rem] text-white/85">
                {f}
              </li>
            ))}
          </ul>
          <div ref={heroRef} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/book#request" className="btn-gold">
              {OFFER.primaryCta} <ArrowRight size={16} />
            </Link>
            <Link to="/book#contact" className="btn-ghost">
              {OFFER.secondaryCta}
            </Link>
          </div>
        </Reveal>
      </header>

      {/* Outcomes */}
      <section className="px-6 py-16" aria-labelledby="outcomes">
        <div className="mx-auto max-w-5xl">
          <Reveal className="text-center">
            <h2 id="outcomes" className="font-display text-[2.3rem] leading-tight md:text-[3.1rem]">
              {OFFER.outcomesTitle}
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {(OFFER.outcomes || []).map((o, i) => (
              <li key={i}>
                <Reveal delay={(i % 2) * 0.08} className="glass flex h-full gap-4 rounded-2xl p-6 md:p-7">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--g-gold-light)] to-[var(--g-gold)] text-[var(--g-night)]">
                    <Check size={18} strokeWidth={2.4} aria-hidden />
                  </span>
                  <p className="text-[1.05rem] leading-relaxed text-white/85">{o}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Everything included */}
      <section className="relative overflow-hidden px-6 py-20" aria-labelledby="included">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <GeoDivider symbol={SeedOfLife} />
            <h2 id="included" className="font-display mt-8 text-[2.4rem] leading-tight md:text-[3.3rem]">
              {OFFER.stackTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">{OFFER.stackText}</p>
          </Reveal>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(OFFER.stack || []).map((it, i) => {
              const Sym = SYMBOLS[it.symbol] || SeedOfLife;
              return (
                <li key={i} className="h-full">
                  <Reveal delay={(i % 3) * 0.08} className="glass relative h-full overflow-hidden rounded-2xl p-7">
                    <span className="font-display pointer-events-none absolute -right-2 -top-6 text-[6.5rem] leading-none text-white/[0.04]" aria-hidden>
                      {i + 1}
                    </span>
                    <div className="flex items-center gap-4">
                      <Sym className="h-12 w-12 shrink-0 text-[var(--g-gold)]" strokeWidth={it.symbol === "flower" || it.symbol === "sriyantra" ? 1 : 1.4} />
                      {it.when && <p className="font-caps rounded-full border border-[var(--g-teal)]/40 px-3 py-1 text-[0.58rem] text-[var(--g-teal-light)]">{it.when}</p>}
                    </div>
                    <h3 className="font-display mt-5 text-[1.65rem] leading-tight">{it.title}</h3>
                    <p className="mt-3 text-[0.97rem] leading-relaxed text-white/70">{it.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
          <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/journey" className="btn-ghost">
              The Full Journey <ArrowRight size={16} />
            </Link>
            <a href={QUESTIONS_PDF} className="btn-ghost" download>
              Get the Question Guide
            </a>
          </Reveal>
        </div>
      </section>

      {/* Proof */}
      {proof.length > 0 && (
        <section className="px-6 py-16" aria-labelledby="proof">
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <h2 id="proof" className="font-display text-[2.2rem] leading-tight md:text-[3rem]">
                {OFFER.proofTitle}
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-5 lg:grid-cols-3">
              {proof.map((t, i) => (
                <li key={t.name}>
                  <Reveal delay={i * 0.08} className="glass flex h-full flex-col rounded-2xl p-7">
                    <Quote className="h-6 w-6 text-[var(--g-gold)]/70" strokeWidth={1.3} aria-hidden />
                    <blockquote className="font-display mt-4 flex-1 text-[1.2rem] leading-snug text-white/90">{t.quote}</blockquote>
                    <div className="mt-6 flex items-center gap-3">
                      {t.photo ? (
                        <img src={t.photo} alt="" loading="lazy" className="h-11 w-11 rounded-full border border-[var(--g-gold)]/40 object-cover" />
                      ) : (
                        <span className="font-display flex h-11 w-11 items-center justify-center rounded-full border border-[var(--g-teal)]/50 bg-[var(--g-teal)]/10 text-[var(--g-teal-light)]" aria-hidden>
                          {initials(t.name)}
                        </span>
                      )}
                      <p className="text-sm text-white/80">{t.name}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="mt-10 text-center">
              <Link to="/testimonials" className="btn-ghost">
                Read Every Experience <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* Investment */}
      <section className="px-6 py-20" aria-labelledby="price">
        <Reveal className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-[var(--g-gold)]/45 px-7 py-14 text-center shadow-[0_40px_140px_-50px_rgba(64,208,198,0.55)] md:px-16" style={{ background: "linear-gradient(160deg, rgba(227,192,127,0.16), rgba(24,140,152,0.22) 55%, rgba(11,13,31,0.6))" }}>
          <div className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 text-[var(--g-gold)] opacity-20" aria-hidden>
            <SriYantra className="spin-slower h-full w-full" strokeWidth={0.5} />
          </div>
          <p className="font-caps relative text-[0.66rem] text-[var(--g-gold)]">{OFFER.priceTitle}</p>
          <h2 id="price" className="font-display relative mt-3 text-[1.6rem] md:text-[1.9rem]">
            {OFFER.name}
          </h2>
          <p className="font-display text-gold-gradient relative mt-4 text-[3.4rem] leading-none md:text-[5rem]">{OFFER.priceRange}</p>
          <p className="relative mx-auto mt-5 max-w-md text-white/80">{OFFER.priceNote}</p>
          <ul className="relative mx-auto mt-9 grid max-w-xl gap-2.5 text-left sm:grid-cols-2">
            {(OFFER.stack || []).map((it) => (
              <li key={it.title} className="flex items-start gap-2.5 text-[0.97rem] text-white/85">
                <Check size={18} className="mt-0.5 shrink-0 text-[var(--g-teal)]" aria-hidden />
                {it.title}
              </li>
            ))}
          </ul>
          {(howLong || where) && (
            <p className="relative mx-auto mt-8 max-w-lg text-[0.9rem] leading-relaxed text-white/60">
              {[howLong?.value, where?.value].filter(Boolean).join(" ")}
            </p>
          )}
          <Link to="/book#request" className="btn-gold relative mt-9">
            {OFFER.priceButton} <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>

      {/* Is it for you */}
      <section className="px-6 py-16" aria-label="Is this for you?">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal className="glass rounded-3xl p-8">
            <h2 className="font-display text-[1.9rem] leading-tight">{OFFER.forTitle}</h2>
            <ul className="mt-6 space-y-4">
              {(OFFER.forList || []).map((l) => (
                <li key={l} className="flex gap-3 text-white/85">
                  <Check size={19} className="mt-1 shrink-0 text-[var(--g-gold)]" aria-hidden />
                  <span className="leading-relaxed">{l}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-3xl border border-white/10 p-8">
            <h2 className="font-display text-[1.9rem] leading-tight text-white/85">{OFFER.notForTitle}</h2>
            <ul className="mt-6 space-y-4">
              {(OFFER.notForList || []).map((l) => (
                <li key={l} className="flex gap-3 text-white/70">
                  <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-white/40" aria-hidden />
                  <span className="leading-relaxed">{l}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Talk first */}
      <section className="px-6 py-12" aria-labelledby="talk">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-7 rounded-3xl border border-[var(--g-teal)]/30 bg-[var(--g-teal)]/[0.06] p-8 text-center md:flex-row md:p-10 md:text-left">
          <img src="/images/gunavati-portrait-wood-640.webp" srcSet="/images/gunavati-portrait-wood-640.webp 640w, /images/gunavati-portrait-wood-1080.webp 1080w" sizes="112px" alt="Gunavati smiling" loading="lazy" width="640" height="800" className="h-28 w-28 shrink-0 rounded-full border border-[var(--g-gold)]/40 object-cover object-[50%_30%]" />
          <div className="flex-1">
            <h2 id="talk" className="font-display text-[1.9rem] leading-tight md:text-[2.2rem]">
              {OFFER.talkTitle}
            </h2>
            <p className="mt-3 text-white/75">{OFFER.talkText}</p>
          </div>
          <Link to="/book#contact" className="btn-ghost shrink-0">
            {OFFER.talkButton}
          </Link>
        </Reveal>
      </section>

      {/* Close */}
      <section className="px-6 pb-10 pt-20" aria-labelledby="final">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.8fr_1fr] md:gap-14">
          <Reveal className="relative mx-auto w-full max-w-xs md:max-w-sm">
            <div className="absolute -inset-6 text-[var(--g-teal)] opacity-30" aria-hidden>
              <FlowerOfLife className="spin-slower h-full w-full" strokeWidth={0.4} />
            </div>
            <div className="relative overflow-hidden rounded-t-full border border-[var(--g-line)]">
              <img src="/images/gunavati-portrait-white-640.webp" srcSet="/images/gunavati-portrait-white-640.webp 640w, /images/gunavati-portrait-white-1080.webp 1080w" sizes="(max-width: 768px) 80vw, 384px" alt="Gunavati smiling, in teal" loading="lazy" width="1080" height="1350" className="aspect-[4/5] w-full object-cover object-[50%_20%]" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="text-center md:text-left">
            <h2 id="final" className="font-display text-[2.4rem] leading-tight md:text-[3.3rem]">
              {OFFER.finalTitle}
            </h2>
            <p className="mt-5 text-white/70">
              {OFFER.name} · {OFFER.priceRange}
            </p>
            <Link to="/book#request" className="btn-gold mt-8">
              {OFFER.finalButton} <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />

      {/* phones: book bar */}
      <div className={`fixed inset-x-0 bottom-0 z-[900] border-t border-[var(--g-line)] bg-[#0b0d1f]/95 px-4 py-3 transition-transform duration-500 md:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`} style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }} aria-hidden={!showBar}>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[0.9rem] text-white/90">{OFFER.name}</p>
            <p className="text-[0.78rem] text-[var(--g-gold)]">{OFFER.priceRange}</p>
          </div>
          <Link to="/book#request" className="btn-gold shrink-0 !px-5 !py-3" tabIndex={showBar ? 0 : -1}>
            Book
          </Link>
        </div>
      </div>
    </main>
  );
}
