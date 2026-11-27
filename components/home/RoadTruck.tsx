// Flat side-view truck used by the closing road. Needs the gradient defs below inside the same SVG.
export function TruckDefs() {
  return (
    <defs>
      <linearGradient id="hs-beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffe2b0" stopOpacity="0.5" />
        <stop offset="1" stopColor="#ffe2b0" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="hs-tagline" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#ff5a1f" stopOpacity="0.9" />
        <stop offset="1" stopColor="#ff5a1f" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

/* ---------- Truck with container ---------- */
export function Truck({ box = '#b4492a', label, tag }: { box?: string; label?: string; tag?: string }) {
  return (
    <g>
      {tag && (
        <g className="hs-tag">
          <path d="M110 -78 V-330" className="hs-tag-line" />
          <rect x={44} y={-112} width={186} height={28} rx={14} />
          <circle cx={62} cy={-98} r={4} className="hs-tag-dot" />
          <text x={74} y={-94}>{tag}</text>
        </g>
      )}
      {/* trailer */}
      <rect x={0} y={-62} width={170} height={46} rx={2} fill={box} />
      {Array.from({ length: 15 }, (_, i) => <rect key={i} x={8 + i * 10.6} y={-58} width={2} height={38} fill="#000" opacity={0.18} />)}
      {label && <text x={85} y={-34} className="hs-box-label">{label}</text>}
      <rect x={-4} y={-16} width={186} height={5} fill="#141922" />
      {/* cab */}
      <path d="M184 -16 V-52 Q184 -60 192 -60 H214 Q222 -60 226 -50 L238 -30 V-16 Z" fill="#dfe4ec" />
      <path d="M208 -54 H217 Q221 -54 223 -49 L230 -34 H208 Z" fill="#0d1219" />
      <rect x={236} y={-26} width={5} height={5} className="hs-headlight" />
      <path d="M241 -24 L330 -40 L330 -6 Z" className="hs-beam" />
      {[20, 46, 140, 200, 226].map(cx => (
        <g key={cx}><circle cx={cx} cy={-8} r={8} fill="#07090d" /><circle cx={cx} cy={-8} r={3} fill="#3a4352" /></g>
      ))}
    </g>
  );
}
