// Sacred geometry, drawn in code as fine gold linework (SVG). Every shape
// uses currentColor, so its colour comes from the text colour around it.
// Gunavati named the Flower of Life, the Sri Yantra and the Lakshmi yantra;
// the smaller symbols (seed of life, triangle, vesica, hexagram) are the
// menu icons and step markers.

const R3 = Math.sqrt(3);

// ---- Flower of Life: 19 circles inside a bounding circle ----
const flowerCentres = (r) => {
  const pts = [[0, 0]];
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3;
    pts.push([r * Math.cos(a), r * Math.sin(a)]);
    pts.push([2 * r * Math.cos(a), 2 * r * Math.sin(a)]);
    const b = a + Math.PI / 6;
    pts.push([R3 * r * Math.cos(b), R3 * r * Math.sin(b)]);
  }
  return pts;
};

export const FlowerOfLife = ({ className = "", strokeWidth = 0.6, title }) => {
  const r = 30;
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      {flowerCentres(r).map(([x, y], i) => (
        <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r={r} />
      ))}
      <circle r={r * 3} />
      <circle r={r * 3 + 4} strokeOpacity="0.6" />
    </svg>
  );
};

export const SeedOfLife = ({ className = "", strokeWidth = 1.4 }) => {
  const r = 30;
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden>
      <circle r={r} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <circle key={k} cx={(r * Math.cos((k * Math.PI) / 3)).toFixed(2)} cy={(r * Math.sin((k * Math.PI) / 3)).toFixed(2)} r={r} />
      ))}
      <circle r={r * 2} />
    </svg>
  );
};

// ---- Sri Yantra: nine interlocking triangles, lotus rings, the bhupura ----
// A faithful-looking construction in a unit circle (y down). Four triangles
// point up (Shiva) and five point down (Shakti), around the bindu.
const UP = [
  [-0.96, 0.6],
  [-0.78, 0.42],
  [-0.56, 0.26],
  [-0.3, 0.12],
];
const DOWN = [
  [-0.6, 0.96],
  [-0.44, 0.78],
  [-0.26, 0.58],
  [-0.1, 0.38],
  [0.02, 0.22],
];
const tri = (apex, base, up, s) => {
  const h = Math.abs(base - apex);
  const chord = Math.sqrt(Math.max(0, 1 - base * base));
  const w = Math.min(chord, h * 0.66);
  return up
    ? `M0 ${apex * s} L${w * s} ${base * s} L${-w * s} ${base * s} Z`
    : `M0 ${base * s} L${w * s} ${apex * s} L${-w * s} ${apex * s} Z`;
};
const petals = (n, r1, r2, bulge = 0.55) => {
  const out = [];
  for (let k = 0; k < n; k++) {
    const a0 = (k / n) * Math.PI * 2;
    const a1 = ((k + 1) / n) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    const p0 = [r1 * Math.cos(a0), r1 * Math.sin(a0)];
    const p1 = [r1 * Math.cos(a1), r1 * Math.sin(a1)];
    const tip = [r2 * Math.cos(am), r2 * Math.sin(am)];
    const c0 = [(r1 + (r2 - r1) * bulge) * Math.cos(a0 + 0.02), (r1 + (r2 - r1) * bulge) * Math.sin(a0 + 0.02)];
    const c1 = [(r1 + (r2 - r1) * bulge) * Math.cos(a1 - 0.02), (r1 + (r2 - r1) * bulge) * Math.sin(a1 - 0.02)];
    const f = (p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
    out.push(`M${f(p0)} Q${f(c0)} ${f(tip)} Q${f(c1)} ${f(p1)}`);
  }
  return out.join(" ");
};
const bhupura = (h, g) => {
  // a square with a T-shaped gate on each side
  const gate = g * 0.5;
  const d = g * 0.35;
  const side = (rot) =>
    `<g transform="rotate(${rot})"><path d="M${-h} ${-h} L${-gate} ${-h} L${-gate} ${-h - d} L${gate} ${-h - d} L${gate} ${-h} L${h} ${-h}"/></g>`;
  return [0, 90, 180, 270].map(side).join("");
};

export const SriYantra = ({ className = "", strokeWidth = 0.7, title }) => {
  const s = 46;
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <g dangerouslySetInnerHTML={{ __html: bhupura(92, 40) + bhupura(86, 36) }} />
      <circle r={80} strokeOpacity="0.7" />
      <circle r={77} strokeOpacity="0.5" />
      <path d={petals(16, 66, 76)} />
      <circle r={66} />
      <path d={petals(8, 52, 66)} />
      <circle r={s + 2} />
      <g>
        {UP.map(([a, b], i) => (
          <path key={`u${i}`} d={tri(a, b, true, s)} />
        ))}
        {DOWN.map(([a, b], i) => (
          <path key={`d${i}`} d={tri(a, b, false, s)} />
        ))}
      </g>
      <circle r={1.8} fill="currentColor" />
    </svg>
  );
};

// ---- Lakshmi yantra: bhupura, eight-petal lotus, octagram, hexagram ----
export const LakshmiYantra = ({ className = "", strokeWidth = 0.7, title }) => (
  <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
    {title && <title>{title}</title>}
    <g dangerouslySetInnerHTML={{ __html: bhupura(92, 44) }} />
    <circle r={78} strokeOpacity="0.6" />
    <path d={petals(8, 56, 76, 0.7)} />
    <circle r={56} />
    <rect x={-38} y={-38} width={76} height={76} />
    <rect x={-38} y={-38} width={76} height={76} transform="rotate(45)" />
    <circle r={36} strokeOpacity="0.7" />
    <path d={`M0 -30 L${(15 * R3).toFixed(2)} 15 L${(-15 * R3).toFixed(2)} 15 Z`} />
    <path d={`M0 30 L${(15 * R3).toFixed(2)} -15 L${(-15 * R3).toFixed(2)} -15 Z`} />
    <circle r={6} />
    <circle r={1.8} fill="currentColor" />
  </svg>
);

// ---- Small symbols ----
export const TriangleOfLight = ({ className = "", strokeWidth = 1.4 }) => (
  <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" aria-hidden>
    <path d={`M0 -84 L${(42 * R3).toFixed(2)} 42 L${(-42 * R3).toFixed(2)} 42 Z`} />
    <circle r={42} strokeOpacity="0.8" />
    <path d={`M0 42 L${(21 * R3).toFixed(2)} -21 L${(-21 * R3).toFixed(2)} -21 Z`} strokeOpacity="0.6" />
    <circle r={3} fill="currentColor" />
  </svg>
);

export const Vesica = ({ className = "", strokeWidth = 1.4 }) => (
  <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden>
    <circle cx={-22} r={44} />
    <circle cx={22} r={44} />
    <path d={`M0 ${(-44 * R3) / 2} L0 ${(44 * R3) / 2}`} strokeOpacity="0.7" />
  </svg>
);

export const Hexagram = ({ className = "", strokeWidth = 1.4 }) => (
  <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" aria-hidden>
    <circle r={74} strokeOpacity="0.7" />
    <path d={`M0 -64 L${(32 * R3).toFixed(2)} 32 L${(-32 * R3).toFixed(2)} 32 Z`} />
    <path d={`M0 64 L${(32 * R3).toFixed(2)} -32 L${(-32 * R3).toFixed(2)} -32 Z`} />
  </svg>
);

export const Lotus = ({ className = "", strokeWidth = 1.4 }) => (
  <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden>
    <path d={petals(8, 18, 70, 0.6)} />
    <circle r={18} />
    <circle r={4} fill="currentColor" />
  </svg>
);

export const Metatron = ({ className = "", strokeWidth = 1.2 }) => {
  const pts = [[0, 0]];
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 - Math.PI / 2;
    pts.push([34 * Math.cos(a), 34 * Math.sin(a)]);
    pts.push([68 * Math.cos(a), 68 * Math.sin(a)]);
  }
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r={14} />
      ))}
      <path d={`M0 -68 L${(34 * R3).toFixed(2)} 34 L${(-34 * R3).toFixed(2)} 34 Z M0 68 L${(34 * R3).toFixed(2)} -34 L${(-34 * R3).toFixed(2)} -34 Z`} strokeOpacity="0.7" />
    </svg>
  );
};

// Step symbols on the Journey page, by name (journey.json "symbol")
export const SYMBOLS = {
  seed: SeedOfLife,
  triangle: TriangleOfLight,
  sriyantra: SriYantra,
  flower: FlowerOfLife,
  lakshmi: LakshmiYantra,
  lotus: Lotus,
  vesica: Vesica,
  hexagram: Hexagram,
  metatron: Metatron,
};

// A thin gold divider with a small symbol in the middle.
export const GeoDivider = ({ symbol: Sym = SeedOfLife, className = "" }) => (
  <div className={`flex items-center justify-center gap-4 text-[var(--g-gold)] ${className}`} aria-hidden>
    <span className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--g-gold)]/60 md:w-28" />
    <Sym className="h-7 w-7 opacity-80" />
    <span className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--g-gold)]/60 md:w-28" />
  </div>
);
