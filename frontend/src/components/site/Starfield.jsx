import { useEffect, useMemo, useRef } from "react";
import { drawStars } from "@/utils/stars";

// Stars on a canvas (drawn once, redrawn on resize), plus a handful of
// CSS-twinkling stars on top.
export const Starfield = ({ className = "", density, seed = 7, twinklers = 14 }) => {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    let t = null;
    const draw = () => drawStars(c, { density, seed });
    draw();
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(draw, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, [density, seed]);
  const tw = useMemo(() => {
    let s = seed * 31 + 1;
    const rnd = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    return Array.from({ length: twinklers }, () => ({ left: rnd() * 100, top: rnd() * 100, d: 2.5 + rnd() * 4, delay: rnd() * 5, size: 1.5 + rnd() * 2 }));
  }, [seed, twinklers]);
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      {tw.map((s, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-white"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDuration: `${s.d}s`, animationDelay: `${s.delay}s`, boxShadow: "0 0 6px 1px rgba(255,240,210,0.7)" }}
        />
      ))}
    </div>
  );
};
