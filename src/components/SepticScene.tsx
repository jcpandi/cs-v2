/**
 * Cut-away illustration of a home septic system: house -> inlet -> two-compartment concrete tank ->
 * distribution box -> gravel drain-field trench. Daytime palette to sit on the cream page.
 * GSAP hooks (class names):
 *   .s-cam          camera group (zoomed per step)
 *   .s-part-*       groups that get highlighted per step
 *   .s-flow         dashed water lines inside the pipes (dash offset animated)
 *   .s-drip         drops leaving the perforated pipe
 *   .s-bubble       gas bubbles rising from the sludge
 *   .s-settle       solids sinking in the tank
 *   .s-ripple       liquid surface line
 *   .s-cloud        clouds drifting
 */

// Small deterministic PRNG so server and client render identical markup
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r1 = (n: number) => Math.round(n * 10) / 10;

const GROUND = 470;

function grassPath() {
  const R = rng(7);
  let d = `M0 ${GROUND + 2}`;
  for (let x = 0; x <= 1600; x += 5) {
    const h = 5 + R() * 9;
    const lean = (R() - 0.5) * 5;
    d += `L${r1(x + 1.5 + lean)} ${r1(GROUND - h)}L${x + 3} ${GROUND + 1}`;
  }
  return d + `L1600 ${GROUND + 6}L0 ${GROUND + 6}Z`;
}

function wavy(y: number, amp: number, seed: number) {
  const R = rng(seed);
  let d = `M0 ${y}`;
  for (let x = 100; x <= 1600; x += 100) d += `Q${x - 50} ${r1(y + (R() - 0.5) * amp * 2)} ${x} ${r1(y + (R() - 0.5) * amp)}`;
  return d;
}

// Rendered tree images (transparent WebP) placed along the horizon
const TREE_IMGS = [
  { src: "/photos/tree-1.webp", ar: 299 / 360 },
  { src: "/photos/tree-2.webp", ar: 242 / 360 },
  { src: "/photos/tree-3.webp", ar: 211 / 360 },
];
const TREES = (() => {
  const R = rng(11);
  const xs = [30, 130, 230, 330, 440, 545, 965, 1070, 1185, 1300, 1420, 1535];
  return xs.map((x, i) => {
    const far = i % 2 === 1;
    const h = Math.round((far ? 120 : 160) + R() * 50);
    const t = TREE_IMGS[(i * 7 + 1) % 3];
    const w = Math.round(h * t.ar);
    return { x: Math.round(x - w / 2), y: GROUND + 3 - h, w, h, src: t.src, far };
  });
})();

const ROCKS = (() => {
  const R = rng(23);
  const out: { x: number; y: number; rx: number; ry: number; a: number }[] = [];
  while (out.length < 46) {
    const x = R() * 1600;
    const y = 540 + R() * 350;
    // keep rocks out of the dug areas
    if (x > 930 && x < 1230 && y < 720) continue;
    if (x > 1235 && x < 1320 && y < 610) continue;
    if (x > 1290 && y < 660) continue;
    const rx = 4 + R() * 12;
    out.push({ x: r1(x), y: r1(y), rx: r1(rx), ry: r1(rx * (0.55 + R() * 0.3)), a: Math.round(R() * 180) });
  }
  return out;
})();

const ROOTS = (() => {
  const R = rng(31);
  return Array.from({ length: 16 }, () => {
    const x = R() * 1600;
    const y = GROUND + 6;
    return `M${r1(x)} ${y}c${r1((R() - 0.5) * 20)} ${r1(10 + R() * 10)} ${r1((R() - 0.5) * 30)} ${r1(18 + R() * 14)} ${r1((R() - 0.5) * 24)} ${r1(30 + R() * 20)}`;
  });
})();

const SETTLE = Array.from({ length: 10 }, (_, i) => ({ x: 985 + ((i * 41) % 200), y: 572 + ((i * 17) % 30) }));
const BUBBLES = Array.from({ length: 8 }, (_, i) => ({ x: 990 + ((i * 53) % 190), y: 642 + ((i * 7) % 10), r: 1.6 + (i % 3) * 0.8 }));
const DRIPS = Array.from({ length: 14 }, (_, i) => ({ x: 1322 + ((i * 97) % 262), y: 612 + (i % 3) * 4 }));
const HOLES = Array.from({ length: 14 }, (_, i) => 1326 + i * 19);

// PVC pipe drawn as a cut-away: wall, water channel, moving water
function Pipe({ d, w = 16 }: { d: string; w?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#8d958f" strokeWidth={w + 3} />
      <path d={d} stroke="#eef0ec" strokeWidth={w} />
      <path d={d} stroke="#5f8189" strokeWidth={w * 0.5} />
      <path d={d} stroke="#d6ecf1" strokeWidth={w * 0.2} strokeDasharray="3 14" className="s-flow" />
    </g>
  );
}

export default function SepticScene({
  id,
  className = "",
  preserve = "xMidYMax slice",
  labels = false,
}: {
  id: string;
  className?: string;
  preserve?: string;
  labels?: boolean;
  sky?: boolean;
}) {
  const g = (n: string) => `${id}-${n}`;
  const url = (n: string) => `url(#${g(n)})`;

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio={preserve}
      className={className}
      role="img"
      aria-label="Cut-away illustration of a home septic system: house, septic tank, distribution box and drain field"
    >
      <defs>
        <linearGradient id={g("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9dde6" />
          <stop offset="0.6" stopColor="#e7eee9" />
          <stop offset="1" stopColor="#f6f1e7" />
        </linearGradient>
        <radialGradient id={g("sun")} cx="0.8" cy="0.18" r="0.45">
          <stop offset="0" stopColor="#fff3d6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("cloud")}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g("hill1")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b8c9b4" />
          <stop offset="1" stopColor="#a9bca4" />
        </linearGradient>
        <linearGradient id={g("hill2")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9cb397" />
          <stop offset="1" stopColor="#8aa585" />
        </linearGradient>
        <radialGradient id={g("leaf")} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#8fae78" />
          <stop offset="0.6" stopColor="#5f8a55" />
          <stop offset="1" stopColor="#456a40" />
        </radialGradient>
        <linearGradient id={g("lawn")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fa35a" />
          <stop offset="1" stopColor="#5d8443" />
        </linearGradient>

        {/* Soil horizons */}
        <linearGradient id={g("topsoil")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6e5238" />
          <stop offset="1" stopColor="#7d5f42" />
        </linearGradient>
        <linearGradient id={g("subsoil")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b48a5e" />
          <stop offset="1" stopColor="#c29a6c" />
        </linearGradient>
        <linearGradient id={g("deep")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d1b083" />
          <stop offset="1" stopColor="#dcc097" />
        </linearGradient>
        <pattern id={g("specks")} width="64" height="48" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="9" r="1.3" fill="#4a3624" opacity="0.35" />
          <circle cx="27" cy="4" r="0.9" fill="#fff4dc" opacity="0.35" />
          <circle cx="44" cy="17" r="1.6" fill="#4a3624" opacity="0.25" />
          <circle cx="15" cy="30" r="1" fill="#fff4dc" opacity="0.3" />
          <circle cx="56" cy="38" r="1.2" fill="#4a3624" opacity="0.3" />
          <circle cx="34" cy="41" r="0.8" fill="#4a3624" opacity="0.4" />
          <circle cx="60" cy="6" r="0.7" fill="#fff4dc" opacity="0.4" />
          <ellipse cx="22" cy="20" rx="2.2" ry="1.3" fill="#8a7259" opacity="0.35" />
        </pattern>
        <radialGradient id={g("rock")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#d9d2c6" />
          <stop offset="0.7" stopColor="#a1988a" />
          <stop offset="1" stopColor="#7d7467" />
        </radialGradient>
        <linearGradient id={g("backfill")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c7a47a" />
          <stop offset="1" stopColor="#bd9a70" />
        </linearGradient>
        <radialGradient id={g("damp")} cx="0.5" cy="0.2" r="0.7">
          <stop offset="0" stopColor="#6d5236" stopOpacity="0.45" />
          <stop offset="1" stopColor="#6d5236" stopOpacity="0" />
        </radialGradient>

        {/* Concrete + liquids */}
        <linearGradient id={g("concrete")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d4d6d1" />
          <stop offset="1" stopColor="#a9aca6" />
        </linearGradient>
        <pattern id={g("pores")} width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="6" r="0.9" fill="#7d807a" opacity="0.5" />
          <circle cx="19" cy="13" r="0.7" fill="#7d807a" opacity="0.45" />
          <circle cx="11" cy="24" r="1.1" fill="#7d807a" opacity="0.35" />
          <circle cx="26" cy="27" r="0.6" fill="#fff" opacity="0.5" />
        </pattern>
        <linearGradient id={g("effluent")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fb3a3" />
          <stop offset="1" stopColor="#7f9786" />
        </linearGradient>
        <linearGradient id={g("sludge")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b5640" />
          <stop offset="1" stopColor="#4a3b2b" />
        </linearGradient>
        <linearGradient id={g("scum")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b48c" />
          <stop offset="1" stopColor="#a99168" />
        </linearGradient>
        <pattern id={g("gravel")} width="28" height="20" patternUnits="userSpaceOnUse">
          <rect width="28" height="20" fill="#9c9387" />
          <ellipse cx="6" cy="5" rx="5" ry="3.6" fill="#cfc8bc" />
          <ellipse cx="19" cy="6" rx="6" ry="4" fill="#b8b0a3" />
          <ellipse cx="12" cy="15" rx="5.5" ry="3.8" fill="#d9d3c8" />
          <ellipse cx="25" cy="16" rx="4" ry="3.2" fill="#aea597" />
          <ellipse cx="1" cy="15" rx="3" ry="2.6" fill="#c3bbaf" />
        </pattern>

        {/* House */}
        <pattern id={g("siding")} width="8" height="9" patternUnits="userSpaceOnUse">
          <rect width="8" height="9" fill="#f4f0e6" />
          <rect y="7.6" width="8" height="1.4" fill="#d9d2c3" />
        </pattern>
        <pattern id={g("shingles")} width="22" height="12" patternUnits="userSpaceOnUse">
          <rect width="22" height="12" fill="#5d6460" />
          <path d="M0 11.5h22M11 0v6M0 6h22M5.5 6v6M16.5 6v6" stroke="#474d4a" strokeWidth="1.2" />
        </pattern>
        <pattern id={g("brick")} width="12" height="8" patternUnits="userSpaceOnUse">
          <rect width="12" height="8" fill="#a65f46" />
          <path d="M0 3.6h12M0 7.6h12M6 0v3.6M0 3.6v4M12 3.6v4" stroke="#d7c3b3" strokeWidth="0.8" />
        </pattern>
        <linearGradient id={g("glass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dbe8ee" />
          <stop offset="0.45" stopColor="#a9c1cc" />
          <stop offset="1" stopColor="#6f8f9c" />
        </linearGradient>
        <linearGradient id={g("roofShade")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
        <clipPath id={g("under")}>
          <rect x="0" y={GROUND} width="1600" height={900 - GROUND} />
        </clipPath>
      </defs>

      <g className="s-cam">
        {/* Sky, sun haze, clouds */}
        <rect width="1600" height="900" fill={url("sky")} />
        <rect width="1600" height="900" fill={url("sun")} />
        {[
          [220, 120, 1],
          [700, 80, 0.8],
          [1150, 150, 1.1],
          [1450, 95, 0.7],
        ].map(([x, y, s], i) => (
          <g key={i} className="s-cloud" opacity="0.85">
            <ellipse cx={x} cy={y} rx={90 * s} ry={22 * s} fill={url("cloud")} />
            <ellipse cx={x - 35 * s} cy={y - 10 * s} rx={45 * s} ry={24 * s} fill={url("cloud")} />
            <ellipse cx={x + 30 * s} cy={y - 14 * s} rx={55 * s} ry={28 * s} fill={url("cloud")} />
          </g>
        ))}

        {/* Distant hills */}
        <path d="M0 430 120 392 260 410 410 372 560 404 720 380 880 400 1040 366 1200 398 1360 376 1500 394 1600 382V470H0Z" fill={url("hill1")} />
        <path d="M0 452 160 424 330 442 500 418 680 440 860 426 1020 446 1190 422 1380 440 1600 424V470H0Z" fill={url("hill2")} />

        {/* Trees: far row first, then near row */}
        {[...TREES.filter((t) => t.far), ...TREES.filter((t) => !t.far)].map((t, i) => (
          <image key={i} href={t.src} x={t.x} y={t.y} width={t.w} height={t.h} opacity={t.far ? 0.8 : 1} preserveAspectRatio="xMidYMax meet" />
        ))}

        {/* House */}
        <g className="s-part-house">
          <rect x="840" y="296" width="24" height="52" fill={url("brick")} />
          <rect x="836" y="292" width="32" height="7" fill="#8d4d38" />
          <rect x="660" y="364" width="220" height="104" fill={url("siding")} />
          <rect x="660" y="364" width="220" height="104" fill="none" stroke="#c7bfae" strokeWidth="1.5" />
          <path d="M624 372 770 276l146 96Z" fill={url("shingles")} />
          <path d="M624 372 770 276l146 96Z" fill={url("roofShade")} />
          <path d="M620 374 770 274l150 100" fill="none" stroke="#f4f0e6" strokeWidth="5" strokeLinejoin="round" />
          <rect x="656" y="372" width="228" height="6" fill="#000" opacity="0.08" />
          {/* window */}
          <rect x="686" y="390" width="50" height="42" rx="2" fill="#fffdf8" stroke="#c7bfae" />
          <rect x="691" y="395" width="40" height="32" fill={url("glass")} />
          <path d="M711 395v32M691 411h40" stroke="#fffdf8" strokeWidth="3" />
          <path d="M693 425 715 397" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" />
          <rect x="682" y="432" width="58" height="5" fill="#e6dfd0" />
          <rect x="680" y="390" width="7" height="42" fill="#24493c" />
          <rect x="735" y="390" width="7" height="42" fill="#24493c" />
          {/* door */}
          <rect x="796" y="400" width="42" height="68" fill="#fffdf8" />
          <rect x="800" y="404" width="34" height="64" fill="#24493c" />
          <rect x="805" y="410" width="11" height="22" rx="1" fill="#1b3a2f" />
          <rect x="818" y="410" width="11" height="22" rx="1" fill="#1b3a2f" />
          <rect x="805" y="438" width="24" height="24" rx="1" fill="#1b3a2f" />
          <circle cx="829" cy="440" r="2" fill="#d8b46a" />
          <rect x="790" y="466" width="54" height="5" fill="#cfcac0" />
          <rect x="656" y="462" width="228" height="8" fill="#bdb9b0" />
          {/* shrubs */}
          {[[668, 458, 16], [690, 462, 12], [858, 458, 15], [876, 463, 11], [764, 460, 13]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={url("leaf")} />
          ))}
        </g>

        {/* Underground: soil horizons */}
        <g clipPath={url("under")}>
          <rect x="0" y={GROUND} width="1600" height={900 - GROUND} fill={url("deep")} />
          <path d={`${wavy(560, 10, 3)}V900H0Z`} fill={url("subsoil")} />
          <path d={`${wavy(760, 14, 5)}V900H0Z`} fill={url("deep")} />
          <path d={`M0 ${GROUND}H1600V${GROUND + 42}C1300 ${GROUND + 52} 1000 ${GROUND + 30} 700 ${GROUND + 44}S200 ${GROUND + 36} 0 ${GROUND + 46}Z`} fill={url("topsoil")} />
          {/* backfill around the tank and trench */}
          <path d={`M926 ${GROUND + 30}L942 712H1218L1234 ${GROUND + 30}Z`} fill={url("backfill")} opacity="0.9" />
          <rect x="0" y={GROUND} width="1600" height={900 - GROUND} fill={url("specks")} />
          <g fill="none" stroke="#4a3624" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round">
            {ROOTS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {ROCKS.map((k, i) => (
            <ellipse key={i} cx={k.x} cy={k.y} rx={k.rx} ry={k.ry} transform={`rotate(${k.a} ${k.x} ${k.y})`} fill={url("rock")} opacity="0.9" />
          ))}
          <rect x="1290" y="600" width="320" height="240" fill={url("damp")} />
        </g>

        {/* Lawn edge */}
        <rect x="0" y={GROUND - 2} width="1600" height="8" fill={url("lawn")} />
        <path d={grassPath()} fill="#6f9a4e" />

        {/* Inlet: house to tank */}
        <g className="s-part-inlet">
          <Pipe d="M850 476v22q0 12 12 15l96 24" />
        </g>

        {/* Tank */}
        <g className="s-part-tank">
          {/* risers + lids */}
          {[992, 1142].map((x) => (
            <g key={x}>
              <rect x={x} y="466" width="36" height="46" fill={url("concrete")} />
              <rect x={x} y="466" width="36" height="46" fill={url("pores")} />
              <rect x={x - 6} y="459" width="48" height="9" rx="3" fill="#2f5d3a" />
              <rect x={x - 6} y="459" width="48" height="3" rx="1.5" fill="#4f7d58" />
            </g>
          ))}
          {/* shell */}
          <rect x="948" y="506" width="264" height="16" rx="3" fill={url("concrete")} />
          <rect x="954" y="514" width="252" height="184" rx="16" fill={url("concrete")} />
          <rect x="954" y="514" width="252" height="184" rx="16" fill={url("pores")} />
          <rect x="968" y="526" width="224" height="158" rx="8" fill="#eef0ea" />
          {/* contents: air gap, scum, effluent, sludge */}
          <rect x="968" y="556" width="224" height="128" rx="8" fill={url("effluent")} />
          <rect x="968" y="556" width="224" height="11" fill={url("scum")} />
          <path d="M968 561c18-4 30 4 48 0s32 4 50 0 30 4 46 0 34 4 50 0 24 3 30 1" stroke="#e1d2b2" strokeWidth="2" fill="none" />
          <path d="M970 556h220" stroke="#f3f6f1" strokeWidth="1.6" strokeDasharray="10 6" className="s-ripple" />
          <path d="M968 640c22-8 44 6 66-2s36 7 60 1 40-8 54 0 30 6 44 1V684H968Z" fill={url("sludge")} />
          {SETTLE.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="2" fill="#6b5640" opacity="0" className="s-settle" />
          ))}
          {BUBBLES.map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke="#e8efe9" strokeWidth="1" opacity="0" className="s-bubble" />
          ))}
          {/* baffle wall with transfer opening */}
          <rect x="1098" y="526" width="9" height="88" fill={url("concrete")} />
          <rect x="1098" y="636" width="9" height="48" fill={url("concrete")} />
          {/* inlet + outlet tees */}
          <path d="M978 535v44M1182 548v40" stroke="#eef0ec" strokeWidth="8" strokeLinecap="round" />
          <path d="M978 535v44M1182 548v40" stroke="#8d958f" strokeWidth="1.5" fill="none" />
        </g>

        {/* Outlet + distribution box */}
        <g className="s-part-dbox">
          <Pipe d="M1206 556h46" w={14} />
          <rect x="1244" y="530" width="58" height="9" rx="2" fill="#9a9d97" />
          <rect x="1250" y="537" width="46" height="46" rx="3" fill={url("concrete")} />
          <rect x="1255" y="542" width="36" height="36" fill="#eef0ea" />
          <rect x="1255" y="562" width="36" height="16" fill={url("effluent")} />
          <Pipe d="M1296 570h12q8 0 8 8v26" w={12} />
        </g>

        {/* Drain field trench */}
        <g className="s-part-field">
          <rect x="1300" y="576" width="300" height="58" fill={url("gravel")} />
          <path d="M1300 576h300" stroke="#e4ddcd" strokeWidth="3" />
          <Pipe d="M1308 604H1600" w={14} />
          {HOLES.map((x) => (
            <circle key={x} cx={x} cy="611" r="1.8" fill="#3f5a60" />
          ))}
          {DRIPS.map((d, i) => (
            <path key={i} d={`M${d.x} ${d.y}q2 4 0 6q-2-2 0-6Z`} fill="#7fa9b8" className="s-drip" opacity="0" />
          ))}
        </g>

        {labels && (
          <g fontFamily="var(--font-barlow-condensed), sans-serif" fontWeight="700" letterSpacing="2" fontSize="15" fill="#14221c">
            <text x="700" y="595">01 · INLET</text>
            <text x="1000" y="755">02 · SEPTIC TANK</text>
            <text x="1240" y="515">03 · D-BOX</text>
            <text x="1380" y="680">04 · DRAIN FIELD</text>
          </g>
        )}
      </g>
    </svg>
  );
}
