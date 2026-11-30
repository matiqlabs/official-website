import type { Metadata } from 'next';
import { Eyebrow, MxPage } from '@/components/site/MxPage';
import { site } from '@/lib/marketing';

export const metadata: Metadata = {
    title: 'Privacy notice — Matiq Labs',
    description: 'How Matiq Labs handles information sent through the matiqlabs.com contact and demo forms.',
    alternates: { canonical: '/privacy' },
};

const UPDATED = '30 November 2026';

export default function Privacy() {
    return (
        <MxPage>
            <section className="pg-hero" aria-labelledby="privacy-title">
                <div className="mx-wrap pg-hero-in">
                    <Eyebrow>Privacy</Eyebrow>
                    <h1 id="privacy-title">Privacy notice.</h1>
                    <p className="pg-lead">This notice covers the matiqlabs.com website. It explains what we collect when you contact us and what we do with it. Last updated {UPDATED}.</p>
                </div>
            </section>
            <section className="pg-sec">
                <div className="mx-wrap pg-legal">
                    <h2>Who we are</h2>
                    <p>Matiq Labs is a software company based in Chennai, India. For any privacy question, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>

                    <h2>What we collect</h2>
                    <p>Only what you choose to send us through the contact or demo form, or by email: your name, email address, company, and the details in your message. We don’t use cookies, analytics or tracking on this website.</p>

                    <h2>Why we use it</h2>
                    <p>To reply to you and, if you asked for one, to arrange a product demo. We don’t sell your information, use it for advertising or add you to a mailing list without asking.</p>

                    <h2>Who processes it</h2>
                    <p>The website is hosted by Vercel. Form submissions are delivered to our inbox by our email provider. These services process data on our behalf and may store it outside India.</p>

                    <h2>How long we keep it</h2>
                    <p>For as long as we need it to continue the conversation, and no longer than 24 months after our last contact unless you become a customer.</p>

                    <h2>Your choices</h2>
                    <p>You can ask us to show, correct or delete the information we hold about you at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
                </div>
            </section>
        </MxPage>
    );
}
