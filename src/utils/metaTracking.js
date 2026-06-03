// Meta Pixel + Conversions API dual-firing helper.
// Browser fires fbq('track', ...) AND POSTs to /api/meta-capi with the SAME event_id,
// which Meta uses to dedup the pair. See docs/DEVELOPER-HANDBOOK.md for context.

function getCookie(name) {
    if (typeof document === 'undefined') return undefined;
    const match = document.cookie.match(
        new RegExp('(?:^|; )' + name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + '=([^;]*)')
    );
    return match ? decodeURIComponent(match[1]) : undefined;
}

function generateEventId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// Fire a Meta event from the browser: both Pixel (browser) and CAPI (server) with shared event_id.
// Returns the event_id used.
export async function fireMetaEvent({ eventName, userData = {}, customData = {} }) {
    const event_id = generateEventId();
    const event_time = Math.floor(Date.now() / 1000);
    const event_source_url = typeof window !== 'undefined' ? window.location.href : undefined;

    // Browser Pixel
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        try {
            window.fbq('track', eventName, customData, { eventID: event_id });
        } catch (_) {
            // Pixel may not be loaded yet; CAPI server-side covers it
        }
    }

    // Server CAPI mirror — keepalive so it survives navigation (important for InitiateCheckout)
    try {
        await fetch('/api/meta-capi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            keepalive: true,
            body: JSON.stringify({
                event_name: eventName,
                event_id,
                event_time,
                event_source_url,
                user_data: {
                    ...userData,
                    fbc: userData.fbc !== undefined ? userData.fbc : getCookie('_fbc'),
                    fbp: userData.fbp !== undefined ? userData.fbp : getCookie('_fbp'),
                },
                custom_data: customData,
            }),
        });
    } catch (_) {
        // CAPI mirror failed; browser Pixel still fired (assuming it was loaded)
    }

    return event_id;
}
