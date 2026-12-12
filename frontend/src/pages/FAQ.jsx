import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { FAQ as DATA } from "@/data/site";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Metatron } from "@/components/site/Geometry";
import { RichText } from "@/components/site/RichText";
import { Footer } from "@/components/site/Footer";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const Item = ({ item, id }) => {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-white/10">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((o) => !o)}
          className="group flex w-full items-center justify-between gap-6 py-5 text-left"
        >
          <span className="font-display text-[1.35rem] leading-snug text-white/90 group-hover:text-white md:text-[1.55rem]">{item.q}</span>
          <Plus className={`h-5 w-5 shrink-0 text-[var(--g-gold)] transition-transform duration-500 ${open ? "rotate-45" : ""}`} aria-hidden />
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className="faq-a" data-open={open}>
        <div>
          <RichText lines={item.a} className="pb-6 pr-2 md:pr-10" />
        </div>
      </div>
    </li>
  );
};

export default function FAQ() {
  return (
    <main id="main">
      <PageHeader kicker={DATA.kicker} title={DATA.title} symbol={Metatron}>
        <p className="mx-auto mt-8 max-w-xl text-[1.08rem] text-white/75">{DATA.intro}</p>
        <nav aria-label="FAQ sections" className="mt-8 flex flex-wrap justify-center gap-2">
          {DATA.groups.map((g) => (
            <a key={g.title} href={`#${slug(g.title)}`} className="rounded-full border border-[var(--g-line)] px-4 py-2 text-[0.8rem] text-white/75 hover:border-[var(--g-gold)]/60 hover:text-white">
              {g.title}
            </a>
          ))}
        </nav>
      </PageHeader>
      <div className="mx-auto max-w-3xl px-6">
        {DATA.groups.map((g) => (
          <Reveal key={g.title}>
            <section id={slug(g.title)} className="glass mb-8 scroll-mt-28 rounded-3xl px-6 pt-6 md:px-10 md:pt-8" aria-labelledby={`${slug(g.title)}-h`}>
              <h2 id={`${slug(g.title)}-h`} className="font-caps text-[0.7rem] text-[var(--g-gold)]">
                {g.title}
              </h2>
              <ul className="mt-2">
                {g.items.map((it) => (
                  <Item key={it.q} item={it} id={`faq-${slug(it.q)}`} />
                ))}
              </ul>
              <div className="h-4" />
            </section>
          </Reveal>
        ))}
      </div>
      <section className="px-6 py-16 text-center">
        <Reveal>
          <h2 className="font-display text-[2.2rem] md:text-[2.8rem]">Still wondering about something?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/70">We can talk beforehand about whether this experience is a suitable fit for you.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/book" className="btn-gold">Contact & Book</Link>
            <Link to="/preparing-your-questions" className="btn-ghost">Preparing Your Questions</Link>
          </div>
        </Reveal>
      </section>
      <Footer />
    </main>
  );
}
