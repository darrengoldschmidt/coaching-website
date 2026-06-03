// Meta Conversions API server-side endpoint.
// Receives event payloads from the browser (via src/utils/metaTracking.js),
// hashes PII server-side per Meta requirements, and forwards to Graph API.
// Same event_id as the browser-side Pixel fbq() call → Meta dedups the pair.

import crypto from 'crypto';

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
    if (xff) {
        return String(xff).split(',')[0].trim();
    }
    return req.socket?.remoteAddress || undefined;
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    if (!PIXEL_ID || !ACCESS_TOKEN) {
        return res.status(500).json({ error: 'Missing Meta CAPI configuration' });
    }

    try {
        const {
            event_name,
            event_id,
            event_time,
            event_source_url,
            user_data: incomingUserData = {},
            custom_data,
        } = req.body || {};

        if (!event_name || !event_id) {
            return res.status(400).json({ error: 'Missing required fields: event_name, event_id' });
        }

        const clientIp = getClientIp(req);
        const clientUa = req.headers['user-agent'];

        // user_data — hash PII fields, leave infrastructure fields raw
        const userData = {
            ...(incomingUserData.em ? { em: sha256(incomingUserData.em) } : {}),
            ...(incomingUserData.ph ? { ph: sha256(incomingUserData.ph) } : {}),
            ...(incomingUserData.fn ? { fn: sha256(incomingUserData.fn) } : {}),
            ...(incomingUserData.ln ? { ln: sha256(incomingUserData.ln) } : {}),
            ...(incomingUserData.ct ? { ct: sha256(incomingUserData.ct) } : {}),
            ...(incomingUserData.st ? { st: sha256(incomingUserData.st) } : {}),
            ...(incomingUserData.country ? { country: sha256(incomingUserData.country) } : {}),
            ...(incomingUserData.zp ? { zp: sha256(incomingUserData.zp) } : {}),
            ...(clientIp ? { client_ip_address: clientIp } : {}),
            ...(clientUa ? { client_user_agent: clientUa } : {}),
            ...(incomingUserData.fbc ? { fbc: incomingUserData.fbc } : {}),
            ...(incomingUserData.fbp ? { fbp: incomingUserData.fbp } : {}),
        };

        const payload = {
            data: [
                {
                    event_name,
                    event_time: event_time || Math.floor(Date.now() / 1000),
                    event_id,
                    event_source_url: event_source_url || req.headers.referer,
                    action_source: 'website',
                    user_data: userData,
                    ...(custom_data ? { custom_data } : {}),
                },
            ],
        };

        const url = `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`;

        const fbRes = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        const fbBody = await fbRes.json();

        if (!fbRes.ok) {
            return res.status(502).json({ error: 'Meta CAPI error', meta: fbBody });
        }

        return res.status(200).json({
            ok: true,
            events_received: fbBody.events_received,
            fbtrace_id: fbBody.fbtrace_id,
        });
    } catch (err) {
        return res.status(500).json({ error: err?.message || 'Server error' });
    }
}
