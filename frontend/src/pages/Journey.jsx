import { Link } from "react-router-dom";
import { Mic } from "lucide-react";
import { JOURNEY } from "@/data/site";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { SYMBOLS, SeedOfLife, TriangleOfLight } from "@/components/site/Geometry";
import { RichText } from "@/components/site/RichText";
import { Footer } from "@/components/site/Footer";

// Her four-part sequence, each with its own sacred geometry symbol, joined
// by a thin gold line (the path of the journey).
export default function Journey() {
  return (
    <main id="main">
      <PageHeader kicker={JOURNEY.kicker} title={JOURNEY.title} symbol={TriangleOfLight}>
        <div className="mx-auto mt-8 max-w-xl space-y-3 text-[1.08rem] leading-relaxed text-white/75">
          {JOURNEY.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </PageHeader>

      <ol className="relative mx-auto max-w-5xl px-6 py-10">
        <span className="absolute bottom-16 left-[2.95rem] top-16 w-px bg-gradient-to-b from-transparent via-[var(--g-gold)]/45 to-transparent md:left-1/2" aria-hidden />
        {JOURNEY.steps.map((s, i) => {
          const Sym = SYMBOLS[s.symbol] || SeedOfLife;
          const right = i % 2 === 1;
          return (
            <li key={s.number} className="relative mb-14 flex items-start gap-5 last:mb-0 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-10">
              <div className="relative z-10 flex h-[4.2rem] w-[4.2rem] shrink-0 items-center justify-center rounded-full border border-[var(--g-gold)]/40 bg-[#0b0d1f] text-[var(--g-gold)] shadow-[0_0_40px_-6px_rgba(227,192,127,0.45)] md:col-start-2 md:row-start-1 md:mt-6 md:h-24 md:w-24">
                <Sym className="h-9 w-9 md:h-14 md:w-14" strokeWidth={s.symbol === "flower" || s.symbol === "sriyantra" ? 1 : 1.5} />
              </div>
              <Reveal delay={0.06} className={`glass flex-1 rounded-2xl p-6 md:row-start-1 md:p-8 ${right ? "md:col-start-3" : "md:col-start-1"}`}>
                <p className="font-caps text-[0.66rem] text-[var(--g-gold)]">{s.number}</p>
                <h2 className="font-display mt-2 text-[1.85rem] leading-tight md:text-[2.2rem]">{s.title}</h2>
                <RichText lines={s.body} className="mt-4" />
              </Reveal>
            </li>
          );
        })}
      </ol>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <Reveal className="relative overflow-hidden rounded-3xl border border-[var(--g-gold)]/30 p-8 md:p-12" style={{ background: "linear-gradient(150deg, rgba(227,192,127,0.14), rgba(122,108,192,0.16) 60%, rgba(11,13,31,0.5))" }}>
          <div className="flex items-center gap-3 text-[var(--g-gold)]">
            <Mic size={20} strokeWidth={1.5} />
            <p className="font-caps text-[0.66rem]">included in every session</p>
          </div>
          <h2 className="font-display mt-3 text-[2rem] leading-tight md:text-[2.4rem]">{JOURNEY.recordingTitle}</h2>
          <RichText lines={JOURNEY.recording} className="mt-5" />
        </Reveal>
      </section>

      <section className="px-6 py-16 text-center">
        <Reveal>
          <h2 className="font-display text-[2.4rem] md:text-[3rem]">{JOURNEY.closingTitle}</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/70">{JOURNEY.closingText}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/book" className="btn-gold">Contact & Book</Link>
            <Link to="/faq" className="btn-ghost">Read the FAQ</Link>
          </div>
        </Reveal>
      </section>
      <Footer />
    </main>
  );
}
