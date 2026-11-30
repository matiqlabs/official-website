import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { CONTACT_TOPICS, contactFormEnabled } from '@/lib/contact';
/** Email via Resend when RESEND_API_KEY is set, otherwise POST to LEAD_WEBHOOK_URL. */
async function deliver(payload: Record<string, string>, fingerprint: string) {
    if (process.env.RESEND_API_KEY) {
        const subject = payload.intent === 'contact' ? `Website: ${payload.topic} from ${payload.name}` : `Website: demo request from ${payload.name} (${payload.company})`;
        const text = Object.entries(payload).filter(([k]) => k !== 'destination').map(([k, v]) => `${k}: ${v || '-'}`).join('\n');
        const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Idempotency-Key': fingerprint }, body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL || 'Matiq Labs Website <website@matiqlabs.com>', to: [process.env.CONTACT_TO_EMAIL || 'info@matiqlabs.com'], reply_to: payload.email, subject, text }), signal: AbortSignal.timeout(10000) });
        if (!response.ok)
            throw new Error('Delivery failed');
        return;
    }
    const url = new URL(process.env.LEAD_WEBHOOK_URL || '');
    if (url.protocol !== 'https:')
        throw new Error('Invalid delivery configuration');
    const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': fingerprint, ...(process.env.LEAD_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}` } : {}) }, body: JSON.stringify(payload), signal: AbortSignal.timeout(10000), redirect: 'error' });
    if (!response.ok)
        throw new Error('Delivery failed');
}
const attempts = new Map<string, {
    count: number;
    expires: number;
}>();
const accepted = new Map<string, number>();
const pending = new Set<string>();
const reply = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
export async function POST(request: Request) {
    const origin = request.headers.get('origin');
    const allowed = process.env.MARKETING_ORIGIN || new URL(request.url).origin;
    if (origin !== allowed)
        return reply('Request origin not allowed.', 403);
    if (!request.headers.get('content-type')?.startsWith('application/json'))
        return reply('Expected JSON.', 415);
    if (Number(request.headers.get('content-length') || 0) > 12000)
        return reply('Request too large.', 413);
    const reader = request.body?.getReader();
    if (!reader)
        return reply('Invalid request.', 400);
    let raw = '';
    let size = 0;
    const decoder = new TextDecoder();
    while (true) {
        const { done, value } = await reader.read();
        if (done)
            break;
        size += value.byteLength;
        if (size > 12000) {
            await reader.cancel();
            return reply('Request too large.', 413);
        }
        raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    let body;
    try {
        body = JSON.parse(raw);
    }
    catch {
        return reply('Invalid JSON.', 400);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body))
        return reply('Invalid request.', 400);
    if (body.website)
        return reply('Request rejected.', 400);
    const str = (key: string, max: number, min = 0) => typeof body[key] === 'string' && body[key].trim().length >= min && body[key].trim().length <= max;
    const emailOk = str('email', 254, 3) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim());
    let payload: Record<string, string>;
    if (body.intent === 'contact') {
        if (!str('name', 100, 2) || !emailOk)
            return reply('Check your name and email.', 400);
        if (!CONTACT_TOPICS.includes(body.topic) || !str('message', 2000, 10) || (body.company !== undefined && !str('company', 150)))
            return reply('Check the topic and message.', 400);
        if (!contactFormEnabled())
            return reply('Online messages are not enabled. Please email info@matiqlabs.com.', 503);
        payload = { name: body.name.trim(), email: body.email.trim(), company: body.company?.trim() || '', topic: body.topic, message: body.message.trim(), intent: 'contact', destination: 'info@matiqlabs.com' };
    }
    else {
        if (!str('name', 100, 2) || !str('company', 150, 2) || !emailOk || body.intent !== 'demo')
            return reply('Check your name, email and company.', 400);
        for (const key of ['details', 'role', 'mode', 'volume'])
            if (body[key] !== undefined && !str(key, key === 'details' ? 1500 : 60))
                return reply('Check optional fields.', 400);
        const choices: Record<string, string[]> = { role: ['', 'Owner/founder', 'Pricing', 'Operations', 'Commercial/sales', 'Other'], mode: ['', 'Road/inland', 'Ocean', 'Air', 'Multiple', 'Other'], volume: ['', 'Under 100', '100–500', '501–2,000', 'Over 2,000', 'Not sure'] };
        for (const key of Object.keys(choices))
            if (body[key] !== undefined && !choices[key].includes(body[key]))
                return reply('Invalid selection.', 400);
        if (!contactFormEnabled())
            return reply('Online requests are not enabled. Please email info@matiqlabs.com.', 503);
        payload = { name: body.name.trim(), company: body.company.trim(), email: body.email.trim(), role: body.role || '', mode: body.mode || '', volume: body.volume || '', details: body.details?.trim() || '', intent: 'demo', destination: 'info@matiqlabs.com' };
    }
    const now = Date.now();
    for (const [k, v] of attempts)
        if (v.expires < now)
            attempts.delete(k);
    for (const [k, v] of accepted)
        if (v < now)
            accepted.delete(k);
    const key = request.headers.get('idempotency-key');
    if (!key || !/^[a-zA-Z0-9-]{16,80}$/.test(key))
        return reply('Invalid request identifier.', 400);
    const fingerprint = createHash('sha256').update(key + JSON.stringify(payload)).digest('hex');
    if (accepted.has(fingerprint))
        return NextResponse.json({ ok: true });
    if (pending.has(fingerprint))
        return reply('Request is being processed.', 409);
    const bucket = createHash('sha256').update(payload.email.toLowerCase()).digest('hex');
    const limit = attempts.get(bucket) || { count: 0, expires: now + 600000 };
    if (limit.count >= 5)
        return reply('Too many attempts. Please try later.', 429);
    limit.count++;
    attempts.set(bucket, limit);
    pending.add(fingerprint);
    try {
        await deliver(payload, fingerprint);
        accepted.set(fingerprint, now + 86400000);
        return NextResponse.json({ ok: true });
    }
    catch {
        return reply('Unable to deliver request. Please email info@matiqlabs.com.', 502);
    }
    finally {
        pending.delete(fingerprint);
    }
}
