import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import ReactGA from 'react-ga4';
import {
    getOrCreateAiAttributionSession,
    hasSentAiAttributionEvent,
    markAiAttributionEventSent,
    getOrCreateSocialAttributionSession,
    hasSentSocialAttributionEvent,
    markSocialAttributionEventSent
} from '../utils/aiAttribution';

const GoogleAnalytics = () => {
    const router = useRouter();
    const [initialized, setInitialized] = useState(false);

    // Prioritize NEXT_PUBLIC_ var for Next.js, fallback to VITE_ if ever needed, but NEXT_PUBLIC is standard.
    const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

    useEffect(() => {
        // Only run on client side and if ID exists
        if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;

        // Initialize GA4 once
        if (!initialized) {
            ReactGA.initialize(GA_MEASUREMENT_ID);
            setInitialized(true);

            // Initial Pageview
            // We use standard ReactGA.send for pageviews
            ReactGA.send({
                hitType: 'pageview',
                page: window.location.pathname + window.location.search,
                title: document.title
            });

            // Run attribution logic (client-side only)
            detectAndTagLLMTraffic();
            detectAndTagSocialTraffic();

            console.log('GA4 Initialized:', GA_MEASUREMENT_ID);
        }
    }, [GA_MEASUREMENT_ID, initialized]);

    // Handle Route Changes (SPA Navigation)
    useEffect(() => {
        if (!initialized || !GA_MEASUREMENT_ID) return;

        const handleRouteChange = (url) => {
            ReactGA.send({
                hitType: 'pageview',
                page: url,
                title: document.title
            });
        };

        router.events.on('routeChangeComplete', handleRouteChange);

        return () => {
            router.events.off('routeChangeComplete', handleRouteChange);
        };
    }, [initialized, GA_MEASUREMENT_ID, router.events]);

    /**
     * Detects AI-origin traffic, persists it for the session,
     * then tags GA4 via event + user properties (once per session).
     */
    const detectAndTagLLMTraffic = () => {
        if (typeof window === 'undefined') return;

        const attrib = getOrCreateAiAttributionSession();
        if (!attrib || !attrib.ai_source) return;

        // Always set user properties once attribution exists.
        // (This is idempotent; GA4 will keep latest value.)
        if (typeof ReactGA?.gtag === 'function') {
            ReactGA.gtag('set', 'user_properties', {
                traffic_type: 'ai',
                ai_source: attrib.ai_source
            });
        }

        // Fire the required event only once per tab session.
        if (!hasSentAiAttributionEvent() && typeof ReactGA?.gtag === 'function') {
            ReactGA.gtag('event', 'ai_visit', {
                ai_source: attrib.ai_source,
                ai_medium: attrib.ai_medium,
                ai_confidence: attrib.ai_confidence,
                landing_path: attrib.landing_path
            });

            // Keep backwards compatibility with existing event naming (optional, but safe).
            ReactGA.gtag('event', 'traffic_segment_llm', {
                llm_source: attrib.ai_source
            });

            markAiAttributionEventSent();

            console.log(`[GA4] AI Visit Tagged: ${attrib.ai_source} (${attrib.ai_confidence})`);
        }
    };

    /**
     * Detects social-media-origin traffic, persists it for the session,
     * then tags GA4 via event + user properties (once per session).
     */
    const detectAndTagSocialTraffic = () => {
        if (typeof window === 'undefined') return;

        const attrib = getOrCreateSocialAttributionSession();
        if (!attrib || !attrib.social_source) return;

        if (typeof ReactGA?.gtag === 'function') {
            ReactGA.gtag('set', 'user_properties', {
                traffic_type: 'social',
                social_source: attrib.social_source
            });
        }

        if (!hasSentSocialAttributionEvent() && typeof ReactGA?.gtag === 'function') {
            ReactGA.gtag('event', 'social_visit', {
                social_source: attrib.social_source,
                social_medium: attrib.social_medium,
                social_confidence: attrib.social_confidence,
                landing_path: attrib.landing_path
            });

            markSocialAttributionEventSent();

            console.log(`[GA4] Social Visit Tagged: ${attrib.social_source} (${attrib.social_confidence})`);
        }
    };

    return null;
};

export default GoogleAnalytics;
