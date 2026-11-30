'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';

// Option values must match the allow-list in app/api/lead/route.ts.
const SELECTS: { name: string; label: string; options: string[] }[] = [
    { name: 'role', label: 'Your role', options: ['Owner/founder', 'Pricing', 'Operations', 'Commercial/sales', 'Other'] },
    { name: 'mode', label: 'Freight mode', options: ['Road/inland', 'Ocean', 'Air', 'Multiple', 'Other'] },
    { name: 'volume', label: 'Quotes per month', options: ['Under 100', '100–500', '501–2,000', 'Over 2,000', 'Not sure'] },
];

export function DemoForm({ enabled }: { enabled: boolean }) {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [error, setError] = useState('');
    const busy = useRef(false);
    const key = useRef('');

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!enabled || busy.current) return;
        busy.current = true;
        setStatus('sending');
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form));
        key.current ||= crypto.randomUUID();
        try {
            const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key.current }, body: JSON.stringify({ ...data, intent: 'demo' }) });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(typeof body.error === 'string' ? body.error : '');
            }
            setStatus('success');
            key.current = '';
            form.reset();
        } catch (err) {
            setError(err instanceof Error ? err.message : '');
            setStatus('error');
        } finally {
            busy.current = false;
        }
    }

    if (status === 'success') {
        return (
            <div className="pg-done" role="status">
                <span className="pg-done-mark" aria-hidden="true">✓</span>
                <h2>Request received.</h2>
                <p>A founder will email you within one business day to find a time. If you have an example enquiry handy, keep it ready; it makes the walkthrough far more useful.</p>
                <button type="button" className="pg-ghost" onClick={() => setStatus('idle')}>Send another request</button>
            </div>
        );
    }

    return (
        <form className="pg-form" onSubmit={submit}>
            {!enabled && <div className="pg-notice">Online requests aren’t switched on yet. Please email <a href="mailto:info@matiqlabs.com?subject=QuoteMatiq%20demo">info@matiqlabs.com</a> and we’ll set up a walkthrough.</div>}
            <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label className="full">Company<input name="company" autoComplete="organization" required minLength={2} maxLength={150} /></label>
            {SELECTS.map(s => (
                <label key={s.name} className={s.name === 'volume' ? 'full' : undefined}>
                    <span>{s.label} <small>(optional)</small></span>
                    <select name={s.name} defaultValue="">
                        <option value="">Select</option>
                        {s.options.map(o => <option key={o}>{o}</option>)}
                    </select>
                </label>
            ))}
            <label className="full"><span>What should we focus on? <small>(optional)</small></span><textarea name="details" rows={4} maxLength={1500} placeholder="e.g. the lanes you quote most, where enquiries get stuck, the tools you use today." /></label>
            <div className="hp-field" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <p className="pg-form-note">We’ll only use your details to arrange the demo. See our <Link href="/privacy">privacy notice</Link>. Please don’t include confidential rate or customer data.</p>
            <div className="full">
                <button className="pg-btn" type="submit" disabled={!enabled || status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Request a demo'}</button>
            </div>
            <div className="pg-status" aria-live="polite" role="status">
                {status === 'error' && <p className="err">{error || 'We couldn’t send your request.'} You can also email <a href="mailto:info@matiqlabs.com">info@matiqlabs.com</a>.</p>}
            </div>
        </form>
    );
}
