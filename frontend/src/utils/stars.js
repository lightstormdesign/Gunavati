// A field of stars drawn once onto a canvas (no animation loop: the
// twinkle is a few CSS-animated stars on top). The device pixel ratio is
// capped so mid-range phones stay smooth.
export function drawStars(canvas, { density = 0.00018, seed = 7, tint = true } = {}) {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const n = Math.round(w * h * density);
  const tints = ["255,255,255", "245,225,180", "205,195,255", "190,235,230"];
  for (let i = 0; i < n; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = rnd() < 0.92 ? rnd() * 0.9 + 0.2 : rnd() * 1.4 + 0.8;
    const a = 0.25 + rnd() * 0.75;
    ctx.fillStyle = `rgba(${tint ? tints[Math.floor(rnd() * tints.length)] : tints[0]},${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > 1.2) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
      g.addColorStop(0, `rgba(255,240,210,${a * 0.35})`);
      g.addColorStop(1, "rgba(255,240,210,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r * 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
