import { Download, Printer } from "lucide-react";
import { QUESTIONS, QUESTIONS_PDF } from "@/data/site";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { FlowerOfLife, Hexagram } from "@/components/site/Geometry";
import { RichText } from "@/components/site/RichText";
import { Footer } from "@/components/site/Footer";

// Preparing Your Questions: her full guide. The same page prints as the
// branded PDF (index.css @media print); tools/make-questions-pdf.js prints
// it to frontend/public/gunavati-preparing-your-questions.pdf.
export default function Questions() {
  return (
    <main id="main" className="print-page">
      <div className="print-only mb-8 text-center">
        <FlowerOfLife className="mx-auto h-16 w-16" strokeWidth={0.9} />
        <p className="font-caps print-gold mt-3 text-[9pt]">Gunavati · Quantum Healing Hypnosis Technique</p>
      </div>
      <PageHeader kicker={QUESTIONS.kicker} title={QUESTIONS.title} subtitle={QUESTIONS.subtitle} symbol={Hexagram}>
        <div className="no-print mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={QUESTIONS_PDF} download className="btn-gold">
            <Download size={16} /> {QUESTIONS.downloadLabel}
          </a>
          <button type="button" onClick={() => window.print()} className="btn-ghost">
            <Printer size={16} /> Print
          </button>
        </div>
      </PageHeader>

      <article className="mx-auto max-w-3xl px-6">
        <Reveal className="glass print-avoid-break rounded-3xl p-6 md:p-10">
          <RichText lines={QUESTIONS.intro} />
        </Reveal>
        {QUESTIONS.sections.map((s, i) => (
          <Reveal key={s.title} className={`mt-14 ${i === 2 ? "print-break-before" : ""}`}>
            <section aria-labelledby={`q-${i}`}>
              <div className="flex items-baseline gap-4">
                <span className="font-display print-gold text-[2.6rem] leading-none text-[var(--g-gold)]/80">{i + 1}</span>
                <h2 id={`q-${i}`} className="font-display text-[1.9rem] leading-tight md:text-[2.3rem]">
                  {s.title}
                </h2>
              </div>
              <span className="mt-4 block h-px w-full bg-gradient-to-r from-[var(--g-gold)]/50 to-transparent" aria-hidden />
              <RichText lines={s.body} className="mt-6" />
              {s.writingLines ? (
                <ol className="mt-6 space-y-6" aria-label="Space to write your questions">
                  {Array.from({ length: s.writingLines }, (_, n) => (
                    <li key={n} className="flex items-end gap-3 text-sm text-white/40">
                      <span className="w-5 text-right">{n + 1}.</span>
                      <span className="h-px flex-1 border-b border-dashed border-white/25" />
                    </li>
                  ))}
                </ol>
              ) : null}
            </section>
          </Reveal>
        ))}
        <Reveal className="mt-14 text-center">
          <p className="font-script text-xl text-white/80">{QUESTIONS.signoff}</p>
          <p className="font-display print-gold mt-1 text-[2.4rem] text-[var(--g-gold-light)]">{QUESTIONS.signature}</p>
        </Reveal>
        <p className="print-only mt-10 text-center text-[8.5pt]">Gunavati · QHHT sessions on Maui and beyond</p>
      </article>
      <Footer />
    </main>
  );
}
