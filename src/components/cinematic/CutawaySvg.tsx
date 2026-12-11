/**
 * Dusk cut-away of a home septic system, drawn to continue the hero photo underground.
 * House -> sewer line -> two-compartment tank (with risers + green lids) -> pump chamber ->
 * distribution box -> gravel drain-field trench.
 *
 * The diagram sits in the right ~2/3 of the 1600x900 canvas so the story copy can sit on the
 * left on desktop. Phones zoom the viewBox onto each part instead.
 *
 * GSAP hooks (class names):
 *   .cw-p1 … .cw-p4   parts revealed per step (1 house/sewer, 2 tank, 3 pump, 4 drain field)
 *   .cw-draw          strokes drawn on with stroke-dashoffset (pathLength = 1)
 *   .cw-fill          tank layers that fill upward
 *   .cw-label         callout chips
 *   .cw-flow          moving water dashes (CSS animation)
 *   .cw-drip          drops leaving the drain-field pipe (CSS animation)
 *   .cw-float         pump float that bobs (CSS animation)
 *   .cw-alarm         control-panel light (CSS animation)
 */

const GROUND = 300;

// Deterministic PRNG so server and client markup match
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

const GRASS = (() => {
  const R = rng(5);
  let d = `M0 ${GROUND + 3}`;
  for (let x = 0; x <= 1600; x += 6) {
    const h = 4 + R() * 9;
    d += `L${r1(x + 2 + (R() - 0.5) * 4)} ${r1(GROUND - h)}L${x + 4} ${GROUND + 1}`;
  }
  return d + `L1600 ${GROUND + 8}L0 ${GROUND + 8}Z`;
})();

const PINES = (() => {
  const R = rng(9);
  const xs = [40, 120, 210, 300, 390, 470, 1290, 1380, 1460, 1540];
  return xs.map((x) => {
    const h = 90 + R() * 90;
    const w = h * (0.32 + R() * 0.1);
    const y = GROUND - 4;
    return `M${r1(x)} ${r1(y - h)}L${r1(x + w / 2)} ${y}L${r1(x - w / 2)} ${y}Z`;
  });
})();

const HILLS =
  "M0 238C140 196 260 214 380 190S640 150 780 182S1040 214 1180 176S1440 150 1600 186V300H0Z";
const HILLS_2 =
  "M0 262C180 236 300 250 460 232S760 214 920 240S1220 252 1380 228S1540 230 1600 240V300H0Z";

const PEBBLES = (() => {
  const R = rng(21);
  const out: { x: number; y: number; r: number; o: number }[] = [];
  while (out.length < 110) {
    const x = R() * 1600;
    const y = GROUND + 20 + R() * 580;
    // keep clear of the dug areas
    if (x > 910 && x < 1170 && y < 510) continue;
    if (x > 1180 && x < 1270 && y < 545) continue;
    if (x > 1310 && y < 455) continue;
    out.push({ x: r1(x), y: r1(y), r: r1(1.2 + R() * 3.6), o: r1(0.15 + R() * 0.35) });
  }
  return out;
})();

const GRAVEL = (() => {
  const R = rng(33);
  return Array.from({ length: 150 }, () => ({
    x: r1(1292 + R() * 284),
    y: r1(398 + R() * 58),
    r: r1(2 + R() * 3.4),
    c: ["#6f6a60", "#8a8478", "#5b574f", "#9c968a"][Math.floor(R() * 4)],
  }));
})();

const HOLES = Array.from({ length: 13 }, (_, i) => 1300 + i * 21);
const DRIPS = Array.from({ length: 12 }, (_, i) => ({ x: 1306 + ((i * 89) % 262), d: (i * 0.37) % 2.2 }));
const SLUDGE_BITS = Array.from({ length: 14 }, (_, i) => ({ x: 838 + ((i * 47) % 222), y: 494 + ((i * 13) % 18) }));

function Pipe({ d, w = 14, flow = true }: { d: string; w?: number; flow?: boolean }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} pathLength={1} className="cw-draw" stroke="#2b2e2a" strokeWidth={w + 4} />
      <path d={d} pathLength={1} className="cw-draw" stroke="#b9beb6" strokeWidth={w} />
      <path d={d} pathLength={1} className="cw-draw" stroke="#3f6b72" strokeWidth={w * 0.48} />
      {flow && <path d={d} stroke="#bfe6ef" strokeWidth={w * 0.2} strokeDasharray="4 16" className="cw-flow" />}
    </g>
  );
}

function Label({ x, y, n, text, anchor = "start" }: { x: number; y: number; n: string; text: string; anchor?: "start" | "end" }) {
  const w = 30 + text.length * 9.2;
  const bx = anchor === "end" ? x - w : x;
  return (
    <g className="cw-label">
      <rect x={bx} y={y - 17} width={w} height={34} rx={17} fill="#0d1713" fillOpacity={0.72} stroke="#f6f1e7" strokeOpacity={0.22} />
      <text x={bx + 15} y={y + 5} fill="#ffb25b" fontSize={13} fontWeight={700} letterSpacing="0.08em">
        {n}
      </text>
      <text x={bx + 37} y={y + 5} fill="#f6f1e7" fontSize={14} fontWeight={600} letterSpacing="0.04em">
        {text}
      </text>
    </g>
  );
}

export default function CutawaySvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="668 145 929 440"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      role="img"
      aria-label="Cut-away of a home septic system under the lawn: the sewer line from the house, the septic tank with risers and lids, the pump chamber, and the gravel drain field"
    >
      <defs>
        <linearGradient id="cw-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1612" />
          <stop offset="0.55" stopColor="#2a2a1c" />
          <stop offset="0.85" stopColor="#7a5124" />
          <stop offset="1" stopColor="#c47a36" />
        </linearGradient>
        <radialGradient id="cw-sun" cx="0.78" cy="0.33" r="0.42">
          <stop offset="0" stopColor="#ffd08a" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#ff9f4a" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ff9f4a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cw-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2919" />
          <stop offset="0.18" stopColor="#2e2116" />
          <stop offset="0.55" stopColor="#211811" />
          <stop offset="1" stopColor="#120e0b" />
        </linearGradient>
        <linearGradient id="cw-concrete" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a7a398" />
          <stop offset="1" stopColor="#6f6b62" />
        </linearGradient>
        <linearGradient id="cw-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b5a45" />
          <stop offset="1" stopColor="#2f3a2e" />
        </linearGradient>
        <linearGradient id="cw-sludge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a4029" />
          <stop offset="1" stopColor="#3a291a" />
        </linearGradient>
        <linearGradient id="cw-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4c7a5f" />
          <stop offset="1" stopColor="#2c5241" />
        </linearGradient>
        <linearGradient id="cw-trench" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c342b" />
          <stop offset="1" stopColor="#2a241e" />
        </linearGradient>
        <radialGradient id="cw-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffb25b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffb25b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky + horizon at dusk, continuing the hero's golden hour */}
      <rect x="0" y="0" width="1600" height={GROUND + 4} fill="url(#cw-sky)" />
      <rect x="0" y="0" width="1600" height={GROUND + 4} fill="url(#cw-sun)" />
      <path d={HILLS} fill="#1b2a20" opacity="0.75" />
      <path d={HILLS_2} fill="#14211a" />
      <g fill="#0f1a14">
        {PINES.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* Soil */}
      <rect x="0" y={GROUND} width="1600" height={900 - GROUND} fill="url(#cw-soil)" />
      <path d={`M0 ${GROUND + 70}C300 ${GROUND + 58} 600 ${GROUND + 84} 900 ${GROUND + 70}S1400 ${GROUND + 60} 1600 ${GROUND + 74}`} stroke="#4a3622" strokeOpacity="0.5" strokeWidth="2" fill="none" />
      <path d={`M0 ${GROUND + 250}C320 ${GROUND + 236} 700 ${GROUND + 262} 1000 ${GROUND + 246}S1450 ${GROUND + 240} 1600 ${GROUND + 252}`} stroke="#3a2a1a" strokeOpacity="0.5" strokeWidth="2" fill="none" />
      <g fill="#8c7a62">
        {PEBBLES.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} opacity={p.o} />
        ))}
      </g>
      <path d={GRASS} fill="#2f4a2a" />
      <rect x="0" y={GROUND + 2} width="1600" height="6" fill="#24361f" />

      {/* The system, scaled about the right edge of the ground line so it clears the copy on the left */}
      <g transform="matrix(0.86 0 0 0.86 221.2 42)">
      {/* 1. House + sewer line */}
      <g className="cw-p1">
        <g>
          <rect x="612" y="208" width="150" height="92" fill="#2a2620" />
          <path d="M596 212L687 150L778 212Z" fill="#1d1a16" />
          <rect x="632" y="232" width="34" height="30" fill="#ffc27a" opacity="0.85" />
          <rect x="690" y="232" width="34" height="30" fill="#ffc27a" opacity="0.6" />
          <rect x="672" y="268" width="22" height="32" fill="#13110e" />
          {/* foundation + drain stack going below grade */}
          <rect x="606" y="298" width="162" height="22" fill="#4b4740" />
        </g>
        <Pipe d={`M742 318L742 338Q742 352 756 356L830 382`} w={13} />
        <Label x={600} y={392} n="01" text="Sewer line" />
      </g>

      {/* 2. Tank, risers and lids */}
      <g className="cw-p2">
        {/* dug hole outline */}
        <path d="M806 300L812 540H1094L1100 300" fill="#2a1e14" opacity="0.6" />
        {/* risers to the surface */}
        <rect className="cw-riser" x="852" y="292" width="40" height="72" fill="#3b4a40" />
        <rect className="cw-riser" x="1004" y="292" width="40" height="72" fill="#3b4a40" />
        <ellipse cx="872" cy="294" rx="30" ry="7" fill="url(#cw-lid)" />
        <ellipse cx="1024" cy="294" rx="30" ry="7" fill="url(#cw-lid)" />
        {/* shell */}
        <rect x="820" y="360" width="262" height="168" rx="14" fill="url(#cw-concrete)" />
        <rect x="834" y="374" width="234" height="140" rx="6" fill="#151a16" />
        {/* contents, filling upward */}
        <g className="cw-fill">
          <rect x="834" y="408" width="234" height="106" fill="url(#cw-liquid)" />
          <rect x="834" y="404" width="234" height="10" fill="#6e5b3a" opacity="0.9" />
          <rect x="834" y="486" width="234" height="28" fill="url(#cw-sludge)" />
          <g fill="#7b5a39">
            {SLUDGE_BITS.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={2.4} opacity="0.8" />
            ))}
          </g>
        </g>
        {/* baffle wall */}
        <rect x="980" y="374" width="10" height="112" fill="#8d897f" />
        <Label x={835} y={566} n="02" text="Septic tank" />
      </g>

      {/* 3. Pump chamber + control panel */}
      <g className="cw-p3">
        <Pipe d="M1082 404L1126 412" w={12} />
        <rect x="1124" y="292" width="72" height="72" fill="#3b4a40" />
        <ellipse cx="1160" cy="294" rx="40" ry="8" fill="url(#cw-lid)" />
        <rect x="1120" y="360" width="80" height="210" rx="10" fill="url(#cw-concrete)" />
        <rect x="1130" y="370" width="60" height="190" rx="4" fill="#151a16" />
        <rect className="cw-fill" x="1130" y="470" width="60" height="90" fill="url(#cw-liquid)" />
        {/* pump */}
        <rect x="1142" y="512" width="36" height="42" rx="6" fill="#8c3f1c" />
        <rect x="1148" y="504" width="24" height="10" rx="3" fill="#5c2a13" />
        {/* float on its cord */}
        <path d="M1184 470L1184 448" stroke="#cfcac0" strokeWidth="1.5" />
        <ellipse className="cw-float" cx="1184" cy="470" rx="7" ry="10" fill="#e1d7c3" />
        {/* control panel + alarm light */}
        <rect x="1212" y="232" width="6" height="68" fill="#4a4a44" />
        <rect x="1202" y="214" width="28" height="26" rx="3" fill="#c9c4b8" />
        <circle className="cw-alarm" cx="1216" cy="208" r="6" fill="#ff6a2a" />
        <circle className="cw-alarm" cx="1216" cy="208" r="20" fill="url(#cw-glow)" />
        <Label x={1228} y={612} n="03" text="Pump chamber" anchor="end" />
      </g>

      {/* 4. Distribution box + drain field */}
      <g className="cw-p4">
        <Pipe d="M1160 508L1160 392Q1160 382 1172 382L1236 386" w={10} />
        <rect x="1234" y="370" width="44" height="38" rx="4" fill="url(#cw-concrete)" />
        <path className="cw-trench" d="M1284 392H1584L1580 462H1288Z" fill="url(#cw-trench)" />
        <g className="cw-gravel">
          {GRAVEL.map((g, i) => (
            <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.c} />
          ))}
        </g>
        <Pipe d="M1278 390L1290 418L1578 418" w={10} />
        <g fill="#1a1d1a">
          {HOLES.map((x) => (
            <circle key={x} cx={x} cy={423} r={1.8} />
          ))}
        </g>
        <g fill="#9fd3e0">
          {DRIPS.map((d, i) => (
            <ellipse key={i} className="cw-drip" cx={d.x} cy={430} rx={2} ry={3.2} style={{ animationDelay: `${d.d}s` }} />
          ))}
        </g>
        <Label x={1584} y={500} n="04" text="Drain field" anchor="end" />
      </g>
      </g>
    </svg>
  );
}
