import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { HOME, WORLD } from "@/data/site";
import { Starfield } from "@/components/site/Starfield";
import { FlowerOfLife, LakshmiYantra, SriYantra } from "@/components/site/Geometry";
import { BambooCorner, MauiFar, MauiMid, MauiSea, PlumeriaCorner } from "@/components/site/MauiScene";
import { prefersReducedMotion, useOffscreen } from "@/hooks/useOffscreen";

// The opening journey: Gunavati's own idea. Every QHHT induction follows the
// same imagery: a red bird, a protective triangle of light, a beautiful
// place, then floating up on a cloud through time and space. Scrolling plays
// it, all drawn in code (no video): Soleil's scroll-world pattern
// (SCROLL_WORLD_PLAYBOOK.md) with DesertSunset's approach of drawing every
// layer once and only moving or fading it.
//
//   p 0.00  the portal: her rainbow portrait and the hook ("Your Higher Self
//           has been waiting to talk to you."), her mandala turning behind her
//   p 0.06  dawn; the red bird (an ʻiʻiwi, Hawaii's scarlet honeycreeper)
//           glides across and leads the eye
//   p 0.24  a golden triangle of light draws itself around you
//   p 0.38  the beautiful place: Maui at golden hour; the triangle opens
//   p 0.54  a soft cloud rises beneath you
//   p 0.62  the camera lifts: the land sinks away, the sky deepens to night,
//           stars, galaxies, and the Flower of Life, Sri Yantra and Lakshmi
//           yantra appear faintly in the cosmos, slowly turning
//   p 0.88  arrival: Return to Source (the Home hero)
//
// The lines that fade in at each stage come from content/world.json
// (placeholders until she sends the induction text). For reduced motion it's
// a calm still: the cosmos, the geometry and the hero, no scrolling scene.

const WORLD_VH = 680; // how long the journey is, in screen heights
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const ramp = (p, a, b) => smooth(clamp((p - a) / (b - a)));
// in, hold, out
const band = (p, a, b, c, d) => (p < b ? ramp(p, a, b) : 1 - ramp(p, c, d));

const ARRIVE_P = 0.9;
const SEEN_KEY = "gunavati-world-seen";

const RedBird = () => (
  <svg viewBox="0 0 160 110" className="h-full w-full overflow-visible" aria-hidden>
    <defs>
      <radialGradient id="bird-glow">
        <stop offset="0" stopColor="#ff6a4a" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ff6a4a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="bird-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ff4a3a" />
        <stop offset="1" stopColor="#b5121b" />
      </linearGradient>
    </defs>
    <circle cx="80" cy="60" r="70" fill="url(#bird-glow)" />
    {/* far wing */}
    <path className="bird-wing" style={{ animationDelay: "-0.12s" }} d="M78 56 C 66 30, 52 14, 30 6 C 46 24, 54 40, 64 58 Z" fill="#7a0d14" />
    {/* tail */}
    <path d="M44 66 C 30 70, 16 76, 4 86 C 20 84, 34 80, 48 72 Z" fill="#1d1012" />
    {/* body */}
    <path d="M44 66 C 52 54, 74 48, 96 50 C 110 51, 118 56, 122 62 C 116 72, 100 78, 82 78 C 66 78, 52 74, 44 66 Z" fill="url(#bird-body)" />
    {/* head and the long curved bill */}
    <circle cx="118" cy="56" r="10" fill="#e8262a" />
    <path d="M126 54 C 138 54, 148 60, 154 72 C 146 64, 138 60, 127 59 Z" fill="#f08a6a" />
    <circle cx="121" cy="54" r="1.8" fill="#14090a" />
    {/* near wing */}
    <path className="bird-wing" d="M84 56 C 74 26, 58 6, 34 -4 C 52 18, 62 38, 70 60 Z" fill="#1d1012" />
    <path className="bird-wing" d="M84 56 C 78 40, 70 28, 60 18 C 66 32, 70 44, 74 58 Z" fill="#c41a22" opacity="0.8" />
  </svg>
);

// The protective triangle, with its own gentle linework.
const Triangle = ({ pathRef, innerRef, glowRef }) => {
  const h = 92;
  const d = `M0 ${-h} L${(h * Math.sqrt(3)) / 2} ${h / 2} L${(-h * Math.sqrt(3)) / 2} ${h / 2} Z`;
  return (
    <svg viewBox="-100 -100 200 200" className="h-full w-full overflow-visible" fill="none" aria-hidden>
      <path ref={glowRef} d={d} stroke="#f5e1b4" strokeWidth="6" strokeOpacity="0.18" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
      <path ref={pathRef} d={d} stroke="#f5e1b4" strokeWidth="1.1" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
      <g ref={innerRef} stroke="#e3c07f" strokeWidth="0.5" opacity="0">
        <circle r={h / 2} />
        <path d={`M0 ${h / 2} L${(h * Math.sqrt(3)) / 4} ${-h / 4} L${(-h * Math.sqrt(3)) / 4} ${-h / 4} Z`} />
        <path d={`M0 ${-h} L0 ${h / 2} M${(h * Math.sqrt(3)) / 2} ${h / 2} L${(-h * Math.sqrt(3)) / 4} ${-h / 4} M${(-h * Math.sqrt(3)) / 2} ${h / 2} L${(h * Math.sqrt(3)) / 4} ${-h / 4}`} strokeOpacity="0.5" />
        <circle r="2" fill="#f5e1b4" />
      </g>
    </svg>
  );
};

const Line = ({ lineRef, children }) => (
  <p
    ref={lineRef}
    className="font-display pointer-events-none absolute inset-x-0 top-[16%] mx-auto max-w-[22rem] px-6 text-center text-[1.65rem] leading-snug text-white opacity-0 md:top-[9%] md:max-w-2xl md:text-[2.4rem]"
    style={{ textShadow: "0 2px 24px rgba(11,13,31,0.55), 0 1px 3px rgba(11,13,31,0.5)" }}
  >
    {children}
  </p>
);

// In the moving world the hook on the portal is the page's h1; the reduced
// motion still shows only this, so there it's the h1.
const Hero = ({ heroRef, still = false }) => {
  const H = still ? "h1" : "h2";
  return (
    <div ref={heroRef} className={`absolute inset-0 flex items-center justify-center px-6 ${still ? "" : "pointer-events-none opacity-0"}`}>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[120vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(11,13,31,0.62), rgba(11,13,31,0.32) 55%, rgba(11,13,31,0) 100%)" }} aria-hidden />
      <div className="relative max-w-3xl text-center">
        <p className="font-caps text-[0.6rem] text-[var(--g-gold)] md:text-[0.7rem]">{HOME.heroKicker}</p>
        <H className="font-display mt-6 text-[2.35rem] leading-[1.08] md:text-[4.4rem]">
          {HOME.heroLines.map((l, i) => (
            <span key={i} className={`block ${i === 2 ? "mt-2 text-[1.7rem] text-[var(--g-gold-light)] md:text-[3rem]" : ""}`}>
              {l}
            </span>
          ))}
        </H>
        <p className="font-script mt-6 text-[1.3rem] text-white/85 md:text-[1.7rem]">{HOME.heroSubline}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/what-is-qhht" className="btn-gold pointer-events-auto">
            {HOME.primaryCta}
          </Link>
          <Link to="/meet-gunavati" className="btn-ghost pointer-events-auto">
            {HOME.secondaryCta}
          </Link>
        </div>
      </div>
    </div>
  );
};

const Cosmos = ({ geoRef, nebulaRef, starsRef, still }) => (
  <>
    <div ref={nebulaRef} className={`absolute inset-0 ${still ? "" : "opacity-0"}`} aria-hidden>
      <div className="absolute -left-[25%] top-[5%] h-[80vmax] w-[80vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(24,140,152,0.42), rgba(24,140,152,0) 62%)" }} />
      <div className="absolute -right-[30%] top-[30%] h-[70vmax] w-[70vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(64,208,198,0.28), rgba(64,208,198,0) 62%)" }} />
      <div className="absolute left-[55%] top-[8%] h-[30vmax] w-[30vmax] rounded-full" style={{ background: "radial-gradient(circle, rgba(163,235,227,0.3), rgba(163,235,227,0) 65%)" }} />
      {/* a small spiral galaxy */}
      <div className="absolute left-[12%] top-[14%] h-24 w-40 rotate-[-24deg] rounded-[50%] opacity-70 md:h-32 md:w-56" style={{ background: "radial-gradient(ellipse, rgba(255,240,215,0.9) 0%, rgba(163,235,227,0.35) 18%, rgba(24,140,152,0.18) 45%, rgba(24,140,152,0) 70%)" }} />
    </div>
    <div ref={starsRef} className={`absolute inset-0 ${still ? "" : "opacity-0"}`}>
      <Starfield density={0.00022} seed={5} twinklers={18} />
    </div>
    <div ref={geoRef} className={`absolute inset-0 text-[var(--g-gold)] ${still ? "opacity-40" : "opacity-0"}`} aria-hidden>
      <div className="absolute left-1/2 top-1/2 h-[118vmin] w-[118vmin] -translate-x-1/2 -translate-y-1/2 text-[var(--g-teal)] opacity-45">
        <FlowerOfLife className="spin-slow h-full w-full" strokeWidth={0.32} />
      </div>
      <div className="absolute -left-[14vmin] top-[6%] h-[46vmin] w-[46vmin] opacity-50 md:left-[4%]">
        <SriYantra className="spin-slower h-full w-full" strokeWidth={0.45} />
      </div>
      <div className="absolute -right-[12vmin] bottom-[6%] h-[42vmin] w-[42vmin] text-[var(--g-teal-light)] opacity-50 md:right-[5%]">
        <LakshmiYantra className="spin-slow h-full w-full" strokeWidth={0.45} />
      </div>
    </div>
  </>
);

// The calm still for reduced motion.
const StillWorld = () => {
  const ref = useRef(null);
  useOffscreen(ref);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("gunavati:world", { detail: true }));
  }, []);
  return (
    <section ref={ref} className="screen-h relative overflow-hidden" aria-label="Welcome">
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 10%, #2a2f66 0%, #161a3d 45%, #0b0d1f 85%)" }} />
      <Cosmos still />
      <Hero still />
    </section>
  );
};

export const InductionWorld = () => {
  const [still] = useState(prefersReducedMotion);
  return still ? <StillWorld /> : <MovingWorld />;
};

function MovingWorld() {
  const wrap = useRef(null);
  const stage = useRef(null);
  const r = {
    night: useRef(null),
    dawn: useRef(null),
    day: useRef(null),
    stars: useRef(null),
    nebula: useRef(null),
    geo: useRef(null),
    far: useRef(null),
    mid: useRef(null),
    sea: useRef(null),
    bamboo: useRef(null),
    plumeria: useRef(null),
    birdBox: useRef(null),
    tri: useRef(null),
    triPath: useRef(null),
    triGlow: useRef(null),
    triInner: useRef(null),
    cloud: useRef(null),
    portal: useRef(null),
    hero: useRef(null),
    progress: useRef(null),
    l1: useRef(null),
    l2: useRef(null),
    l3: useRef(null),
    l4: useRef(null),
    l5: useRef(null),
  };
  const auto = useRef(null);
  const arrived = useRef(false);
  useOffscreen(stage);

  const pAt = useCallback(() => {
    const el = wrap.current;
    if (!el) return 0;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const len = el.offsetHeight - window.innerHeight;
    return clamp((window.scrollY - top) / len);
  }, []);
  const yFor = useCallback((p) => {
    const el = wrap.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    return top + p * (el.offsetHeight - window.innerHeight);
  }, []);

  // ---- the frame: every layer moved or faded from p ----
  useEffect(() => {
    let raf = 0;
    let last = -1;
    const vh = () => window.innerHeight;
    const set = (ref, o, t) => {
      const el = ref.current;
      if (!el) return;
      if (o != null) el.style.opacity = o.toFixed(3);
      if (t != null) el.style.transform = t;
    };
    const frame = () => {
      raf = 0;
      const p = pAt();
      if (Math.abs(p - last) < 0.0004) return;
      last = p;
      const H = vh();

      // skies: night (portal) -> dawn -> golden day -> night
      const nightO = p < 0.3 ? 1 - ramp(p, 0.03, 0.12) : ramp(p, 0.62, 0.8);
      const dayO = ramp(p, 0.34, 0.46);
      set(r.night, nightO);
      set(r.dawn, p < 0.5 ? ramp(p, 0.03, 0.12) : 1 - ramp(p, 0.6, 0.72));
      set(r.day, p < 0.6 ? dayO : 1 - ramp(p, 0.6, 0.78));

      // stars, nebulae, geometry
      const starsO = p < 0.3 ? 1 - ramp(p, 0.04, 0.1) : ramp(p, 0.64, 0.82);
      set(r.stars, starsO);
      set(r.nebula, ramp(p, 0.7, 0.88));
      const g = ramp(p, 0.72, 0.9);
      set(r.geo, g * 0.85, `scale(${(0.86 + 0.14 * g).toFixed(3)})`);

      // the beautiful place: arrives, then sinks away as you rise
      const place = ramp(p, 0.36, 0.47);
      const rise = ramp(p, 0.6, 0.86);
      const settle = (1 - place) * 0.06 * H;
      set(r.far, place, `translate3d(0, ${(settle + rise * 0.55 * H).toFixed(1)}px, 0)`);
      set(r.mid, place, `translate3d(0, ${(settle * 1.3 + rise * 0.8 * H).toFixed(1)}px, 0)`);
      set(r.sea, place, `translate3d(0, ${(settle * 1.6 + rise * 1.0 * H).toFixed(1)}px, 0)`);
      const near = ramp(p, 0.4, 0.5);
      set(r.bamboo, near, `translate3d(${((1 - near) * -40).toFixed(1)}px, ${(rise * 1.4 * H).toFixed(1)}px, 0)`);
      set(r.plumeria, near, `translate3d(${((1 - near) * 40).toFixed(1)}px, ${(rise * 1.4 * H).toFixed(1)}px, 0)`);

      // the red bird: glides in from the left, across, and on up and away
      const bt = clamp((p - 0.06) / 0.2);
      const bx = -18 + bt * 128; // vw
      const by = 58 - Math.sin(bt * Math.PI) * 12 - bt * 14; // vh
      const bs = 0.8 + Math.sin(bt * Math.PI) * 0.35;
      set(r.birdBox, band(p, 0.06, 0.09, 0.22, 0.26), `translate3d(${bx.toFixed(2)}vw, ${by.toFixed(2)}vh, 0) scale(${bs.toFixed(3)}) rotate(${(-6 - bt * 6).toFixed(1)}deg)`);

      // the triangle draws itself, holds, then opens out around you
      const draw = ramp(p, 0.24, 0.35);
      const open = ramp(p, 0.4, 0.55);
      if (r.triPath.current) r.triPath.current.style.strokeDashoffset = (1 - draw).toFixed(4);
      if (r.triGlow.current) r.triGlow.current.style.strokeDashoffset = (1 - draw).toFixed(4);
      set(r.triInner, ramp(p, 0.31, 0.38) * (1 - open));
      set(r.tri, (p < 0.24 ? 0 : 1) * (1 - open * 0.9) * (1 - ramp(p, 0.52, 0.58)), `translate(-50%, -50%) scale(${(1 + open * 1.8).toFixed(3)})`);

      // the cloud rises beneath you, carries you, then thins
      const cl = ramp(p, 0.54, 0.66);
      set(r.cloud, cl * (1 - ramp(p, 0.86, 0.95) * 0.75), `translate3d(-50%, ${((1 - cl) * 70 + ramp(p, 0.66, 0.9) * 8).toFixed(2)}%, 0)`);

      // words
      set(r.l1, band(p, 0.09, 0.12, 0.2, 0.24));
      set(r.l2, band(p, 0.28, 0.31, 0.36, 0.4));
      set(r.l3, band(p, 0.45, 0.48, 0.53, 0.57));
      set(r.l4, band(p, 0.63, 0.66, 0.74, 0.78));
      set(r.l5, band(p, 0.8, 0.83, 0.86, 0.89));

      // portal, hero, progress
      set(r.portal, 1 - ramp(p, 0.01, 0.06));
      if (r.portal.current) r.portal.current.style.pointerEvents = p > 0.04 ? "none" : "auto";
      const heroO = ramp(p, 0.88, 0.95);
      set(r.hero, heroO, `translate3d(0, ${((1 - heroO) * 24).toFixed(1)}px, 0)`);
      if (r.hero.current) r.hero.current.style.pointerEvents = heroO > 0.6 ? "auto" : "none";
      if (r.progress.current) r.progress.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (r.progress.current) r.progress.current.parentElement.style.opacity = p > 0.005 && p < 0.97 ? "1" : "0";

      const nowArrived = p >= ARRIVE_P - 0.02;
      if (nowArrived !== arrived.current) {
        arrived.current = nowArrived;
        window.dispatchEvent(new CustomEvent("gunavati:world", { detail: nowArrived }));
        if (nowArrived) {
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch (e) {}
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onResize = () => {
      last = -1;
      onScroll();
    };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.dispatchEvent(new CustomEvent("gunavati:world", { detail: true }));
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Returning to Home from the menu in the same visit: start at the arrival.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch (e) {}
    const nav = performance.getEntriesByType?.("navigation")?.[0];
    const freshLoad = !window.history.state || !window.history.state.idx;
    if (seen && !freshLoad && nav) {
      requestAnimationFrame(() => window.scrollTo(0, yFor(ARRIVE_P + 0.03)));
    }
  }, [yFor]);

  // A slow, cinematic glide (the Begin button and Skip). Any touch, wheel or
  // key hands control straight back.
  const glideTo = useCallback(
    (targetP, ms) => {
      cancelAnimationFrame(auto.current);
      const from = window.scrollY;
      const to = yFor(targetP);
      const t0 = performance.now();
      const stop = () => {
        cancelAnimationFrame(auto.current);
        window.removeEventListener("wheel", stop);
        window.removeEventListener("touchstart", stop);
        window.removeEventListener("keydown", stop);
      };
      window.addEventListener("wheel", stop, { passive: true });
      window.addEventListener("touchstart", stop, { passive: true });
      window.addEventListener("keydown", stop);
      const step = (now) => {
        const t = clamp((now - t0) / ms);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        window.scrollTo(0, from + (to - from) * e);
        if (t < 1) auto.current = requestAnimationFrame(step);
        else stop();
      };
      auto.current = requestAnimationFrame(step);
    },
    [yFor],
  );
  useEffect(() => () => cancelAnimationFrame(auto.current), []);

  return (
    <section ref={wrap} className="relative" style={{ height: `${WORLD_VH}vh` }} aria-label="An opening journey: the QHHT induction">
      <div ref={stage} className="screen-h sticky top-0 overflow-hidden bg-[#0b0d1f]">
        {/* skies */}
        <div ref={r.dawn} className="absolute inset-0 opacity-0" style={{ background: "linear-gradient(180deg, #2b2d63 0%, #6a5fae 30%, #c99ac0 56%, #f1c3b0 76%, #f8e0c2 100%)" }} />
        <div ref={r.day} className="absolute inset-0 opacity-0" style={{ background: "linear-gradient(180deg, #4d6eac 0%, #8fb6d4 32%, #e9d6c0 62%, #f6caa0 82%, #f7d9b0 100%)" }} />
        <div ref={r.night} className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 10%, #2a2f66 0%, #161a3d 45%, #0b0d1f 85%)" }} />

        <Cosmos geoRef={r.geo} nebulaRef={r.nebula} starsRef={r.stars} />

        {/* the beautiful place */}
        <div ref={r.far} className="absolute inset-0 opacity-0 will-change-transform">
          <MauiFar />
        </div>
        <div ref={r.mid} className="absolute inset-0 opacity-0 will-change-transform">
          <MauiMid />
        </div>
        <div ref={r.sea} className="absolute inset-0 opacity-0 will-change-transform">
          <MauiSea />
        </div>
        <div ref={r.bamboo} className="absolute bottom-0 left-0 h-[46vh] w-[52vw] max-w-[520px] opacity-0 md:h-[58vh] will-change-transform">
          <BambooCorner className="h-full w-full" />
        </div>
        <div ref={r.plumeria} className="absolute bottom-0 right-0 h-[40vh] w-[50vw] max-w-[480px] opacity-0 md:h-[52vh] will-change-transform">
          <PlumeriaCorner className="h-full w-full" />
        </div>

        {/* the cloud */}
        <div ref={r.cloud} className="absolute bottom-[-8vh] left-1/2 h-[62vh] w-[220vw] opacity-0 md:w-[150vw] will-change-transform" aria-hidden>
          {[
            [8, 40, 46, 70],
            [26, 22, 40, 80],
            [44, 30, 44, 76],
            [60, 18, 36, 84],
            [74, 34, 42, 70],
            [34, 52, 60, 60],
            [58, 50, 60, 62],
          ].map(([l, t, w, h], i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${l}%`,
                top: `${t}%`,
                width: `${w}%`,
                height: `${h}%`,
                background: "radial-gradient(closest-side, rgba(255,250,244,0.96) 0%, rgba(250,236,232,0.85) 45%, rgba(231,210,230,0.35) 75%, rgba(231,210,230,0) 100%)",
              }}
            />
          ))}
        </div>

        {/* the red bird */}
        <div ref={r.birdBox} className="absolute left-0 top-0 h-[78px] w-[112px] opacity-0 md:h-[104px] md:w-[150px] will-change-transform" style={{ marginLeft: -56, marginTop: -39 }}>
          <RedBird />
        </div>

        {/* the triangle of light */}
        <div ref={r.tri} className="absolute left-1/2 top-[54%] h-[min(84vw,64vh)] w-[min(84vw,64vh)] opacity-0 will-change-transform" style={{ transform: "translate(-50%, -50%)" }}>
          <Triangle pathRef={r.triPath} innerRef={r.triInner} glowRef={r.triGlow} />
        </div>

        {/* words */}
        <Line lineRef={r.l1}>{WORLD.birdLine}</Line>
        <Line lineRef={r.l2}>{WORLD.triangleLine}</Line>
        <Line lineRef={r.l3}>{WORLD.placeLine}</Line>
        <Line lineRef={r.l4}>{WORLD.cloudLine}</Line>
        <Line lineRef={r.l5}>{WORLD.arrivalLine}</Line>

        {/* the portal */}
        <div ref={r.portal} className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          {/* her portrait in an arch, her mandala turning behind it. (When the
              portal video and her cutout arrive, see docs/CINEMATIC_PLAYBOOK.md.) */}
          <div className="relative h-[min(40vh,92vw)] w-[calc(min(40vh,92vw)*0.8)]">
            <div className="absolute left-1/2 top-[44%] aspect-square h-[132%] -translate-x-1/2 -translate-y-1/2 opacity-60" aria-hidden>
              <div className="breathe absolute inset-[-6%] rounded-full" style={{ background: "radial-gradient(circle, rgba(245,225,180,0.32), rgba(24,140,152,0.2) 45%, rgba(11,13,31,0) 70%)" }} />
              <img src="/images/gunavati-mandala-720.webp" srcSet="/images/gunavati-mandala-360.webp 360w, /images/gunavati-mandala-720.webp 720w" sizes="(max-width: 768px) 90vw, 60vh" alt="" className="spin-slower relative h-full w-full rounded-full" />
            </div>
            <div className="relative h-full w-full overflow-hidden rounded-t-full border border-[var(--g-gold)]/45 shadow-[0_30px_100px_-30px_rgba(64,208,198,0.65)]">
              <img src="/images/gunavati-rainbow-1040.webp" srcSet="/images/gunavati-rainbow-640.webp 640w, /images/gunavati-rainbow-1040.webp 1040w" sizes="(max-width: 768px) 74vw, 32vh" alt={WORLD.portraitAlt} width="1040" height="1036" className="h-full w-full object-cover object-[46%_30%]" fetchpriority="high" />
            </div>
          </div>
          <p className="font-caps mt-7 text-[0.6rem] text-[var(--g-gold)] md:mt-8 md:text-[0.7rem]">{WORLD.enterKicker}</p>
          <h1 className="font-display mt-3 max-w-[22ch] text-[1.95rem] leading-[1.12] md:text-[3.1rem]">{WORLD.enterPrompt}</h1>
          {WORLD.enterSub && <p className="mt-3 max-w-md text-[0.98rem] text-white/70 md:text-[1.05rem]">{WORLD.enterSub}</p>}
          <button type="button" onClick={() => glideTo(0.2, 6500)} className="btn-gold mt-6 md:mt-7">
            {WORLD.enterButton}
          </button>
          <p className="float-cue mt-5 flex flex-col items-center text-[0.68rem] tracking-[0.2em] text-white/55 uppercase md:mt-6">
            or scroll
            <ChevronDown size={18} className="mt-1" />
          </p>
        </div>

        {/* arrival */}
        <Hero heroRef={r.hero} />

        {/* skip, and the progress line */}
        <button type="button" onClick={() => glideTo(ARRIVE_P + 0.03, 1600)} className="absolute right-4 top-4 z-10 rounded-full px-3 py-2 text-[0.68rem] tracking-[0.18em] text-white/60 uppercase hover:text-white md:right-8 md:top-6" style={{ marginTop: "env(safe-area-inset-top)" }}>
          {WORLD.skipLabel}
        </button>
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10 transition-opacity duration-500" style={{ opacity: 0 }} aria-hidden>
          <div ref={r.progress} className="h-full origin-left bg-gradient-to-r from-[var(--g-gold)] to-[var(--g-teal)]" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </section>
  );
}
