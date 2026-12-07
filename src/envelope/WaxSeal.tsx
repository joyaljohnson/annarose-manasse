import { useId } from 'react';

// A drawn wax seal in the letter's forest green, pressed with the couple's monogram. Drawn rather
// than photographed so it stays sharp at any size and needs no image download.

/** The spilled-wax outline: a circle with a soft, uneven edge (fixed, so it never changes). */
const RIM = (() => {
  const n = 28;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const r =
      46 + 1.8 * Math.sin(a * 5 + 0.6) + 1.1 * Math.sin(a * 9 + 2.1) + 0.7 * Math.cos(a * 13);
    return [50 + r * Math.cos(a), 50 + r * Math.sin(a)] as const;
  });
  const mid = (i: number) => {
    const [x1, y1] = pts[i % n]!;
    const [x2, y2] = pts[(i + 1) % n]!;
    return [(x1 + x2) / 2, (y1 + y2) / 2] as const;
  };
  const f = (v: number) => v.toFixed(2);
  const [sx, sy] = mid(0);
  let d = `M${f(sx)} ${f(sy)}`;
  for (let i = 1; i <= n; i++) {
    const [cx, cy] = pts[i % n]!;
    const [mx, my] = mid(i);
    d += ` Q${f(cx)} ${f(cy)} ${f(mx)} ${f(my)}`;
  }
  return `${d}Z`;
})();

export function WaxSeal({
  className,
  monogram = 'A&M',
}: {
  className?: string;
  monogram?: string;
}) {
  const id = useId().replace(/:/g, '');
  const wax = `${id}-wax`;
  const disc = `${id}-disc`;
  const shine = `${id}-shine`;
  const [first, second] = monogram.split('&');
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <radialGradient id={wax} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#4f927d" />
          <stop offset="0.55" stopColor="#2f6b5c" />
          <stop offset="1" stopColor="#1c463b" />
        </radialGradient>
        <radialGradient id={disc} cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="#367766" />
          <stop offset="1" stopColor="#24564a" />
        </radialGradient>
        <radialGradient id={shine} cx="34%" cy="26%" r="40%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Wax body, its soft shadow side, and the pressed disc in the middle */}
      <path d={RIM} fill={`url(#${wax})`} />
      <path d={RIM} fill="none" stroke="#173a31" strokeOpacity="0.35" strokeWidth="0.8" />
      <circle cx="50" cy="50" r="33" fill={`url(#${disc})`} />
      <circle
        cx="50.6"
        cy="50.8"
        r="33"
        fill="none"
        stroke="#9fd0bd"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <circle
        cx="49.4"
        cy="49.2"
        r="33"
        fill="none"
        stroke="#143329"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <circle
        cx="50"
        cy="50"
        r="28.5"
        fill="none"
        stroke="#a9d6c4"
        strokeOpacity="0.5"
        strokeWidth="0.6"
        strokeDasharray="0.6 1.6"
      />
      {/* The monogram, embossed: a dark edge below and a light edge above */}
      <g
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontStyle="italic"
        textAnchor="middle"
        dominantBaseline="central"
      >
        {[
          { dx: 0.5, dy: 0.7, fill: '#132f27', opacity: 0.7 },
          { dx: -0.35, dy: -0.45, fill: '#bfe5d6', opacity: 0.55 },
          { dx: 0, dy: 0, fill: '#5d9e88', opacity: 1 },
        ].map((layer, i) => (
          <g
            key={i}
            transform={`translate(${layer.dx} ${layer.dy})`}
            fill={layer.fill}
            opacity={layer.opacity}
          >
            <text x="37" y="47" fontSize="24" fontWeight="600">
              {first?.trim()}
            </text>
            <text x="50" y="52" fontSize="13">
              &amp;
            </text>
            <text x="63" y="55" fontSize="24" fontWeight="600">
              {second?.trim()}
            </text>
          </g>
        ))}
      </g>
      <path d={RIM} fill={`url(#${shine})`} />
    </svg>
  );
}
