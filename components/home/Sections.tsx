'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import { Truck, TruckDefs } from './RoadTruck';

const ease = [0.2, 0.8, 0.2, 1] as const;

/* ---------- Freight vocabulary band ---------- */
const TERMS = ['RFQ', 'FCL', 'LCL', 'FTL', 'LTL', 'Drayage', 'Incoterms', 'Accessorials', 'Cut-off', '40HC', '20GP', 'Reefer', 'Bill of lading', 'Spot rate', 'Transit time', 'Lane', 'Demurrage', 'Chargeable weight'];
export function Vocabulary() {
  const row = (rev?: boolean) => (
    <div className={`vb-row${rev ? ' rev' : ''}`}>
      {[0, 1].map(k => (
        <div key={k} className="vb-track" aria-hidden={k === 1 || undefined}>
          {(rev ? [...TERMS].reverse() : TERMS).map(t => <span key={t}>{t}<i /></span>)}
        </div>
      ))}
    </div>
  );
  return (
    <section className="vb" aria-label="We speak freight">
      <p className="vb-label">Vertical by design. We speak freight.</p>
      {row()}
      {row(true)}
    </section>
  );
}

/* ---------- Principles as containers ---------- */
const PRINCIPLES = [
  { code: 'MTQU 260501 1', color: 'orange', title: 'Vertical by design', body: 'Freight pricing has its own language, data and decisions. We build around them from day one.' },
  { code: 'MTQU 260501 2', color: 'blue', title: 'Intelligence in the workflow', body: 'AI that makes freight information useful at the point a decision is made.' },
  { code: 'MTQU 260501 3', color: 'paper', title: 'Human expertise at the centre', body: 'Built to support freight professionals. People keep control of commercial calls.' },
];
export function Principles() {
  return (
    <section className="pr mx-wrap" aria-labelledby="pr-title">
      <div className="pr-head">
        <span className="mx-kicker"><i>03</i> Our approach</span>
        <h2 id="pr-title">Built around freight. <em>Not adapted to it.</em></h2>
      </div>
      <div className="pr-yard">
        {PRINCIPLES.map((p, i) => (
          <motion.article key={p.title} className="pr-item" initial="up" whileInView="down" viewport={{ once: true, amount: 0.5 }}>
            <motion.i className="pr-cable" variants={{ up: { scaleY: 1 }, down: { scaleY: [1, 1, 0] } }} transition={{ delay: i * 0.25, duration: 1.6, times: [0, 0.6, 1], ease }} />
            <motion.div className={`pr-box c-${p.color}`} variants={{ up: { y: -220, opacity: 0 }, down: { y: 0, opacity: 1 } }} transition={{ delay: i * 0.25, type: 'spring', stiffness: 70, damping: 13 }}>
              <span className="pr-code">{p.code}</span>
              <h3>{p.title}</h3>
              <span className="pr-spec">45G1 · MAX GR 32,500 KG</span>
            </motion.div>
            <motion.p variants={{ up: { opacity: 0, y: 10 }, down: { opacity: 1, y: 0 } }} transition={{ delay: 0.5 + i * 0.25, duration: 0.5 }}>{p.body}</motion.p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Thesis for investors ---------- */
export function Thesis() {
  const parts = [['Industry-specific', 'data'], ['Intelligent', 'reasoning'], ['Workflows that', 'take action']];
  return (
    <section className="th mx-wrap" aria-labelledby="th-title">
      <span className="mx-kicker"><i>04</i> Where this goes</span>
      <h2 id="th-title">The next generation of logistics software is <em>an intelligence layer.</em></h2>
      <div className="th-eq">
        {parts.map(([a, b], i) => (
          <motion.div key={b} className="th-term" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ delay: i * 0.18, duration: 0.6, ease }}>
            {i > 0 && <span className="th-op" aria-hidden="true">+</span>}
            <small>{a}</small><b>{b}</b>
          </motion.div>
        ))}
      </div>
      <p className="th-foot">We’re building it one well-understood problem at a time, starting with freight pricing.</p>
    </section>
  );
}

/* ---------- Company route ---------- */
const STOPS = [
  { tag: 'MAA · May 2026', title: 'Founded in Chennai', body: 'A product company focused on the future of freight and logistics software.' },
  { tag: 'Now', title: 'QuoteMatiq', body: 'Built alongside freight professionals and early customer feedback.' },
  { tag: 'Next', title: 'The intelligence layer', body: 'More of the freight workflow, on a reusable product foundation.' },
];
export function Company() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="co mx-wrap" id="company" aria-labelledby="co-title">
      <div className="co-head">
        <span className="mx-kicker"><i>05</i> The company</span>
        <h2 id="co-title">Building for the businesses that <em>move the world.</em></h2>
        <Link href="/about" className="mx-link">Meet the team <span aria-hidden="true">→</span></Link>
      </div>
      <div className="co-route" ref={ref}>
        <svg className="co-line" viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 0 V100" className="bg" />
          <motion.path d="M2 0 V100" style={{ pathLength: draw }} />
        </svg>
        {STOPS.map((s, i) => (
          <motion.div key={s.title} className={`co-stop${i === 2 ? ' is-next' : ''}`} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: 0.6, ease }}>
            <i className="co-pin" />
            <span className="co-tag">{s.tag}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Closing ---------- */
export function Closing() {
  return (
    <section className="cl" id="contact" aria-labelledby="cl-title">
      <div className="mx-wrap cl-inner">
        <span className="mx-kicker"><i>06</i> Let’s talk freight</span>
        <h2 id="cl-title">See QuoteMatiq in <em>your</em> pricing workflow.</h2>
        <p>If your team handles freight enquiries and prepares customer quotations, we’d like to show you what we’re building.</p>
        <div className="mx-actions">
          <Link href="/demo" className="mx-btn">Request a demo</Link>
          <a href="mailto:info@matiqlabs.com" className="mx-link">info@matiqlabs.com</a>
        </div>
      </div>
      <svg className="cl-road" viewBox="0 0 1600 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <TruckDefs />
        <rect y="76" width="1600" height="44" fill="#0c1017" />
        <path d="M0 77 H1600" stroke="#1f2734" strokeWidth="2" />
        <path d="M0 98 H1600" className="hs-roadline" />
        <g transform="translate(0 116)">
          <g className="hs-truck slow"><Truck box="#5271ff" label="MATIQ" /></g>
          <g className="hs-truck slow" style={{ animationDelay: '-9s' }}><Truck box="#b4492a" /></g>
        </g>
      </svg>
      <footer className="cl-foot mx-wrap">
        <span>© {new Date().getFullYear()} Matiq Labs · Chennai, India</span>
        <nav aria-label="Footer">
          <Link href="/quotematiq">QuoteMatiq</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </footer>
    </section>
  );
}
