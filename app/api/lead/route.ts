import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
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
    if (!str('name', 100, 2) || !str('company', 150, 2) || !str('email', 254, 3) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()) || body.intent !== 'demo')
        return reply('Check your name, email and company.', 400);
    for (const key of ['details', 'role', 'mode', 'volume'])
        if (body[key] !== undefined && !str(key, key === 'details' ? 1500 : 60))
            return reply('Check optional fields.', 400);
    const choices: Record<string, string[]> = { role: ['', 'Owner/founder', 'Pricing', 'Operations', 'Commercial/sales', 'Other'], mode: ['', 'Road/inland', 'Ocean', 'Air', 'Multiple', 'Other'], volume: ['', 'Under 100', '100–500', '501–2,000', 'Over 2,000', 'Not sure'] };
    for (const key of Object.keys(choices))
        if (body[key] !== undefined && !choices[key].includes(body[key]))
            return reply('Invalid selection.', 400);
    if (process.env.DEMO_FORM_ENABLED !== 'true' || process.env.MARKETING_PRIVACY_APPROVED !== 'true' || !process.env.LEAD_WEBHOOK_URL)
        return reply('Online requests are not enabled. Please email info@matiqlabs.com.', 503);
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
    const payload = { name: body.name.trim(), company: body.company.trim(), email: body.email.trim(), role: body.role || '', mode: body.mode || '', volume: body.volume || '', details: body.details?.trim() || '', intent: 'demo', destination: 'info@matiqlabs.com' };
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
        const url = new URL(process.env.LEAD_WEBHOOK_URL);
        if (url.protocol !== 'https:')
            throw new Error('Invalid delivery configuration');
        const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': fingerprint, ...(process.env.LEAD_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}` } : {}) }, body: JSON.stringify(payload), signal: AbortSignal.timeout(10000), redirect: 'error' });
        if (!response.ok)
            throw new Error('Delivery failed');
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
