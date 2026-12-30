import { Mail } from "lucide-react";
import { BOOK, LINKS } from "@/data/site";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { SriYantra } from "@/components/site/Geometry";
import { BookingForm, ContactForm, NewsletterForm } from "@/components/site/Forms";
import { Footer } from "@/components/site/Footer";

// Contact & Book. She has no booking tool yet, so this is a session request
// form that emails her (worker/forms.js). Once she has one (Calendly, Acuity,
// etc.), put its embed link in book.json "bookingEmbedUrl" (in the editor:
// Contact & Book > Booking embed link) and it replaces the form.
export default function Book() {
  return (
    <main id="main">
      <PageHeader kicker={BOOK.kicker} title={BOOK.title} symbol={SriYantra}>
        <p className="mx-auto mt-8 max-w-xl text-[1.08rem] text-white/75">{BOOK.intro}</p>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6" aria-label="Session details">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BOOK.facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.06} className="glass rounded-2xl p-6">
              <dt className="font-caps text-[0.62rem] text-[var(--g-gold)]">{f.label}</dt>
              <dd className="mt-3 text-[0.98rem] leading-relaxed text-white/80">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section id="request" className="mx-auto mt-16 grid max-w-6xl scroll-mt-28 gap-8 px-6 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="glass rounded-3xl p-6 md:p-10">
          <h2 className="font-display text-[2.1rem] leading-tight md:text-[2.5rem]">{BOOK.bookingTitle}</h2>
          <p className="mt-3 text-white/70">{BOOK.bookingText}</p>
          <div className="mt-8">
            {BOOK.bookingEmbedUrl ? (
              <iframe title={BOOK.bookingEmbedLabel || "Book a session"} src={BOOK.bookingEmbedUrl} loading="lazy" className="h-[720px] w-full rounded-2xl border-0 bg-white" />
            ) : (
              <BookingForm />
            )}
          </div>
        </Reveal>
        <div className="space-y-8">
          <div id="contact" className="scroll-mt-28">
          <Reveal delay={0.08} className="glass rounded-3xl p-6 md:p-8">
            <h2 className="font-display text-[1.9rem] leading-tight">{BOOK.contactTitle}</h2>
            <p className="mt-3 text-white/70">{BOOK.contactText}</p>
            <div className="mt-6 flex items-center gap-4">
              <img src="/images/gunavati-portrait-wood-640.webp" srcSet="/images/gunavati-portrait-wood-640.webp 640w, /images/gunavati-portrait-wood-1080.webp 1080w" sizes="80px" alt="Gunavati smiling" loading="lazy" width="640" height="800" className="h-20 w-20 rounded-full border border-[var(--g-gold)]/40 object-cover object-[50%_30%]" />
              <a href={`mailto:${LINKS.contactEmail}`} className="flex items-center gap-2 text-sm text-[var(--g-gold)] hover:underline">
                <Mail size={16} /> {LINKS.contactEmail}
              </a>
            </div>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>
          </div>
          <Reveal delay={0.12} className="rounded-3xl border border-[var(--g-gold)]/30 p-6 md:p-8" style={{ background: "linear-gradient(150deg, rgba(227,192,127,0.14), rgba(24,140,152,0.16) 60%, rgba(11,13,31,0.5))" }}>
            <h2 className="font-display text-[1.9rem] leading-tight">{BOOK.newsletterTitle}</h2>
            <p className="mt-3 text-white/75">{BOOK.newsletterText}</p>
            <div className="mt-6">
              <NewsletterForm source="book" compact />
            </div>
          </Reveal>
        </div>
      </section>
      <Footer />
    </main>
  );
}
