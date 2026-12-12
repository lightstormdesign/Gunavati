import { Reveal } from "@/components/site/Reveal";
import { GeoDivider } from "@/components/site/Geometry";

export const PageHeader = ({ kicker, title, subtitle, symbol, children }) => (
  <header className="mx-auto max-w-3xl px-6 pb-10 pt-36 text-center md:pt-44">
    <Reveal>
      {kicker && <p className="font-caps print-gold text-[0.66rem] text-[var(--g-gold)]">{kicker}</p>}
      <h1 className="font-display mt-4 text-[2.7rem] leading-[1.05] md:text-[4.2rem]">{title}</h1>
      {subtitle && <p className="font-script mt-4 text-[1.35rem] text-white/80 md:text-2xl">{subtitle}</p>}
      <GeoDivider symbol={symbol} className="mt-8" />
      {children}
    </Reveal>
  </header>
);
