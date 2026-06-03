// Stripe session lookup + server-side Meta CAPI Purchase event firing.
// Called by pages/success.js after Stripe redirect. The server fires CAPI Purchase
// here using Stripe session data, and returns the event_id + value/currency so
// the client can fire the matching browser-side Pixel Purchase with the SAME event_id.

import Stripe from 'stripe';
import crypto from 'crypto';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const ACCESS_TOKEN = process.env.META_CAPI_ACCESS_TOKEN;
const GRAPH_VERSION = 'v21.0';

function sha256(value) {
    if (value === undefined || value === null || value === '') return undefined;
    return crypto
        .createHash('sha256')
        .update(String(value).trim().toLowerCase())
        .digest('hex');
}

function getClientIp(req) {
    const xff = req.headers['x-forwarded-for'];
    if (xff) return String(xff).split(',')[0].trim();
    return req.socket?.remoteAddress || undefined;
}

function splitName(fullName) {
    if (!fullName) return { fn: undefined, ln: undefined };
    const parts = String(fullName).trim().split(/\s+/);
    if (parts.length === 1) return { fn: parts[0], ln: undefined };
    return { fn: parts[0], ln: parts.slice(1).join(' ') };
}

function parseCookies(req) {
    const header = req.headers.cookie;
    if (!header) return {};
    const out = {};
    for (const pair of header.split(';')) {
        const idx = pair.indexOf('=');
        if (idx === -1) continue;
        const k = pair.slice(0, idx).trim();
        const v = pair.slice(idx + 1).trim();
        if (k) out[k] = decodeURIComponent(v);
    }
    return out;
}

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
        return res.status(500).json({ error: 'Missing STRIPE_SECRET_KEY' });
    }

    const { session_id } = req.query;
    if (!session_id) {
        return res.status(400).json({ error: 'Missing session_id' });
    }

    try {
        const session = await stripe.checkout.sessions.retrieve(String(session_id));

        if (session.payment_status !== 'paid') {
            return res.status(200).json({
                paid: false,
                payment_status: session.payment_status,
            });
        }

        const value = (session.amount_total || 0) / 100;
        const currency = (session.currency || 'usd').toUpperCase();
        const cd = session.customer_details || {};
        const { fn, ln } = splitName(cd.name);
        const address = cd.address || {};

        // Shared event_id for server-side CAPI firing + client-side Pixel firing
        const event_id = crypto.randomUUID();
        const event_time = Math.floor(Date.now() / 1000);

        // Fire server-side CAPI Purchase
        if (PIXEL_ID && ACCESS_TOKEN) {
            const cookies = parseCookies(req);
            const fbc = cookies._fbc;
            const fbp = cookies._fbp;
            const clientIp = getClientIp(req);
            const clientUa = req.headers['user-agent'];
            const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://michoelgoldschmidt.com';

            const userData = {
                ...(cd.email ? { em: sha256(cd.email) } : {}),
                ...(fn ? { fn: sha256(fn) } : {}),
                ...(ln ? { ln: sha256(ln) } : {}),
                ...(address.city ? { ct: sha256(address.city) } : {}),
                ...(address.state ? { st: sha256(address.state) } : {}),
                ...(address.country ? { country: sha256(address.country) } : {}),
                ...(address.postal_code ? { zp: sha256(address.postal_code) } : {}),
                ...(clientIp ? { client_ip_address: clientIp } : {}),
                ...(clientUa ? { client_user_agent: clientUa } : {}),
                ...(fbc ? { fbc } : {}),
                ...(fbp ? { fbp } : {}),
            };

            const payload = {
                data: [
                    {
                        event_name: 'Purchase',
                        event_time,
                        event_id,
                        event_source_url: `${siteUrl}/success?session_id=${session_id}`,
                        action_source: 'website',
                        user_data: userData,
                        custom_data: { value, currency },
                    },
                ],
            };

            try {
                const fbRes = await fetch(
                    `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
                    {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                    }
                );
                if (!fbRes.ok) {
                    const errBody = await fbRes.json().catch(() => ({}));
                    console.error('Meta CAPI Purchase error:', errBody);
                }
            } catch (capiErr) {
                console.error('Meta CAPI Purchase exception:', capiErr?.message);
            }
        }

        // Return event_id so client can fire matching browser-side Pixel with shared ID
        return res.status(200).json({
            paid: true,
            value,
            currency,
            event_id,
            event_time,
        });
    } catch (err) {
        return res.status(500).json({ error: err?.message || 'Server error' });
    }
}
