'use client';

import { AnimatePresence, animate, motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MatiqMark } from '@/components/Logo';
import { useJourneyMotion } from './HomeJourney';

const ease = [0.2, 0.8, 0.2, 1] as const;
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.85, ease, delay },
});

function Tag({ title, meta, status, style }: { title: string; meta: string; status?: string; style: React.CSSProperties }) {
  return (
    <div className="hr-tag cx-tag" data-on="1" style={style}>
      <span className="hr-tag-reticle" /><span className="hr-tag-stem" />
      <span className="hr-tag-card"><span className="hr-tag-mode">{meta}</span><b>{title}</b>{status && <span className="hr-tag-status"><i />{status}</span>}</span>
    </div>
  );
}

/* ---------- 01 Manifesto: words light up on scroll ---------- */
const MANIFESTO_LINES: { w: string; hot?: boolean }[][] = [
  'The|modern forwarder*|doesn’t run on harder work.', 'It runs on an|unfair advantage.*',
].map(line => line.split('|').flatMap(seg => { const hot = seg.endsWith('*'); return seg.replace('*', '').split(' ').map(w => ({ w, hot })); }));
const MANIFESTO_TOTAL = MANIFESTO_LINES.reduce((n, l) => n + l.length, 0);

function Word({ w, hot = false, i, n, p }: { w: string; hot?: boolean; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.12, 1]);
  return <motion.span style={{ opacity: o }} className={hot ? 'hot' : undefined}>{w} </motion.span>;
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] });
  let k = 0;
  return (
    <section className="cx cx-man" aria-label="Why Matiq Labs exists">
      <div className="mx-wrap">
        <span className="cx-eyebrow is-plain">Why we exist</span>
        <p className="cx-man-text" ref={ref}>
          {MANIFESTO_LINES.map((line, li) => <span key={li} className="cx-man-line">{line.map(({ w, hot }) => { const i = k++; return <Word key={i} w={w} hot={hot} i={i} n={MANIFESTO_TOTAL} p={scrollYProgress} />; })}</span>)}
        </p>
        <div className="cx-man-foot">
          <p>Pricing, operations and finance still run on scattered tools. We’re building <strong>the one intelligence layer</strong> beneath them all.</p>
          <ul aria-label="What the layer does">
            <li><span>01</span>Faster, sharper quotes</li>
            <li><span>02</span>Margin protected, quote to invoice</li>
            <li><span>03</span>The final call stays yours</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 Engine: pinned scroll scene ---------- */
const STAGES = [
  { k: 'Read', t: 'Reads every enquiry.', d: 'Emails, rate sheets and threads, understood in freight terms.' },
  { k: 'Reason', t: 'Prices like your best desk.', d: 'Lanes, surcharges and local charges matched to source.' },
  { k: 'Quote', t: 'Drafts it. You send it.', d: 'Your margin. Your review. Your final call.' },
];
function StageRead() {
  return (
    <div className="cx-doc">
      <div className="cx-doc-bar"><span>Inbox / rate request</span><span>09:41</span></div>
      <p className="cx-doc-from"><b>Alex · Customer</b> to Pricing desk</p>
      <p>Hi team, could you quote <mark>1 × 40′ HC</mark> from <mark>Chennai</mark> to <mark>Rotterdam</mark>?</p>
      <p>Cargo is <mark>machine parts, 18,000 kg</mark>. Ready <mark className="warn">next week</mark>.</p>
      <Tag meta="Origin → Dest" title="INMAA → NLRTM" status="Extracted" style={{ left: '62%', top: '44%' }} />
      <Tag meta="Open question" title="Cargo-ready date" style={{ left: '30%', top: '96%' }} />
    </div>
  );
}
const CHARGES: [string, number][] = [['Ocean freight · 40′ HC', 1480], ['Bunker adjustment', 180], ['Documentation', 65], ['Margin · 12%', 207]];
function StageReason() {
  return (
    <div className="cx-doc">
      <div className="cx-doc-bar"><span>Pricing / MAA → RTM</span><span>Source: ocean-rates.xlsx</span></div>
      <ul className="cx-lines">
        {CHARGES.map(([n, v], i) => <motion.li key={n} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.18, duration: 0.5, ease }}><span>{n}</span><b>${v.toLocaleString('en-US')}</b></motion.li>)}
      </ul>
      <motion.div className="cx-total" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}><span>Draft total</span><b>$1,932</b></motion.div>
      <Tag meta="Matched to" title="Contract rate · Q4" status="Traced" style={{ left: '70%', top: '30%' }} />
    </div>
  );
}
function StageQuote() {
  return (
    <div className="cx-doc">
      <div className="cx-doc-bar"><span>Draft / Re: Chennai → Rotterdam</span><span className="cx-draft">Draft</span></div>
      <p>Hi Alex,</p>
      <p>Our quotation for 1 × 40′ HC, Chennai to Rotterdam, is <b className="cx-hl">$1,932 USD</b>, port to port.</p>
      <p>Please confirm the exact cargo-ready date so we can lock the sailing.</p>
      <div className="cx-approve"><span>Awaiting your approval</span><button type="button" tabIndex={-1}>Approve &amp; send</button></div>
      <Tag meta="Human in the loop" title="Nothing sends without you" style={{ left: '58%', top: '88%' }} />
    </div>
  );
}
export function Engine() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', v => setStep(Math.min(2, Math.floor(v * 3))));
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const s = STAGES[step];
  return (
    <section className="cx-eng" ref={ref} id="quotematiq" aria-labelledby="cx-eng-title">
      <div className="cx-eng-pin">
        <div className="cx-glow" aria-hidden="true" />
        <div className="mx-wrap cx-eng-grid">
          <div className="cx-eng-copy">
            <span className="cx-eyebrow"><i /> <MatiqMark size={13} /> QuoteMatiq</span>
            <h2 id="cx-eng-title" className="cx-sr">How QuoteMatiq works</h2>
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5, ease }}>
                <span className="cx-eng-k">0{step + 1} — {s.k}</span>
                <p className="cx-eng-t">{s.t}</p>
                <p className="cx-eng-d">{s.d}</p>
              </motion.div>
            </AnimatePresence>
            <div className="cx-steps">{STAGES.map((x, i) => <span key={x.k} className={i === step ? 'on' : i < step ? 'done' : ''}>{x.k}</span>)}</div>
            <div className="cx-prog"><motion.i style={{ width: bar }} /></div>
          </div>
          <div className="cx-eng-stage">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, scale: 0.96, rotateX: 8 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }} exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }} transition={{ duration: 0.55, ease }}>
                {step === 0 ? <StageRead /> : step === 1 ? <StageReason /> : <StageQuote />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 Hours to minutes ---------- */
function Count({ to, run, fmt }: { to: number; run: boolean; fmt: (v: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!run) return;
    const c = animate(0, to, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: v => { if (ref.current) ref.current.textContent = fmt(Math.round(v)); } });
    return () => c.stop();
  }, [run, to, fmt]);
  return <span ref={ref}>{fmt(0)}</span>;
}
const hm = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
const mm = (m: number) => `${m}m`;
export function Speed() {
  const ref = useRef<HTMLDivElement>(null);
  const run = useInView(ref, { once: true, amount: 0.5 });
  return (
    <section className="cx cx-speed" aria-labelledby="cx-speed-title">
      <div className="mx-wrap" ref={ref}>
        <span className="cx-eyebrow"><i /> The difference</span>
        <h2 id="cx-speed-title" className="cx-sr">From hours to minutes</h2>
        <div className="cx-speed-row is-old"><small>Manual quote</small><b><Count to={193} run={run} fmt={hm} /></b><motion.i className="cx-strike" initial={{ scaleX: 0 }} animate={run ? { scaleX: 1 } : {}} transition={{ delay: 2.3, duration: 0.7, ease }} /></div>
        <div className="cx-speed-row is-new"><small>With QuoteMatiq</small><b><Count to={4} run={run} fmt={mm} /><em>.</em></b></div>
        <p className="cx-speed-foot">Same enquiry. Same rates. Your team spends its time on the decision, not the data entry.<span>Illustrative timings</span></p>
      </div>
    </section>
  );
}

/* ---------- 04 The layer: perspective lanes canvas ---------- */
function Lanes() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useJourneyMotion();
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    let raf = 0, w = 0, h = 0, t = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); window.addEventListener('resize', size);
    const N = 26;
    const pulses = Array.from({ length: 22 }, () => ({ lane: Math.floor(Math.random() * N), z: Math.random(), v: 0.0022 + Math.random() * 0.004 }));
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const hy = h * 0.38, vx = w / 2;
      const proj = (lane: number, z: number) => { const x0 = (lane / (N - 1) - 0.5) * w * 3.2; const k = z * z; return [vx + x0 * k, hy + (h - hy) * k] as const; };
      ctx.lineWidth = 1;
      for (let i = 0; i < N; i++) { const [x1, y1] = proj(i, 0.02), [x2, y2] = proj(i, 1); ctx.strokeStyle = 'rgba(243,239,231,0.07)'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
      for (let j = 0; j < 14; j++) { const z = ((j / 14 + t * 0.06) % 1); const y = hy + (h - hy) * z * z; ctx.strokeStyle = `rgba(243,239,231,${0.02 + z * 0.08})`; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      for (const p of pulses) {
        if (!reduceMotion) p.z += p.v; if (p.z > 1) { p.z = 0; p.lane = Math.floor(Math.random() * N); }
        const [x, y] = proj(p.lane, p.z), [tx, ty] = proj(p.lane, Math.max(0, p.z - 0.12));
        const g = ctx.createLinearGradient(tx, ty, x, y); g.addColorStop(0, 'rgba(255,90,31,0)'); g.addColorStop(1, `rgba(255,90,31,${0.3 + p.z * 0.7})`);
        ctx.strokeStyle = g; ctx.lineWidth = 1 + p.z * 2.4; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = `rgba(255,180,140,${p.z})`; ctx.beginPath(); ctx.arc(x, y, 1 + p.z * 2, 0, Math.PI * 2); ctx.fill();
      }
      const hg = ctx.createRadialGradient(vx, hy, 0, vx, hy, w * 0.4); hg.addColorStop(0, 'rgba(255,90,31,0.22)'); hg.addColorStop(1, 'rgba(255,90,31,0)'); ctx.fillStyle = hg; ctx.fillRect(0, 0, w, h);
      if (!reduceMotion) t += 1 / 60;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); };
  }, [reduceMotion]);
  return <canvas ref={ref} className="cx-lanes" aria-hidden="true" />;
}
const PRODUCTS = [['QuoteMatiq', 'Pricing & quotes', 'Building now'], ['Booking', 'Enquiry to booking', 'Next'], ['Documents', 'B/L, invoices, customs', 'Next'], ['Audit', 'Carrier invoice checks', 'Next']];
export function Layer() {
  return (
    <section className="cx-layer" aria-labelledby="cx-layer-title">
      <Lanes />
      <div className="cx-layer-grade" aria-hidden="true" />
      <div className="mx-wrap cx-layer-inner">
        <span className="cx-eyebrow"><i /> The platform</span>
        <h2 id="cx-layer-title" className="cx-big">One intelligence layer. <br /><span>Every freight decision.</span></h2>
        <p className="cx-lead">QuoteMatiq is the first agent. Each one after it runs on the same freight data and reasoning, so the platform compounds.</p>
        <div className="cx-products">
          {PRODUCTS.map(([n, d, s], i) => (
            <motion.div key={n} className={i === 0 ? 'is-live' : ''} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ delay: i * 0.1, duration: 0.6, ease }}>
              <span>{s}</span><b>{n}</b><small>{d}</small>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 05 Built for ---------- */
const WHO = ['freight forwarders.', 'NVOCCs.', 'freight brokers.', 'pricing desks.'];
export function BuiltFor() {
  const reduceMotion = useJourneyMotion();
  const [i, setI] = useState(0);
  useEffect(() => { if (reduceMotion) return; const id = setInterval(() => setI(v => (v + 1) % WHO.length), 2200); return () => clearInterval(id); }, [reduceMotion]);
  return (
    <section className="cx cx-who" aria-labelledby="cx-who-title">
      <div className="mx-wrap">
        <span className="cx-eyebrow"><i /> Who it’s for</span>
        <h2 id="cx-who-title" className="cx-big">Built for <br />
          <span className="cx-rot"><AnimatePresence mode="wait"><motion.span key={i} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.55, ease }}>{WHO[i]}</motion.span></AnimatePresence></span>
        </h2>
        <div className="cx-who-foot">
          <p>Any team that lives on enquiries and quotations, across ocean, air and road.</p>
          <ul><li>Human approval on every quote</li><li>Every figure traced to source</li><li>Your data stays yours</li></ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 Closing ---------- */
export function Closing({ paused, onToggleMotion }: { paused: boolean; onToggleMotion: () => void }) {
  return (
    <section className="cx-cl" id="contact" aria-labelledby="cx-cl-title">
      <div className="cx-glow is-low" aria-hidden="true" />
      <div className="mx-wrap cx-cl-inner">
        <motion.p className="cx-cl-kicker" {...reveal(0)}>Book a walkthrough</motion.p>
        <motion.h2 id="cx-cl-title" className="cx-huge" {...reveal(0.08)}>Bring us a <br />freight enquiry<em>.</em></motion.h2>
        <motion.p className="cx-cl-lead" {...reveal(0.16)}>
          Pick one that took a few emails to untangle. We’ll walk through how QuoteMatiq reads the request, surfaces what’s missing and compares supplier offers before your team makes the final call.
        </motion.p>
        <motion.div className="cx-cl-actions" {...reveal(0.24)}>
          <Link href="/demo" className="cx-demo-cta">
            <span>Request a demo</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
      <footer className="mx-wrap cx-foot">
        <div className="cx-foot-left">
          <span className="cx-foot-brand"><MatiqMark size={18} /> Matiq Labs</span>
          <span className="cx-foot-tagline">Agentic AI for freight forwarders.</span>
        </div>
        <nav aria-label="Footer">
          <Link href="/quotematiq">QuoteMatiq</Link>
          <Link href="/about">Company</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <span className="cx-foot-meta">© 2026 Matiq Labs
          <button type="button" onClick={onToggleMotion} aria-pressed={paused}>{paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}{paused ? 'Resume motion' : 'Pause motion'}</button>
        </span>
      </footer>
    </section>
  );
}
