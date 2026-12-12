// The beautiful place: Maui at golden hour, drawn in code. Haleakalā's long
// shield slope in the distance, the green ridges of the West Maui
// mountains, the ocean with the sun on it, bamboo leaves on one side (from
// her photo) and a plumeria branch on the other.
//
// Each depth is its own full-screen SVG (same 1600x1000 canvas, anchored to
// the bottom and cropped to fill like a cover photo), so the world can move
// each one at its own pace as the camera rises. The key shapes sit near the
// middle of the canvas, so phones (which see only the middle third) still
// get the sun, the mountain and the ridges. The foliage is anchored to the
// screen's corners instead.

const VB = "0 0 1600 1000";
const cover = { preserveAspectRatio: "xMidYMax slice", viewBox: VB };

export const MauiFar = () => (
  <svg {...cover} className="h-full w-full" aria-hidden>
    <defs>
      <radialGradient id="m-sun-glow" cx="820" cy="600" r="520" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff3d6" stopOpacity="0.95" />
        <stop offset="0.12" stopColor="#f8d9a0" stopOpacity="0.75" />
        <stop offset="0.45" stopColor="#f2b98d" stopOpacity="0.25" />
        <stop offset="1" stopColor="#f2b98d" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="m-hale" x1="0" y1="470" x2="0" y2="680" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#8d87bd" />
        <stop offset="1" stopColor="#d6c3d6" />
      </linearGradient>
    </defs>
    <circle cx="820" cy="600" r="520" fill="url(#m-sun-glow)" />
    <circle cx="820" cy="600" r="46" fill="#fff6e2" />
    {/* Haleakalā: a long, gentle shield volcano */}
    <path
      d="M520 672 C 640 640, 760 572, 880 520 C 930 500, 990 494, 1040 500 C 1180 520, 1330 584, 1460 628 C 1520 646, 1570 656, 1600 660 L1600 700 L520 700 Z"
      fill="url(#m-hale)"
      opacity="0.92"
    />
    <path d="M880 520 C 930 500, 990 494, 1040 500" fill="none" stroke="#f5e1b4" strokeOpacity="0.55" strokeWidth="2" />
  </svg>
);

export const MauiMid = () => (
  <svg {...cover} className="h-full w-full" aria-hidden>
    <defs>
      <linearGradient id="m-ridge" x1="0" y1="430" x2="0" y2="700" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#5f7f3a" />
        <stop offset="0.55" stopColor="#3d5a26" />
        <stop offset="1" stopColor="#2a3f1b" />
      </linearGradient>
      <linearGradient id="m-low" x1="0" y1="620" x2="0" y2="700" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#4c6a2c" />
        <stop offset="1" stopColor="#30461e" />
      </linearGradient>
    </defs>
    {/* West Maui ridges: steep, fluted, green */}
    <path
      d="M0 560 C 60 520, 120 540, 170 500 C 220 462, 260 520, 320 480 C 380 440, 420 470, 460 440 C 500 410, 530 450, 560 430 C 600 404, 630 448, 660 452 C 700 458, 720 500, 760 540 C 800 580, 860 620, 940 650 L 940 700 L 0 700 Z"
      fill="url(#m-ridge)"
    />
    {/* the flutes: valleys catching the low sun */}
    <g fill="none" stroke="#9fb36a" strokeOpacity="0.35" strokeWidth="2.2" strokeLinecap="round">
      <path d="M170 502 C 180 560, 170 610, 190 660" />
      <path d="M320 482 C 330 540, 316 600, 340 660" />
      <path d="M460 442 C 470 510, 456 580, 480 650" />
      <path d="M560 432 C 572 500, 560 570, 590 650" />
      <path d="M660 452 C 668 520, 664 580, 690 650" />
    </g>
    <path d="M0 640 C 260 620, 560 640, 880 652 C 1100 660, 1360 656, 1600 648 L1600 700 L0 700 Z" fill="url(#m-low)" />
    {/* a line of palms along the shore */}
    <g fill="#24361a">
      {[380, 412, 980, 1012, 1250].map((x, i) => (
        <g key={x} transform={`translate(${x} ${646 - (i % 2) * 6})`}>
          <path d="M0 0 C 2 -18, 4 -34, 3 -48" stroke="#24361a" strokeWidth="2.4" fill="none" />
          <path d="M3 -48 C -10 -54, -22 -50, -28 -42 C -16 -48, -6 -48, 3 -48 Z M3 -48 C 16 -55, 28 -50, 32 -41 C 20 -48, 10 -48, 3 -48 Z M3 -48 C -4 -60, -14 -64, -22 -62 C -10 -58, -2 -54, 3 -48 Z M3 -48 C 10 -61, 20 -64, 27 -60 C 16 -58, 8 -54, 3 -48 Z" />
        </g>
      ))}
    </g>
  </svg>
);

// the sun's glitter on the water: short gold strokes that widen toward you
const glitter = (() => {
  const out = [];
  let s = 3;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < 70; i++) {
    const t = rnd();
    const y = 668 + t * t * 320;
    const spread = 30 + t * 260;
    const x = 820 + (rnd() - 0.5) * spread;
    const w = 6 + t * 40 * rnd();
    out.push({ x, y, w, o: 0.35 + rnd() * 0.6, d: 2 + rnd() * 4, delay: rnd() * 4 });
  }
  return out;
})();

export const MauiSea = () => (
  <svg {...cover} className="h-full w-full" aria-hidden>
    <defs>
      <linearGradient id="m-sea" x1="0" y1="660" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#b9e0d6" />
        <stop offset="0.25" stopColor="#6fb3b4" />
        <stop offset="0.7" stopColor="#2c6f86" />
        <stop offset="1" stopColor="#173d5c" />
      </linearGradient>
      <linearGradient id="m-path" x1="0" y1="660" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff1cf" stopOpacity="0.85" />
        <stop offset="1" stopColor="#f5c99a" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect x="0" y="660" width="1600" height="340" fill="url(#m-sea)" />
    <path d="M790 660 L 850 660 L 1100 1000 L 540 1000 Z" fill="url(#m-path)" opacity="0.45" />
    <g fill="none" stroke="#e8f5f0" strokeOpacity="0.25" strokeWidth="1.5">
      <path d="M0 720 C 200 714, 400 724, 600 718 S 1000 712, 1200 720 S 1500 716, 1600 718" />
      <path d="M0 800 C 240 790, 480 806, 720 796 S 1200 790, 1600 800" />
      <path d="M0 900 C 260 886, 520 908, 800 894 S 1300 886, 1600 900" />
    </g>
    <g fill="#fff3d6">
      {glitter.map((g, i) => (
        <rect key={i} className="twinkle" x={g.x} y={g.y} width={g.w} height={1.6 + (g.y - 660) / 160} rx="1" opacity={g.o} style={{ animationDuration: `${g.d}s`, animationDelay: `${g.delay}s` }} />
      ))}
    </g>
  </svg>
);

// ---- the near foliage, anchored to the screen's corners ----
const leaf = (len, w) => `M0 0 C ${w} ${-len * 0.25}, ${w * 0.8} ${-len * 0.7}, 0 ${-len} C ${-w * 0.8} ${-len * 0.7}, ${-w} ${-len * 0.25}, 0 0 Z`;
const BAMBOO = [
  [40, 420, -58, 260, 26],
  [70, 430, -40, 300, 28],
  [20, 400, -72, 220, 22],
  [110, 440, -24, 280, 26],
  [150, 450, -8, 250, 22],
  [60, 380, -86, 200, 20],
  [190, 452, 10, 230, 22],
  [130, 300, -50, 180, 18],
  [90, 250, -66, 170, 16],
  [220, 470, 26, 200, 20],
];

export const BambooCorner = ({ className = "" }) => (
  <svg viewBox="0 0 420 480" preserveAspectRatio="xMinYMax meet" className={className} aria-hidden>
    <g stroke="#2b3f15" strokeWidth="9" strokeLinecap="round">
      <path d="M30 480 C 40 360, 60 250, 70 120" fill="none" />
      <path d="M90 480 C 96 380, 110 280, 130 170" fill="none" />
    </g>
    <g stroke="#3c5520" strokeWidth="2">
      <path d="M38 400 h12 M48 300 h12 M60 200 h12 M96 410 h12 M104 320 h12 M118 230 h12" />
    </g>
    {BAMBOO.map(([x, y, a, len, w], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a + 90})`}>
        <path d={leaf(len, w)} fill={i % 3 === 0 ? "#3d4f12" : i % 3 === 1 ? "#2e3f10" : "#4c6118"} />
        <path d={`M0 0 L0 ${-len * 0.96}`} stroke="#747f3e" strokeOpacity="0.6" strokeWidth="1.3" />
      </g>
    ))}
  </svg>
);

const Plumeria = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path d="M0 0 C 10 -6, 26 -14, 30 -28 C 32 -38, 22 -42, 14 -36 C 6 -28, 2 -14, 0 0 Z" fill="#fffaf0" />
        <path d="M0 0 C 4 -8, 9 -16, 14 -22" stroke="#f6d77c" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      </g>
    ))}
    <circle r="5" fill="#f2c14e" />
  </g>
);

export const PlumeriaCorner = ({ className = "" }) => (
  <svg viewBox="0 0 420 480" preserveAspectRatio="xMaxYMax meet" className={className} aria-hidden>
    <path d="M420 470 C 360 440, 330 400, 300 350 C 280 316, 250 300, 220 296" fill="none" stroke="#5b4636" strokeWidth="12" strokeLinecap="round" />
    <path d="M330 404 C 300 400, 270 410, 250 430" fill="none" stroke="#5b4636" strokeWidth="8" strokeLinecap="round" />
    {[
      [210, 290, -30, 150, 30],
      [230, 300, 20, 130, 28],
      [245, 435, 160, 120, 26],
      [300, 350, 70, 110, 24],
    ].map(([x, y, a, len, w], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
        <path d={leaf(len, w)} fill={i % 2 ? "#3d5a26" : "#2f4a1e"} />
        <path d={`M0 0 L0 ${-len * 0.95}`} stroke="#8aa25a" strokeOpacity="0.5" strokeWidth="1.4" />
      </g>
    ))}
    <Plumeria x={214} y={268} s={1.05} r={10} />
    <Plumeria x={250} y={252} s={0.85} r={40} />
    <Plumeria x={190} y={300} s={0.8} r={-20} />
    <Plumeria x={240} y={420} s={0.9} r={-10} />
    <Plumeria x={268} y={444} s={0.7} r={30} />
  </svg>
);
