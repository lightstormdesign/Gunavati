import { useEffect } from "react";

// Pauses an element's CSS animations while it's off screen: adds the
// .is-offscreen class (index.css pauses spins, twinkles and wingbeats
// under it). Keeps phones cool on long pages.
export const useOffscreen = (ref) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-offscreen", !e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
