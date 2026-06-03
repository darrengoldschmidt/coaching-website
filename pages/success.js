import { useEffect } from "react";
import { useRouter } from "next/router";

export default function SuccessPage() {
    const router = useRouter();

    // Fire Meta Purchase event when we have a session_id from Stripe.
    // Server-side CAPI fires inside /api/stripe-session; client-side Pixel
    // fires here with the SAME event_id returned by the API → Meta dedups.
    useEffect(() => {
        if (!router.isReady) return;
        const sessionId = router.query.session_id;
        if (!sessionId) return;

        fetch(`/api/stripe-session?session_id=${encodeURIComponent(sessionId)}`)
            .then((r) => r.json())
            .then((data) => {
                if (data?.paid && typeof window !== "undefined" && typeof window.fbq === "function") {
                    window.fbq(
                        "track",
                        "Purchase",
                        { value: data.value, currency: data.currency },
                        { eventID: data.event_id }
                    );
                }
            })
            .catch(() => {
                /* silent — server-side CAPI already fired */
            });
    }, [router.isReady, router.query.session_id]);

    return (
        <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px" }}>
            <h1 style={{ fontSize: 28, marginBottom: 8 }}>Payment successful</h1>
            <p style={{ lineHeight: 1.6 }}>
                You’re all set. If you booked a session separately, you’ll receive any
                next steps by email. If not, please return to the site to schedule.
            </p>
        </main>
    );
}
