'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { Check, CircleAlert, Mail, Paperclip, Sparkles, UserRound } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';

const STEPS = [
  { k: 'Read', title: 'An enquiry lands.', body: 'Email, attachment, any format your customer chose.' },
  { k: 'Understand', title: 'The shipment, understood.', body: 'Origin, destination, equipment, and what’s missing.' },
  { k: 'Assemble', title: 'Context, assembled.', body: 'Rate information brought together at the pricing desk.' },
  { k: 'Review', title: 'Your team decides.', body: 'Prepared for review. People keep commercial control.' },
];

const enter = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -12 }, transition: { duration: 0.35, ease: [0.2, 0.8, 0.2, 1] as const } };
const list = (i: number) => ({ initial: { opacity: 0, x: -10 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.15 + i * 0.12, duration: 0.35 } });

function Inbox() {
  return (
    <motion.div className="ag-pane" {...enter}>
      <div className="ag-mail">
        <div className="ag-mail-head">
          <span className="ag-avatar">AC</span>
          <div><b>ops@acme-imports.example</b><small>Fwd: RE: quote needed asap</small></div>
          <span className="ag-time">09:42</span>
        </div>
        <p>
          Hi team, need a rate for a load <mark style={{ animationDelay: '.4s' }}>from Chicago</mark> going <mark style={{ animationDelay: '.7s' }}>to Dallas, TX</mark>.
          {' '}<mark style={{ animationDelay: '1s' }}>53ft dry van</mark>, <mark style={{ animationDelay: '1.3s' }}>general cargo</mark>, palletised.
          {' '}Pickup sometime next week. Pls advise asap.
        </p>
        <span className="ag-attach"><Paperclip size={13} /> BOL_scan_0412.pdf</span>
      </div>
      <div className="ag-status"><Sparkles size={14} /> Reading enquiry<span className="ag-dots"><i /><i /><i /></span></div>
    </motion.div>
  );
}

const FIELDS: [string, string, boolean?][] = [
  ['Origin', 'Chicago, IL'], ['Destination', 'Dallas, TX'], ['Mode', 'FTL · Road'],
  ['Equipment', '53′ dry van'], ['Commodity', 'General cargo'], ['Pickup date', 'Needs confirmation', true],
];
function Extract() {
  return (
    <motion.div className="ag-pane" {...enter}>
      <div className="ag-fields">
        {FIELDS.map(([k, v, flag], i) => (
          <motion.div key={k} className={`ag-field${flag ? ' is-flag' : ''}`} {...list(i)}>
            <span>{k}</span>
            <b>{flag ? <CircleAlert size={14} /> : <Check size={14} />}{v}</b>
          </motion.div>
        ))}
      </div>
      <div className="ag-status"><Sparkles size={14} /> 5 details found · 1 needs confirmation</div>
    </motion.div>
  );
}

const LINES: [string, string][] = [['Linehaul', '1,840'], ['Fuel surcharge', '312'], ['Accessorials', '95']];
function Assemble() {
  return (
    <motion.div className="ag-pane" {...enter}>
      <div className="ag-sources">
        {['Lane history', 'Carrier rates', 'Customer terms'].map((s, i) => (
          <motion.span key={s} className="ag-source" {...list(i)}><i />{s}</motion.span>
        ))}
      </div>
      <svg className="ag-merge" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
        {[50, 150, 250].map((x, i) => (
          <motion.path key={x} d={`M${x} 0 C${x} 24 150 16 150 40`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }} />
        ))}
      </svg>
      <motion.div className="ag-quote" {...list(3)}>
        {LINES.map(([k, v], i) => (
          <motion.div key={k} className="ag-line" {...list(4 + i)}><span>{k}</span><b>${v}</b></motion.div>
        ))}
        <motion.div className="ag-line total" {...list(7)}><span>Draft total · USD</span><b>$2,247</b></motion.div>
      </motion.div>
      <div className="ag-status"><Sparkles size={14} /> Illustrative figures · synthetic data</div>
    </motion.div>
  );
}

function Review() {
  return (
    <motion.div className="ag-pane" {...enter}>
      <div className="ag-review">
        <span className="mx-chip ok"><Check size={12} /> Ready for pricing review</span>
        <h4>Chicago, IL → Dallas, TX</h4>
        <p>Next step: confirm pickup date with the customer before sending.</p>
        <div className="ag-actions">
          <motion.button type="button" tabIndex={-1} className="ag-btn primary" initial={{ scale: 1 }} animate={{ scale: [1, 1, 0.95, 1] }} transition={{ delay: 1.1, duration: 0.5, times: [0, 0.5, 0.7, 1] }}>
            <Mail size={14} /> Ask for pickup date
          </motion.button>
          <button type="button" tabIndex={-1} className="ag-btn">Edit quote</button>
        </div>
        <motion.span className="ag-cursor" initial={{ x: 220, y: 90, opacity: 0 }} animate={{ x: 70, y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8, ease: 'easeInOut' }} />
      </div>
      <div className="ag-status human"><UserRound size={14} /> Human judgement at the centre</div>
    </motion.div>
  );
}

const PANES = [Inbox, Extract, Assemble, Review];

export function AgentSection() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(p, 'change', v => setStep(Math.min(3, Math.max(0, Math.floor(v * 4 * 0.999)))));
  const truck = useTransform(p, [0.04, 0.96], ['0%', '100%']);
  const fill = useTransform(p, [0.04, 0.96], [0, 1]);
  const Pane = PANES[step];

  return (
    <section ref={ref} className="ag" id="quotematiq" aria-labelledby="ag-title">
      <div className="ag-sticky">
        <div className="ag-copy">
          <span className="mx-kicker"><i>02</i> Our first product</span>
          <h2 id="ag-title" className="ag-word">QuoteMatiq</h2>
          <p className="ag-sub">The AI-native freight pricing and quotation platform. From enquiry to quote, intelligently.</p>
          <ol className="ag-steps">
            {STEPS.map((s, i) => (
              <li key={s.k} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}>
                <span className="ag-n">0{i + 1}</span>
                <div>
                  <b>{s.k}</b>
                  <AnimatePresence initial={false}>
                    {i === step && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                        <strong>{s.title}</strong> {s.body}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/quotematiq" className="mx-link">Explore QuoteMatiq <span aria-hidden="true">→</span></Link>
        </div>

        <div className="ag-visual" aria-hidden="true">
          <div className="ag-window">
            <div className="ag-bar">
              <span className="ag-lights"><i /><i /><i /></span>
              <span>QuoteMatiq<span className="ag-bar-extra"> · Pricing workspace</span></span>
              <span className="ag-step-tag">{String(step + 1).padStart(2, '0')} / {STEPS[step].k}</span>
            </div>
            <div className="ag-body">
              <AnimatePresence mode="wait"><Pane key={step} /></AnimatePresence>
            </div>
          </div>
          <div className="ag-lane">
            <span className="ag-city">CHI</span>
            <div className="ag-track">
              <motion.i className="ag-track-fill" style={{ scaleX: fill }} />
              <motion.span className="ag-truck" style={{ left: truck }}>
                <svg viewBox="0 0 64 24" width="56" height="21"><rect x="0" y="2" width="40" height="15" rx="1.5" fill="#ff6a2b" /><path d="M42 17V7q0-2 2-2h8q2 0 3 2l5 6v4z" fill="#e8ecf3" /><circle cx="9" cy="19" r="3.4" fill="#0b0f16" stroke="#8b96aa" /><circle cx="48" cy="19" r="3.4" fill="#0b0f16" stroke="#8b96aa" /></svg>
              </motion.span>
            </div>
            <span className="ag-city">DAL</span>
          </div>
        </div>
      </div>
    </section>
  );
}
