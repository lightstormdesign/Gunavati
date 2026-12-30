import { Link } from "react-router-dom";
import { ABOUT } from "@/data/site";
import { Reveal } from "@/components/site/Reveal";
import { GeoDivider, Lotus, SYMBOLS } from "@/components/site/Geometry";
import { RichText } from "@/components/site/RichText";
import { Footer } from "@/components/site/Footer";

const CHAPTER_SYMBOLS = ["seed", "lotus", "vesica", "triangle"];

// Meet Gunavati: her story in her own words, in chapters, beside her main
// photo (the bamboo portrait the palette comes from).
export default function About() {
  return (
    <main id="main">
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-12 pt-32 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:pt-44">
        <Reveal className="relative mx-auto w-full max-w-md md:sticky md:top-28 md:self-start">
          <div className="absolute -inset-5 rounded-t-full border border-[var(--g-gold)]/25" aria-hidden />
          <div className="relative overflow-hidden rounded-t-full">
            <img
              src="/images/gunavati-bamboo-1200.webp"
              srcSet="/images/gunavati-bamboo-700.webp 700w, /images/gunavati-bamboo-1200.webp 1200w"
              sizes="(max-width: 768px) 90vw, 448px"
              alt={ABOUT.photoAlt}
              width="1200"
              height="1815"
              className="aspect-[3/4] w-full object-cover object-[50%_30%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b0d1f]/70 to-transparent" />
          </div>
          <p className="font-script mt-6 text-center text-xl text-white/80">Aloha, I'm Gunavati.</p>
        </Reveal>
        <div>
          <Reveal>
            <p className="font-caps text-[0.66rem] text-[var(--g-gold)]">{ABOUT.kicker}</p>
            <h1 className="font-display mt-4 text-[2.6rem] leading-[1.05] md:text-[3.8rem]">{ABOUT.title}</h1>
          </Reveal>
          {ABOUT.chapters.map((c, i) => {
            const Sym = SYMBOLS[CHAPTER_SYMBOLS[i % CHAPTER_SYMBOLS.length]];
            return (
              <Reveal key={c.title} className="mt-14">
                <div className="flex items-center gap-3 text-[var(--g-gold)]">
                  <Sym className="h-6 w-6" />
                  <span className="h-px flex-1 bg-gradient-to-r from-[var(--g-gold)]/50 to-transparent" />
                </div>
                <h2 className="font-display mt-4 text-[2rem] leading-tight md:text-[2.4rem]">{c.title}</h2>
                <RichText lines={c.body} className="mt-5" />
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="px-6 py-20 text-center">
        <Reveal className="mx-auto max-w-3xl">
          <GeoDivider symbol={Lotus} />
          <h2 className="font-display mt-8 text-[2.4rem] md:text-[3.2rem]">{ABOUT.neverChangedTitle}</h2>
          <p className="mx-auto mt-5 max-w-xl text-[1.1rem] text-white/75">{ABOUT.neverChangedIntro}</p>
          <ul className="mt-10 space-y-3">
            {ABOUT.questions.map((q, i) => (
              <li key={q} className="font-display text-gold-gradient text-[2rem] leading-tight md:text-[2.8rem]" style={{ opacity: 1 - i * 0.08 }}>
                {q}
              </li>
            ))}
          </ul>
          <img src="/images/gunavati-portrait-white-640.webp" srcSet="/images/gunavati-portrait-white-640.webp 640w, /images/gunavati-portrait-white-1080.webp 1080w" sizes="176px" alt="Gunavati smiling, in teal" loading="lazy" width="1080" height="1350" className="mx-auto mt-12 h-44 w-44 rounded-full border border-[var(--g-gold)]/45 object-cover object-[50%_22%] shadow-[0_20px_70px_-25px_rgba(64,208,198,0.6)]" />
          <p className="font-script mx-auto mt-8 max-w-xl text-[1.4rem] text-white/85">{ABOUT.neverChangedClosing}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/session" className="btn-gold">The Higher Self Session</Link>
            <Link to="/what-is-qhht" className="btn-ghost">What is QHHT?</Link>
          </div>
        </Reveal>
      </section>
      <Footer />
    </main>
  );
}
