import Stripe from "stripe";

// Triggering redeploy to apply Vercel environment variables

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2024-06-20",
});

function toCents(dollars) {
    return Math.round(Number(dollars) * 100);
}

export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    try {
        if (!process.env.STRIPE_SECRET_KEY) {
            return res.status(500).json({ error: "Missing STRIPE_SECRET_KEY" });
        }

        const { amount } = req.body;

        const amtNum = Number(amount);
        if (!Number.isFinite(amtNum)) {
            return res.status(400).json({ error: "Invalid amount" });
        }

        const MIN_USD = 25;
        const MAX_USD = 2000;

        if (amtNum < MIN_USD) {
            return res.status(400).json({ error: `Minimum is $${MIN_USD}` });
        }
        if (amtNum > MAX_USD) {
            return res.status(400).json({ error: `Maximum is $${MAX_USD}` });
        }

        const unit_amount = toCents(amtNum);

        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
        if (!siteUrl) {
            return res.status(500).json({ error: "Missing NEXT_PUBLIC_SITE_URL" });
        }

        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: ["card"],
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: "Coaching Session — Variable Investment Structure",
                            description:
                                "Private coaching session under a variable investment structure. Same coaching framework as standard sessions. Coaching is educational and developmental in nature and not therapy or medical treatment. Session length approximately 50 minutes.",
                        },
                        unit_amount,
                    },
                    quantity: 1,
                },
            ],
            metadata: {
                investment_usd: String(amtNum),
                offering: "variable_investment_coaching_session",
            },
            success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${siteUrl}/cancel`,
        });

        return res.status(200).json({ url: session.url });
    } catch (err) {
        return res.status(500).json({ error: err?.message || "Server error" });
    }
}
