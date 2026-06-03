import { useMemo, useState } from "react";
import { fireMetaEvent } from "../src/utils/metaTracking";

export default function PayPage() {
    const presets = useMemo(() => [75, 100, 150, 200], []);
    const [amount, setAmount] = useState(75);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const MIN = 25;

    async function startCheckout() {
        setError("");

        const amt = Number(amount);
        if (!Number.isFinite(amt)) return setError("Enter a valid number.");
        if (amt < MIN) return setError(`Minimum is $${MIN}.`);

        setLoading(true);

        // Fire Meta InitiateCheckout event BEFORE Stripe redirect.
        // keepalive: true inside fireMetaEvent ensures the CAPI POST survives the navigation.
        fireMetaEvent({
            eventName: "InitiateCheckout",
            customData: { value: amt, currency: "USD" },
        });

        try {
            const res = await fetch("/api/create-variable-checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: amt }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data?.error || "Checkout failed");

            window.location.href = data.url;
        } catch (e) {
            setError(e.message || "Something went wrong");
            setLoading(false);
        }
    }

    return (
        <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px" }}>
            <h1 style={{ fontSize: 28, marginBottom: 8 }}>
                Coaching Session — Variable Investment Structure
            </h1>

            <p style={{ marginTop: 0, lineHeight: 1.5 }}>
                Private coaching session under a variable investment structure. Same
                coaching framework as standard sessions.
            </p>

            <div style={{ marginTop: 24, display: "flex", gap: 10, flexWrap: "wrap" }}>
                {presets.map((p) => (
                    <button
                        key={p}
                        onClick={() => setAmount(p)}
                        style={{
                            padding: "10px 14px",
                            borderRadius: 10,
                            border: "1px solid #ccc",
                            background: Number(amount) === p ? "#eee" : "#fff",
                            cursor: "pointer",
                        }}
                        type="button"
                    >
                        ${p}
                    </button>
                ))}
            </div>

            <div style={{ marginTop: 18 }}>
                <label style={{ display: "block", marginBottom: 6 }}>
                    Choose an amount (USD). Minimum ${MIN}
                </label>
                <input
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    style={{
                        padding: "10px 12px",
                        borderRadius: 10,
                        border: "1px solid #ccc",
                        width: 220,
                    }}
                />
            </div>

            {error ? (
                <p style={{ color: "crimson", marginTop: 12 }}>{error}</p>
            ) : null}

            <button
                onClick={startCheckout}
                disabled={loading}
                style={{
                    marginTop: 18,
                    padding: "12px 16px",
                    borderRadius: 12,
                    border: "1px solid #111",
                    background: "#111",
                    color: "#fff",
                    cursor: loading ? "not-allowed" : "pointer",
                }}
                type="button"
            >
                {loading ? "Redirecting…" : "Continue to secure checkout"}
            </button>

            <p style={{ marginTop: 18, fontSize: 14, opacity: 0.8, lineHeight: 1.5 }}>
                Coaching is educational and developmental in nature and is not therapy or
                medical treatment. Session length approximately 50 minutes.
            </p>
        </main>
    );
}
