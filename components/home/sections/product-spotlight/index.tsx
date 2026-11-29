'use client';

import './styles.css';

export function ProductSpotlight() {
  return (
    <section className="cx sec-spotlight" aria-labelledby="sec-spotlight-title">
      <div className="mx-wrap">
        <span className="cx-eyebrow"><i /> Product spotlight</span>
        <h2 id="sec-spotlight-title" className="cx-big">Product spotlight</h2>
      </div>
    </section>
  );
}
