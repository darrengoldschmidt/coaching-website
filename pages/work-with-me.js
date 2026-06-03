import Head from 'next/head';

export default function WorkWithMe() {
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://michoelgoldschmidt.com/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Work With Me",
                "item": "https://michoelgoldschmidt.com/work-with-me"
            }
        ]
    };

    const pageSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://michoelgoldschmidt.com/work-with-me",
        "url": "https://michoelgoldschmidt.com/work-with-me",
        "name": "Work With Me",
        "description": "Mental performance coaching sessions for high-performing men. Each session leaves you with a tool you can use that week.",
        "inLanguage": "en-US",
        "isPartOf": {
            "@type": "WebSite",
            "url": "https://michoelgoldschmidt.com/"
        }
    };

    const coachingOfferSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Mental Performance Coaching Session",
        "provider": {
            "@type": "Person",
            "name": "Michoel Goldschmidt",
            "jobTitle": "Mental Performance Coach for High-Performing Men"
        },
        "paymentAccepted": "Credit Card",
        "serviceType": "Mental Performance Coaching",
        "areaServed": "Worldwide",
        "offers": {
            "@type": "Offer",
            "price": "200",
            "priceCurrency": "USD",
            "description": "Mental performance coaching sessions are $200 per hour. After session confirmation by email, secure credit card checkout is available.",
            "url": "https://michoelgoldschmidt.com/work-with-me",
            "availability": "https://schema.org/InStock",
            "acceptedPaymentMethod": "https://schema.org/CreditCard",
            "potentialAction": {
                "@type": "PayAction",
                "target": "https://buy.stripe.com/bJe28r1wg5Jy8aWaqe24000"
            },
            "seller": {
                "@type": "Organization",
                "name": "Michoel Goldschmidt Coaching",
                "legalName": "RELY ON GOD LLC"
            }
        }
    };

    return (
        <>
            <Head>
                <title>Work With Me | Michoel Goldschmidt</title>
                <meta
                    name="description"
                    content="Mental performance coaching sessions with Michoel Goldschmidt. $200 per hour. One on one by Zoom. Each session leaves you with a tool you can use that week."
                />
                <meta name="author" content="Michoel Goldschmidt" />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <link rel="canonical" href="https://michoelgoldschmidt.com/work-with-me" />

                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://michoelgoldschmidt.com/work-with-me" />
                <meta property="og:title" content="Work With Me | Michoel Goldschmidt" />
                <meta
                    property="og:description"
                    content="Mental performance coaching sessions with Michoel Goldschmidt. $200 per hour. One on one by Zoom."
                />
                <meta property="og:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://michoelgoldschmidt.com/work-with-me" />
                <meta property="twitter:title" content="Work With Me | Michoel Goldschmidt" />
                <meta
                    property="twitter:description"
                    content="Mental performance coaching sessions with Michoel Goldschmidt. $200 per hour. One on one by Zoom."
                />
                <meta property="twitter:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(coachingOfferSchema) }} />
            </Head>

            <section className="py-24 bg-white min-h-screen">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-14">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Work With Me</h1>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            One on one mental performance coaching by Zoom. Each session identifies what's stuck, trains a response, and leaves you with a tool you can use that week. The pace fits the person.
                        </p>
                    </div>

                    <div className="border-t border-gray-200 pt-8 mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Investment</h2>
                        <p className="text-gray-700 mb-3">Coaching sessions are $200 per hour.</p>
                        <p className="text-gray-700 mb-3">After we confirm your session by email, you can use secure card checkout here.</p>
                        <a
                            href="https://buy.stripe.com/bJe28r1wg5Jy8aWaqe24000"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-primary rounded-full hover:bg-blue-900 transition-all mb-4"
                        >
                            Pay for Scheduled Session
                        </a>
                        <p className="text-gray-700 leading-relaxed mt-1">
                            The work builds an internal training system you can keep using on your own, long after the sessions end.
                        </p>
                    </div>

                    <div className="border-t border-gray-200 pt-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">How it works</h2>
                        <ol className="space-y-2 text-gray-700 list-decimal pl-5">
                            <li>You share what's stuck.</li>
                            <li>We diagnose the pattern and identify the real driver.</li>
                            <li>You leave with a tool you can run in real life that week.</li>
                        </ol>
                        <div className="mt-8">
                            <a
                                href="/#contact"
                                className="inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-primary rounded-full hover:bg-blue-900 transition-all"
                            >
                                Book Consultation
                            </a>
                            <p className="text-sm text-gray-500 mt-3">Secure credit card payment available after booking.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
