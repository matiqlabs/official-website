'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { CONTACT_TOPICS } from '@/lib/contact';

export function ContactForm({ enabled }: { enabled: boolean }) {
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
            const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key.current }, body: JSON.stringify({ ...data, intent: 'contact' }) });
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

    return (
        <form className="pg-form" onSubmit={submit}>
            {!enabled && <div className="pg-notice">The online form isn’t switched on yet. Please email <a href="mailto:info@matiqlabs.com">info@matiqlabs.com</a> and a founder will reply.</div>}
            <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label><span>Company <small>(optional)</small></span><input name="company" autoComplete="organization" maxLength={150} /></label>
            <label>Topic
                <select name="topic" required defaultValue="">
                    <option value="" disabled>Choose a topic</option>
                    {CONTACT_TOPICS.map(t => <option key={t}>{t}</option>)}
                </select>
            </label>
            <label className="full">Message<textarea name="message" required minLength={10} maxLength={2000} rows={6} placeholder="Tell us a little about your team and what you’re looking for." /></label>
            <div className="hp-field" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <p className="pg-form-note">We’ll only use your details to reply to this message. See our <Link href="/privacy">privacy notice</Link>. Please don’t include confidential rate or customer data.</p>
            <div className="full">
                <button className="pg-btn" type="submit" disabled={!enabled || status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
            </div>
            <div className="pg-status" aria-live="polite" role="status">
                {status === 'success' && <p>Thanks, your message is with the founders. We reply within one business day.</p>}
                {status === 'error' && <p className="err">{error || 'We couldn’t send your message.'} You can also email <a href="mailto:info@matiqlabs.com">info@matiqlabs.com</a>.</p>}
            </div>
        </form>
    );
}
