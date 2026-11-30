'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import './styles.css';

export function FoundersVision() {
  return (
    <section className="cx sec-company" aria-labelledby="sec-company-title">
      <div className="mx-wrap sec-company-grid">
        <div className="sec-company-left">
          <p className="sec-company-kicker">Company</p>
          <h2 id="sec-company-title" className="sec-company-title">
            We started at the pricing desk.
          </h2>
          <Link href="/about" className="sec-company-link">
            About Matiq Labs <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="sec-company-body">
          <p>
            One of the first things we learned from freight forwarders was how much judgment goes into a single quote. A pricing team has to work out what the customer needs, what each supplier is offering and which details could change the cost. Much of that work happens across email threads and attachments.
          </p>
          <p>
            We built QuoteMatiq to take on that work and bring the important decisions to the people who know the job. The same idea guides what we’re building next. Operations should be able to book from the terms already agreed. Finance should be able to trace a charge back to the decision that approved it. And what the shipment actually cost should inform the next quote.
          </p>
        </div>
      </div>
    </section>
  );
}
