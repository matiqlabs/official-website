'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { FileText, Mail, MessageSquare, Sheet, Paperclip } from 'lucide-react';
import { useRef } from 'react';
import { useIsMobile } from './useIsMobile';

type Kind = 'mail' | 'doc' | 'sheet' | 'chat' | 'note';
type Frag = { text: string; kind: Kind; d: [number, number, number]; m: [number, number, number]; row?: number };

// d / m = [left%, top%, rotation] for desktop / mobile scatter
const FRAGS: Frag[] = [
  { text: 'Fwd: RE: RE: quote needed asap', kind: 'mail', d: [3, 62, -5], m: [4, 10, -4], row: 0 },
  { text: 'pickup from chicago area', kind: 'note', d: [27, 76, 4], m: [46, 18, 5], row: 1 },
  { text: 'deliver to dallas, tx', kind: 'chat', d: [44, 50, -3], m: [8, 24, 3], row: 2 },
  { text: '53ft dry van pls', kind: 'note', d: [60, 6, 6], m: [52, 32, -6], row: 3 },
  { text: 'general cargo, palletised', kind: 'mail', d: [78, 80, -4], m: [2, 36, -2], row: 4 },
  { text: 'pickup date ??', kind: 'chat', d: [86, 30, 8], m: [58, 8, 7], row: 5 },
  { text: 'rates_Q4_final_v3.xlsx', kind: 'sheet', d: [10, 86, 3], m: [30, 38, 4], row: 6 },
  { text: 'BOL_scan_0412.pdf', kind: 'doc', d: [50, 88, -7], m: [6, 15, -8], row: 7 },
  { text: 'any update on this?', kind: 'chat', d: [66, 42, -2], m: [60, 24, 3] },
  { text: 'fuel surcharge?', kind: 'note', d: [48, 24, 5], m: [24, 30, -5] },
  { text: 'call me when free', kind: 'chat', d: [84, 64, -6], m: [70, 38, 6] },
];

const ROWS: [string, string, boolean?][] = [
  ['Enquiry', 'Customer RFQ · FTL'],
  ['Origin', 'Chicago, IL'],
  ['Destination', 'Dallas, TX'],
  ['Equipment', '53′ dry van'],
  ['Commodity', 'General cargo'],
  ['Pickup date', 'Needs confirmation', true],
  ['Rate sources', 'Linked'],
  ['Documents', '1 attached'],
];

// Accelerated (ScrollTimeline) opacity doesn't clamp outside the input range,
// so always hand framer-motion a range that spans the full 0 → 1 progress.
function useClamped(p: MotionValue<number>, input: number[], output: number[]) {
  const i = [...input], o = [...output];
  if (i[0] > 0) { i.unshift(0); o.unshift(output[0]); }
  if (i[i.length - 1] < 1) { i.push(1); o.push(output[output.length - 1]); }
  return useTransform(p, i, o);
}

const ICON = { mail: Mail, doc: FileText, sheet: Sheet, chat: MessageSquare, note: Paperclip };

// card geometry in stage %
const CARD = { d: { left: 56, top: 10, rowTop: 22, rowH: 9 }, m: { left: 4, top: 46, rowTop: 54, rowH: 5.7 } };

function Fragment({ f, i, p, mobile }: { f: Frag; i: number; p: MotionValue<number>; mobile: boolean }) {
  const [sx, sy, rot] = mobile ? f.m : f.d;
  const g = mobile ? CARD.m : CARD.d;
  const hasRow = f.row !== undefined;
  const tx = hasRow ? g.left + 3 : sx + (sx > 50 ? 12 : -12);
  const ty = hasRow ? g.rowTop + f.row! * g.rowH : sy + 4;
  const start = 0.12 + i * 0.012;
  const end = 0.46 + i * 0.012;
  const left = useTransform(p, [0, start, end], [`${sx}%`, `${sx}%`, `${tx}%`]);
  const top = useTransform(p, [0, start, end], [`${sy}%`, `${sy}%`, `${ty}%`]);
  const rotate = useClamped(p, [start, end], [rot, 0]);
  const opacity = useClamped(p, hasRow ? [end - 0.03, end + 0.02] : [start, end - 0.12], [1, 0]);
  const scale = useClamped(p, [start, end], [1, hasRow ? 0.86 : 0.7]);
  const Icon = ICON[f.kind];
  return (
    <motion.div className={`sg-frag k-${f.kind}`} style={{ left, top, rotate, opacity, scale }}>
      <span className="sg-bob" style={{ animationDelay: `${-i * 0.6}s` }}>
        <Icon size={14} strokeWidth={1.8} />
        {f.text}
      </span>
    </motion.div>
  );
}

function Row({ r, i, p }: { r: (typeof ROWS)[number]; i: number; p: MotionValue<number> }) {
  const at = 0.46 + i * 0.012;
  const opacity = useClamped(p, [at - 0.01, at + 0.04], [0, 1]);
  const x = useClamped(p, [at - 0.01, at + 0.04], [-8, 0]);
  return (
    <motion.div className={`sg-row${r[2] ? ' is-flag' : ''}`} style={{ opacity, x }}>
      <span>{r[0]}</span>
      <b>{r[1]}</b>
    </motion.div>
  );
}

export function SignalSection() {
  const ref = useRef<HTMLElement>(null);
  const mobile = useIsMobile();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const aOpacity = useClamped(p, [0, 0.3, 0.4], [1, 1, 0]);
  const aY = useClamped(p, [0.3, 0.4], [0, -30]);
  const bOpacity = useClamped(p, [0.44, 0.56], [0, 1]);
  const bY = useClamped(p, [0.44, 0.56], [30, 0]);
  const cardOpacity = useClamped(p, [0.2, 0.36], [0, 1]);
  const cardScale = useClamped(p, [0.2, 0.36], [0.94, 1]);
  const scan = useTransform(p, [0.42, 0.66], ['0%', '100%']);
  const scanOpacity = useClamped(p, [0.42, 0.46, 0.62, 0.66], [0, 1, 1, 0]);
  const g = mobile ? CARD.m : CARD.d;

  return (
    <section ref={ref} className="sg" aria-labelledby="sg-title">
      <div className="sg-sticky">
        <div className="sg-head">
          <span className="mx-kicker"><i>01</i> The problem</span>
          <motion.div className="sg-phase" style={{ opacity: aOpacity, y: aY }}>
            <h2 id="sg-title">Freight runs on information. <em>Most of it is scattered.</em></h2>
            <p>Inboxes, attachments, spreadsheets. Pricing teams assemble context before they can price a single lane.</p>
          </motion.div>
          <motion.div className="sg-phase" style={{ opacity: bOpacity, y: bY }} aria-hidden="true">
            <h2>We turn it into <em>context.</em></h2>
            <p>Software that understands the work, not just digitises the steps.</p>
          </motion.div>
        </div>

        <div className="sg-stage" aria-hidden="true">
          <motion.div className="sg-card" style={{ left: `${g.left}%`, top: `${g.top}%`, opacity: cardOpacity, scale: cardScale, '--rh': g.rowH, '--hh': g.rowTop - g.top } as never}>
            <div className="sg-card-head">
              <span><i className="mx-live" /> Structured freight context</span>
              <span className="mx-chip">Synthetic data</span>
            </div>
            <div className="sg-rows">
              {ROWS.map((r, i) => <Row key={r[0]} r={r} i={i} p={p} />)}
            </div>
            <motion.i className="sg-scan" style={{ top: scan, opacity: scanOpacity }} />
          </motion.div>
          {FRAGS.map((f, i) => <Fragment key={f.text} f={f} i={i} p={p} mobile={mobile} />)}
        </div>
      </div>
    </section>
  );
}
