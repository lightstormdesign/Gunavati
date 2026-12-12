import { useRef } from "react";
import { useLocation } from "react-router-dom";
import { Starfield } from "@/components/site/Starfield";
import { FlowerOfLife } from "@/components/site/Geometry";
import { useOffscreen } from "@/hooks/useOffscreen";

// The cosmos behind every page except Home (Home draws its own world):
// deep indigo, soft violet and teal nebulae, stars, and one Flower of Life
// turning very slowly. Fixed, drawn once, costs next to nothing to scroll.
export const CosmicBackdrop = () => {
  const { pathname } = useLocation();
  const ref = useRef(null);
  useOffscreen(ref);
  if (pathname === "/admin") return null;
  return (
    <div ref={ref} className="cosmic-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0" style={{ background: "radial-gradient(120% 80% at 50% 0%, #232858 0%, #161a3d 38%, #0b0d1f 75%)" }} />
      <div className="absolute -left-[20%] top-[10%] h-[70vmax] w-[70vmax] rounded-full opacity-40" style={{ background: "radial-gradient(circle, rgba(122,108,192,0.45), rgba(122,108,192,0) 65%)" }} />
      <div className="absolute -right-[25%] bottom-[-10%] h-[65vmax] w-[65vmax] rounded-full opacity-30" style={{ background: "radial-gradient(circle, rgba(124,198,189,0.35), rgba(124,198,189,0) 65%)" }} />
      <Starfield density={0.00016} seed={11} twinklers={12} />
      <div className="absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 text-[var(--g-gold)] opacity-[0.07]">
        <FlowerOfLife className="spin-slow h-full w-full" strokeWidth={0.35} />
      </div>
    </div>
  );
};
