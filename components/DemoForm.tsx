'use client';
import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
export function DemoForm({ enabled }: {
    enabled: boolean;
}) {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const busy = useRef(false);
    const key = useRef('');
    async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); if (!enabled || busy.current)
        return; busy.current = true; setStatus('sending'); const form = e.currentTarget; const data = Object.fromEntries(new FormData(form)); key.current ||= crypto.randomUUID(); try {
        const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key.current }, body: JSON.stringify({ ...data, intent: 'demo' }) });
        if (!res.ok)
            throw new Error('Delivery failed');
        setStatus('success');
        form.reset();
    }
    catch {
        setStatus('error');
    }
    finally {
        busy.current = false;
    } }
    return <form className="demo-form" onSubmit={submit}>{!enabled && <div className="form-notice">Online demo requests are not yet enabled. Please <a href="mailto:info@matiqlabs.com?subject=QuoteMatiq%20demo">email info@matiqlabs.com</a> to arrange a walkthrough.</div>}<div className="form-grid"><label>Full name <span>(required)</span><input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label><label>Work email <span>(required)</span><input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label className="full-width">Company <span>(required)</span><input name="company" autoComplete="organization" required minLength={2} maxLength={150}/></label>{[['role', 'Role', ['Owner/founder', 'Pricing', 'Operations', 'Commercial/sales', 'Other']], ['mode', 'Freight mode', ['Road/inland', 'Ocean', 'Air', 'Multiple', 'Other']], ['volume', 'Monthly quotation volume', ['Under 100', '100–500', '501–2,000', 'Over 2,000', 'Not sure']]].map(([name, label, options]) => <label key={name as string}>{label}<select name={name as string} defaultValue=""><option value="">Select (optional)</option>{(options as string[]).map(o => <option key={o}>{o}</option>)}</select></label>)}<label className="full-width">Anything we should know? <span>(optional)</span><textarea name="details" rows={4} maxLength={1500} aria-describedby="details-help"/><small id="details-help">Please do not include confidential shipment, customer or rate information.</small></label></div><div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div><p className="privacy-note">We’ll use your details to respond to your demo request. See our <Link href="/privacy">Privacy Policy</Link>.</p><button className="button" type="submit" disabled={!enabled || status === 'sending' || status === 'success'}>{status === 'sending' ? 'Sending request…' : 'Request a demo'}</button><div aria-live="polite" role="status">{status === 'success' && <p>Thanks for your interest in QuoteMatiq. We’ve received your request and will contact you at the email address provided.</p>}{status === 'error' && <p className="error">We couldn’t send your request. Please try again or email <a href="mailto:info@matiqlabs.com">info@matiqlabs.com</a>.</p>}</div></form>;
}
