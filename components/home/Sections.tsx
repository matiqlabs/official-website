'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Pause, Play, Plus } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { MatiqMark } from '@/components/Logo';
import { Eyebrow, Reveal } from './JourneyUI';

const ease = [0.2, 0.8, 0.2, 1] as const;

/* ---------- Freight vocabulary band ---------- */
const TERMS = ['RFQ', 'FCL', 'LCL', 'FTL', 'LTL', 'Drayage', 'Incoterms', 'Accessorials', 'Cut-off', '40′ HC', '20′ GP', 'Reefer', 'Bill of lading', 'Spot rate', 'Transit time', 'Lane', 'Demurrage', 'Chargeable weight'];
export function Vocabulary() {
  const row = (rev?: boolean) => (
    <div className={`hp-vb-row${rev ? ' rev' : ''}`}>
      {[0, 1].map(k => (
        <div key={k} className="hp-vb-track" aria-hidden={k === 1 || undefined}>
          {(rev ? [...TERMS].reverse() : TERMS).map(t => <span key={t}>{t}<i /></span>)}
        </div>
      ))}
    </div>
  );
  return (
    <section className="hp-vb" aria-label="We speak freight">
      <div className="mx-wrap hp-vb-label"><span>[ Vertical by design ]</span><span>We speak freight</span></div>
      {row()}
      {row(true)}
    </section>
  );
}

/* ---------- Principles ---------- */
const PRINCIPLES = [
  { code: 'MTQU 260501 1', title: 'Vertical by design', body: 'Freight pricing has its own language, data and decisions. We build around them from day one, not around a generic chat box.', points: ['Lanes, equipment, Incoterms', 'Rate sheets as they really look', 'Freight-native vocabulary'] },
  { code: 'MTQU 260501 2', title: 'Intelligence in the workflow', body: 'AI is only useful where the decision is made. Ours lives inside the enquiry, the rate and the quote, not in another tab.', points: ['Reads what already arrives', 'Connects context to source', 'Surfaces what is missing'] },
  { code: 'MTQU 260501 3', title: 'Human expertise at the centre', body: 'Built to support freight professionals. Your team sets the margin, reviews the draft and decides what goes out.', points: ['Every figure traceable', 'Your commercial judgment', 'Nothing sent without review'] },
];
export function Principles() {
  return (
    <section className="hp-pr hp-section" aria-labelledby="hp-pr-title">
      <div className="mx-wrap">
        <Reveal className="hp-head">
          <Eyebrow>Our approach</Eyebrow>
          <h2 id="hp-pr-title">Built around freight.<br /><span>Not adapted to it.</span></h2>
          <p>Three principles shape every product we build, starting with QuoteMatiq.</p>
        </Reveal>
        <div className="hp-pr-grid">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} className="hp-pr-card" delay={i * 0.1}>
              <div className="hp-pr-door" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="hp-pr-top"><span className="hp-mono">{p.code}</span><span className="hp-mono hp-pr-num">0{i + 1}</span></div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <ul>{p.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
              <span className="hp-mono hp-pr-spec">45G1 · MAX GR 32,500 KG</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Thesis: the intelligence layer ---------- */
const STAGES = [
  { name: 'Enquiry', state: 'now' }, { name: 'Pricing', state: 'now' }, { name: 'Quotation', state: 'now' },
  { name: 'Booking', state: 'next' }, { name: 'Execution', state: 'next' }, { name: 'Invoicing', state: 'next' },
];
const LAYERS = [
  { k: 'Action', t: 'Workflows that take action', d: 'Drafts, checks and hand-offs that move the work forward, with people approving every step.' },
  { k: 'Reasoning', t: 'Intelligent reasoning', d: 'Agents that understand a shipment, a rate and a commercial decision in freight terms.' },
  { k: 'Data', t: 'Industry-specific data', d: 'Enquiries, rate sheets and threads, structured around how freight actually works.' },
];
export function Thesis() {
  return (
    <section className="hp-th hp-section" aria-labelledby="hp-th-title">
      <div className="hp-grid-bg" aria-hidden="true" />
      <div className="mx-wrap">
        <Reveal className="hp-head hp-head-split">
          <div><Eyebrow>Where this goes</Eyebrow><h2 id="hp-th-title">Not another tool.<br /><span>An intelligence layer.</span></h2></div>
          <p>The next generation of logistics software won’t be a screen you fill in. It will be a layer that understands the work, beneath every step of the freight lifecycle.</p>
        </Reveal>
        <div className="hp-th-stack">
          {LAYERS.map((l, i) => (
            <motion.div key={l.k} className="hp-th-layer" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ delay: (2 - i) * 0.15, duration: 0.7, ease }}>
              <span className="hp-mono">L{3 - i} / {l.k}</span>
              <strong>{l.t}</strong>
              <p>{l.d}</p>
            </motion.div>
          ))}
        </div>
        <div className="hp-th-flow" role="list" aria-label="Freight lifecycle coverage">
          {STAGES.map((s, i) => (
            <motion.div role="listitem" key={s.name} className={`hp-th-stage is-${s.state}`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <i aria-hidden="true" />
              <span className="hp-mono">0{i + 1}</span>
              <strong>{s.name}</strong>
              <small>{s.state === 'now' ? 'QuoteMatiq' : 'On the roadmap'}</small>
            </motion.div>
          ))}
        </div>
        <p className="hp-th-foot"><MatiqMark size={18} /> Built one well-understood problem at a time, starting with freight pricing.</p>
      </div>
    </section>
  );
}

/* ---------- Company route ---------- */
const STOPS = [
  { tag: 'MAA · May 2026', title: 'Founded in Chennai', body: 'A product company focused on the future of freight and logistics software, close to one of India’s busiest ports.' },
  { tag: 'Now', title: 'Building QuoteMatiq', body: 'Shaped alongside freight professionals and early design partners, one workflow at a time.' },
  { tag: 'Next', title: 'The intelligence layer', body: 'More of the freight workflow, on a reusable foundation of data, reasoning and action.' },
];
export function Company() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const draw = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section className="hp-co hp-section" id="company" aria-labelledby="hp-co-title">
      <div className="mx-wrap">
        <Reveal className="hp-head hp-head-split">
          <div><Eyebrow>The company</Eyebrow><h2 id="hp-co-title">Building for the businesses<br /><span>that move the world.</span></h2></div>
          <div><p>Matiq Labs is an applied AI company building agentic software for freight forwarders, brokers and the teams behind global trade.</p><Link href="/about" className="hp-text-link">Meet the team</Link></div>
        </Reveal>
        <div className="hp-co-route" ref={ref}>
          <div className="hp-co-line" aria-hidden="true"><motion.i style={{ width: draw }} /></div>
          {STOPS.map((s, i) => (
            <Reveal key={s.title} className={`hp-co-stop${i === 2 ? ' is-next' : ''}`} delay={i * 0.12}>
              <i className="hp-co-pin" aria-hidden="true" />
              <span className="hp-mono">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
        <dl className="hp-co-facts">
          {[['HQ', 'Chennai, India'], ['Focus', 'Freight & logistics'], ['First product', 'QuoteMatiq'], ['Approach', 'Human-in-the-loop AI']].map(([k, v]) => <div key={k}><dt className="hp-mono">{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const FAQ = [
  ['Who is QuoteMatiq for?', 'Freight forwarders, NVOCCs and brokers whose teams receive enquiries and prepare customer quotations, across ocean, air and road.'],
  ['Does it replace my pricing team?', 'No. It prepares the context and the draft. Your team keeps control of rates, margins and what is sent to the customer.'],
  ['Do we need to change our systems?', 'QuoteMatiq is designed to work with the inputs you already have: emails, rate sheets and follow-ups. We’ll discuss integrations in a walkthrough.'],
  ['How is our data handled?', 'Your commercial data stays yours. We treat rate sheets and customer information as confidential and use it only to deliver the service.'],
  ['How do we get started?', 'Request a demo. We’ll walk through your current quoting workflow and show where QuoteMatiq fits.'],
];
export function Questions() {
  return (
    <section className="hp-faq hp-section" aria-labelledby="hp-faq-title">
      <div className="mx-wrap hp-faq-grid">
        <Reveal className="hp-head">
          <Eyebrow>Questions</Eyebrow>
          <h2 id="hp-faq-title">Good questions.<br /><span>Straight answers.</span></h2>
          <p>Anything else? <a className="hp-text-link" href="mailto:info@matiqlabs.com">info@matiqlabs.com</a></p>
        </Reveal>
        <div className="hp-faq-list">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary><span className="hp-mono">0{i + 1}</span>{q}<Plus size={18} aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing ---------- */
export function Closing({ paused, onToggleMotion }: { paused: boolean; onToggleMotion: () => void }) {
  return (
    <section className="hp-cl" id="contact" aria-labelledby="hp-cl-title">
      <div className="hp-grid-bg" aria-hidden="true" />
      <div className="mx-wrap hp-cl-inner">
        <Eyebrow>Let’s talk freight</Eyebrow>
        <h2 id="hp-cl-title">See QuoteMatiq in<br /><span>your pricing workflow.</span></h2>
        <p>If your team handles freight enquiries and prepares customer quotations, we’d like to show you what we’re building.</p>
        <div className="hp-cl-actions">
          <Link href="/demo" className="hr-btn">Request a demo<span aria-hidden="true">→</span></Link>
          <a href="mailto:info@matiqlabs.com" className="hr-ghost">info@matiqlabs.com</a>
        </div>
      </div>
      <div className="hp-cl-road" aria-hidden="true"><div className="hp-cl-lane" /><span className="hp-cl-box" /><span className="hp-cl-box b2" /><span className="hp-cl-box b3" /></div>
      <footer className="mx-wrap hp-foot">
        <div className="hp-foot-brand"><MatiqMark size={22} /><span>Matiq Labs</span><small className="hp-mono">The intelligence layer freight runs on.</small></div>
        <nav aria-label="Footer" className="hp-foot-nav">
          <div><span className="hp-mono">Product</span><Link href="/quotematiq">QuoteMatiq</Link><Link href="/demo">Request a demo</Link></div>
          <div><span className="hp-mono">Company</span><Link href="/about">About</Link><Link href="/blog">Blog</Link><Link href="/contact">Contact</Link></div>
          <div><span className="hp-mono">Legal</span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </nav>
        <div className="hp-foot-bar">
          <span className="hp-mono">© {new Date().getFullYear()} Matiq Labs · 13.08° N · 80.29° E · Chennai</span>
          <button type="button" className="hp-motion" onClick={onToggleMotion} aria-pressed={paused}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? 'Resume motion' : 'Pause motion'}</button>
          <Link href="/demo" className="hp-mono hp-foot-top">Book a walkthrough <ArrowUpRight size={13} aria-hidden="true" /></Link>
        </div>
      </footer>
    </section>
  );
}
