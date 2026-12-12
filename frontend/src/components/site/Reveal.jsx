import { useEffect, useRef, useState } from "react";

// Scroll-reveal wrapper (Soleil's, same API), eased with a plain CSS
// transition instead of framer-motion so the home page ships less script.
// Drives its own IntersectionObserver plus a position check as a safety net
// (some browsers throttle observers in background tabs), so content can never
// stay invisible. Reduced motion: shown at once (index.css).
export const Reveal = ({ children, delay = 0, y = 28, className = "", style, ...rest }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setShown(true);
    };
    const reached = () => {
      const el = ref.current;
      if (!el) return true;
      return el.getBoundingClientRect().top < window.innerHeight * 0.92;
    };
    const io = new IntersectionObserver((entries) => entries[0].isIntersecting && reveal(), { rootMargin: "0px 0px -8% 0px" });
    if (ref.current) io.observe(ref.current);
    const check = () => reached() && reveal();
    const fallback = setTimeout(check, 1000);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      io.disconnect();
      clearTimeout(fallback);
      window.removeEventListener("scroll", check);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translateY(${y}px)`,
        transition: `opacity 1.1s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 1.1s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
      {...rest}
    >
      {children}
    </div>
  );
};
