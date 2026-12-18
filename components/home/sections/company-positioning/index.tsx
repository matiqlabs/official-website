'use client';

import { animate, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useJourneyMotion } from '../../HomeJourney';
import './styles.css';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const interp = (v: number, xs: number[], ys: number[]) => {
  if (v <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) if (v <= xs[i]) return lerp(ys[i - 1], ys[i], (v - xs[i - 1]) / (xs[i] - xs[i - 1]));
  return ys[ys.length - 1];
};


/* ---------- Geometry (rotating isometric stack) ---------- */
const VW = 1100, VH = 690;
const U = 62, C = 0.866, K = 0.4, ZS = 0.85, OX = 540, OY = 205;
const SL = { w: 8, d: 5, t: 0.35 };
const CX = SL.w / 2, CY = SL.d / 2;
const LANE_Y = 3.45;
const MW = 1.8, MY = 0.55, MD = 1.6, MH = 1.25;
const MODS = [
  { name: 'QuoteMatiq', live: true, x: 0.6, stem: 110, ev: 0.5, k: 'Quote accepted', v: '$1,680' },
  { name: 'OpsMatiq', live: false, x: 3.1, stem: 72, ev: 0.7, k: 'Change approved', v: '+$85' },
  { name: 'FinMatiq', live: false, x: 5.6, stem: 34, ev: 0.84, k: 'Invoice matched', v: '$1,765' },
];
const TZ = -2.0;
const TOOLS = ['Inbox', 'Rate sheets', 'WhatsApp', 'TMS', 'Accounts'];
const TW = 1.25, TD = 1, TH = 0.45, TY = 3.7;
const toolX = (i: number) => 0.25 + i * 1.6;

type P2 = readonly [number, number];
const pts = (...ps: P2[]) => ps.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');

function projector(theta: number) {
  const c = Math.cos(theta), s = Math.sin(theta);
  const rot = (x: number, y: number) => { const dx = x - CX, dy = y - CY; return [CX + dx * c - dy * s, CY + dx * s + dy * c] as const; };
  const P = (x: number, y: number, z = 0): P2 => { const [xr, yr] = rot(x, y); return [OX + (xr - yr) * C * U, OY + (xr + yr) * K * U - z * ZS * U]; };
  const depth = (x: number, y: number) => { const [xr, yr] = rot(x, y); return xr + yr; };
  // painted-text matrix for the z=0 plane
  const paint = (x: number, y: number) => { const [e, f] = P(x, y); return `matrix(${(C * (c - s)).toFixed(4)} ${(K * (c + s)).toFixed(4)} ${(C * (-s - c)).toFixed(4)} ${(K * (c - s)).toFixed(4)} ${e.toFixed(1)} ${f.toFixed(1)})`; };
  return { P, depth, paint };
}
type Proj = ReturnType<typeof projector>;

function Box({ P, x0, y0, w, d, z0, h, className, style, children }: { P: Proj['P']; x0: number; y0: number; w: number; d: number; z0: number; h: number; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const x1 = x0 + w, y1 = y0 + d, z1 = z0 + h;
  return (
    <g className={className} style={style}>
      <polygon className="ix-f-l" points={pts(P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1))} />
      <polygon className="ix-f-r" points={pts(P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1))} />
      <polygon className="ix-f-t" points={pts(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1))} />
      <polyline className="ix-edge" points={pts(P(x0, y1, z1), P(x1, y1, z1), P(x1, y0, z1))} />
      {children}
    </g>
  );
}

function Scene({ p, compact }: { p: number; compact: boolean }) {
  const f = smooth(0.16, 0.42, p);
  const theta = (lerp(-30, -4, smooth(0.1, 0.46, p)) - 14 * smooth(0.46, 1, p)) * (Math.PI / 180);
  const { P, depth, paint } = projector(theta);
  const { w, d, t } = SL;
  const slabO = smooth(0.18, 0.4, p);
  const ghostO = 1 - smooth(0.16, 0.3, p);
  const pillarO = smooth(0.3, 0.42, p);
  const modK = smooth(0.3, 0.44, p), modO = smooth(0.3, 0.38, p);

  // legend anchors: leftmost slab corner
  const corners: [number, number][] = [[0, 0], [w, 0], [w, d], [0, d]];
  const left = corners.reduce((a, b) => (P(...b)[0] < P(...a)[0] ? b : a));
  const lx = Math.min(P(...left)[0], P(left[0], left[1], TZ)[0]) - 34;

  // shipment container along the lane
  const cx = interp(p, [0.43, 0.5, 0.6, 0.7, 0.76, 0.84], [0.3, 1.5, 1.5, 4, 4, 6.5]);
  const cO = interp(p, [0.42, 0.46, 0.86, 0.9], [0, 1, 1, 0.35]);
  // learning wave
  const wx = lerp(w + 0.5, -1.5, clamp01((p - 0.85) / 0.1));
  const wO = interp(p, [0.85, 0.87, 0.93, 0.96], [0, 1, 1, 0]);
  const wa = Math.max(0, wx), wb = Math.min(w, wx + 1);

  const [l0x, l0y] = P(0.3, LANE_Y), [l1x, l1y] = P(w - 0.3, LANE_Y);
  // body centre is constant (x≈621) through the whole rotation, so fixed frames stay centred
  const viewBox = compact ? '140 26 940 622' : `0 0 ${VW} ${VH}`;
  const lift = (1 - modK) * -130;

  const fore = [
    ...MODS.map((m, i) => ({ z: depth(m.x + MW / 2, MY + MD / 2), node: (
      <Box key={`m${i}`} P={P} x0={m.x} y0={MY} w={MW} d={MD} z0={0} h={MH} style={{ transform: `translateY(${lift}px)`, opacity: modO }}
        className={`ix-mod${m.live ? ' is-live' : ''}${p >= m.ev - 0.03 && p < m.ev + 0.1 ? ' is-active' : ''}${p >= m.ev ? ' is-done' : ''}${i === 0 && p >= 0.94 ? ' is-learned' : ''}`} />
    ) })),
    { z: depth(cx, LANE_Y), node: cO > 0 ? <Box key="box" P={P} x0={cx - 0.45} y0={LANE_Y - 0.3} w={0.9} d={0.6} z0={0} h={0.5} className="ix-box" style={{ opacity: cO }} /> : null },
  ].sort((a, b) => a.z - b.z);

  return (
    <svg className="ix-svg" viewBox={viewBox} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Your existing freight tools, the FreightMatiq intelligence layer above them, and Matiq agents on top">
      <defs>
        <linearGradient id="ix-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2c1c13" /><stop offset="1" stopColor="#141312" /></linearGradient>
        <radialGradient id="ix-under" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="rgba(255,90,31,.32)" /><stop offset="1" stopColor="rgba(255,90,31,0)" /></radialGradient>
      </defs>
      <ellipse className="ix-under" cx={P(CX, CY)[0]} cy={P(CX, CY)[1] + 60} rx="520" ry="210" fill="url(#ix-under)" style={{ opacity: 0.25 + 0.75 * slabO }} />

      {/* tier 0: the tools they already use */}
      <polygon className="ix-plate" points={pts(P(0, 0, TZ), P(w, 0, TZ), P(w, d, TZ), P(0, d, TZ))} />
      {TOOLS.map((tl, i) => ({ tl, i, z: depth(toolX(i) + TW / 2, TY + TD / 2) })).sort((a, b) => a.z - b.z).map(({ tl, i }) => {
        const base = [P(toolX(i), TY, TZ), P(toolX(i) + TW, TY, TZ), P(toolX(i) + TW, TY + TD, TZ), P(toolX(i), TY + TD, TZ)];
        const tx = base.reduce((n, q) => n + q[0], 0) / 4, ty = Math.max(...base.map(q => q[1]));
        return <Box key={tl} P={P} x0={toolX(i)} y0={TY} w={TW} d={TD} z0={TZ} h={TH} className="ix-tool"><text className="ix-tool-name" x={tx} y={ty + 20} textAnchor="middle">{tl}</text></Box>;
      })}
      <g className="ix-broken" style={{ opacity: 1 - f }}>
        {TOOLS.slice(0, -1).map((_, i) => {
          const [ax, ay] = P(toolX(i) + TW, TY + TD / 2, TZ + TH / 2), [bx, by] = P(toolX(i + 1), TY + TD / 2, TZ + TH / 2);
          const mx = (ax + bx) / 2, my = (ay + by) / 2;
          return <g key={i}><line x1={ax} y1={ay} x2={bx} y2={by} /><path d={`M${mx - 5} ${my - 5}l10 10m0 -10l-10 10`} /></g>;
        })}
      </g>

      {/* data rising into the layer */}
      <g style={{ opacity: pillarO }}>
        {TOOLS.map((tl, i) => {
          const [x1p, y1p] = P(toolX(i) + TW / 2, TY + TD / 2, TZ + TH), [x2p, y2p] = P(toolX(i) + TW / 2, TY + TD / 2, -t);
          return <line key={tl} className="ix-pillar" x1={x1p} y1={y1p} x2={x2p} y2={y2p} style={{ animationDelay: `${i * -0.3}s` }} />;
        })}
      </g>

      {/* the missing layer */}
      <g className="ix-ghost" style={{ opacity: ghostO }}>
        <polygon points={pts(P(0, 0), P(w, 0), P(w, d), P(0, d))} />
        <text className="ix-ghost-t" transform={paint(CX, CY)} textAnchor="middle" dominantBaseline="middle">MISSING: INTELLIGENCE LAYER</text>
      </g>

      {/* the FreightMatiq layer */}
      <g style={{ opacity: slabO }}>
        <polygon className="ix-slab-l" points={pts(P(0, d), P(w, d), P(w, d, -t), P(0, d, -t))} />
        <polygon className="ix-slab-r" points={pts(P(w, 0), P(w, d), P(w, d, -t), P(w, 0, -t))} />
        <polygon points={pts(P(0, 0), P(w, 0), P(w, d), P(0, d))} fill="url(#ix-top)" stroke="url(#ix-top)" strokeWidth="10" />
      </g>
      <g>
        {Array.from({ length: w * d }, (_, n) => {
          const i = n % w, j = Math.floor(n / w), dl = ((i * 7 + j * 3) % 11) / 11;
          const k = smooth(0.15 + dl * 0.16, 0.27 + dl * 0.16, p);
          if (k <= 0) return null;
          return <polygon key={n} className="ix-tile" style={{ opacity: k, transform: `translateY(${(1 - k) * -70}px)` }} points={pts(P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1))} />;
        })}
      </g>
      <g style={{ opacity: slabO }}>
        <line className="ix-lane" x1={l0x} y1={l0y} x2={l1x} y2={l1y} />
        {[0, 1, 2, 3, 4].map(k => <circle key={k} className="ix-flow" r="2.6" cx={l0x} cy={l0y} style={{ animationDelay: `${k * -1.1}s`, '--fx': `${l1x - l0x}px`, '--fy': `${l1y - l0y}px` } as CSSProperties} />)}
        <text className="ix-paint" transform={paint(CX, d - 0.45)} textAnchor="middle" dominantBaseline="middle">FREIGHTMATIQ · INTELLIGENCE LAYER</text>
      </g>
      {wO > 0 && wb > wa && <polygon className="ix-wave" style={{ opacity: wO }} points={pts(P(wa, 0), P(wb, 0), P(wb, d), P(wa, d))} />}

      {/* agents + shipment, depth-sorted */}
      {fore.map(x => x.node)}

      {/* agent tags (hero style) */}
      <g style={{ opacity: modO, transform: `translateY(${lift}px)` }}>
        {MODS.map((m, i) => {
          const [mx, my] = P(m.x + MW / 2, MY + MD / 2, MH);
          const done = p >= m.ev, learned = i === 0 && p >= 0.94, active = p >= m.ev - 0.03 && p < m.ev + 0.1;
          return (
            <g key={m.name} className={`ix-tag${m.live ? ' is-live' : ''}${done ? ' is-done' : ''}${active ? ' is-active' : ''}${learned ? ' is-learned' : ''}`}>
              <line className="ix-stem" x1={mx} y1={my} x2={mx} y2={my - m.stem} />
              <path className="ix-reticle" d={`M${mx - 7} ${my - 2}v-5h5M${mx + 2} ${my - 7}h5v5M${mx + 7} ${my + 2}v5h-5M${mx - 2} ${my + 7}h-5v-5`} />
              <g transform={`translate(${mx} ${my - m.stem - 68})`}>
                <rect className="ix-card" width="236" height="68" rx="8" />
                <rect className="ix-card-edge" width="3" height="68" rx="1.5" />
                <text className="ix-status" x="14" y="20">{m.live ? '● Live' : 'Planned'}</text>
                <text className="ix-name" x="14" y="41">{m.name}</text>
                <text className={`ix-ev${done ? ' on' : ''}`} x="14" y="58">{learned ? 'Learned · +$85 priced in' : `${m.k} · ${m.v}`}</text>
              </g>
            </g>
          );
        })}
      </g>

      {/* tier legend */}
      <g className="ix-legend">
        {[
          { y: P(...left)[1] - MH * ZS * U - 14, k: 'Matiq agents', on: p >= 0.36 },
          { y: P(...left)[1], k: f > 0.5 ? 'FreightMatiq layer' : 'Missing layer', on: true, cls: f > 0.5 ? 'hot' : 'miss' },
          { y: P(left[0], left[1], TZ)[1], k: 'Your tools today', on: true },
        ].map(r => (
          <g key={r.k} className={`${r.on ? 'on' : ''} ${r.cls ?? ''}`} transform={`translate(${lx} ${r.y})`}>
            <line x1="0" y1="0" x2="20" y2="0" />
            <text x="-10" y="4" textAnchor="end">{r.k}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function CompanyPositioning() {
  const paused = useJourneyMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sceneRef, { amount: 0.35 });
  const [p, setP] = useState(0);
  const [compact, setCompact] = useState(false);
  // Mobile keeps the same 2s run; only the story mapping is compressed.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)');
    const on = () => setCompact(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // The scene plays by itself every time the section scrolls into view, instead of
  // pinning the page for several screens and scrubbing with the scrollbar.
  // When motion is paused the effect simply doesn't run; the rendered scene maps
  // `paused` straight to the finished state.
  useEffect(() => {
    if (paused || !inView) return;
    const controls = animate(0, 1, {
      duration: 2,
      ease: 'linear',
      onUpdate: v => setP(Math.round(v * 600) / 600),
    });
    return () => controls.stop();
  }, [inView, paused, compact]);
  const pp = paused ? 1 : compact ? Math.min(1, 0.12 + p * 0.86) : p;

  return (
    <section className="sec-positioning" id="suite" aria-labelledby="sec-suite-title">
      <div className="vx-scroll">
        <div className="vx-pin">
          <div className="vx-glow" aria-hidden="true" />
          <div className="mx-wrap vx-head">
            <div className="vx-head-l">
              <span className="cx-eyebrow is-plain">The FreightMatiq suite</span>
              <h2 id="sec-suite-title" className="vx-title">One suite for the <span>business of freight.</span></h2>
              <p className="cx-sr">Your tools hold the data but nothing connects it. FreightMatiq is the intelligence layer you are missing: it sits on the tools you already use, runs each shipment from quote to cash, and learns from every job.</p>
            </div>
          </div>
          <div className="vx-scene" ref={sceneRef}>
            <Scene p={pp} compact={compact} />
          </div>
        </div>
      </div>
    </section>
  );
}
