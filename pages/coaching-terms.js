import Head from 'next/head';

export default function CoachingTerms() {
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
                "name": "Coaching Terms & Clarity",
                "item": "https://michoelgoldschmidt.com/coaching-terms"
            }
        ]
    };

    const pageSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://michoelgoldschmidt.com/coaching-terms",
        "url": "https://michoelgoldschmidt.com/coaching-terms",
        "name": "Coaching Terms & Clarity",
        "description": "Clear expectations for structured coaching sessions, including boundaries, confidentiality, and how the Human Systems Framework supports personal growth.",
        "inLanguage": "en-US",
        "isPartOf": {
            "@type": "WebSite",
            "url": "https://michoelgoldschmidt.com/"
        }
    };

    return (
        <>
            <Head>
                <title>Coaching Terms & Clarity | Michoel Goldschmidt</title>
                <meta name="description" content="Clear expectations for structured coaching sessions, including boundaries, confidentiality, and how the Human Systems Framework supports personal growth." />
                <meta name="author" content="Michoel Goldschmidt" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://michoelgoldschmidt.com/coaching-terms" />

                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://michoelgoldschmidt.com/coaching-terms" />
                <meta property="og:title" content="Coaching Terms & Clarity | Michoel Goldschmidt" />
                <meta property="og:description" content="Clear expectations for structured coaching sessions, including boundaries, confidentiality, and personal responsibility." />
                <meta property="og:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://michoelgoldschmidt.com/coaching-terms" />
                <meta property="twitter:title" content="Coaching Terms & Clarity | Michoel Goldschmidt" />
                <meta property="twitter:description" content="Clear expectations for structured coaching sessions." />
                <meta property="twitter:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
            </Head>

            <div className="bg-white min-h-screen py-20 px-4 sm:px-6 lg:px-8 font-sans">
                <article className="max-w-[700px] mx-auto">
                    <div className="mb-12 text-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight font-sans">
                            Coaching Terms & Clarity
                        </h1>
                    </div>

                    <div className="prose prose-lg prose-slate max-w-none font-serif text-gray-800 leading-8 prose-p:mb-6 prose-p:text-[1.125rem] prose-p:leading-[1.8] prose-h2:font-sans prose-h2:text-2xl prose-h2:font-bold prose-h2:text-gray-900 prose-h2:mt-12 prose-h2:mb-4">
                        
                        <h2>The Nature of Coaching</h2>

                        <p>Coaching sessions with Michoel Goldschmidt are designed to support personal growth, emotional clarity, and practical life improvement through structured conversation and systems-based guidance. The goal is to help clients think more clearly, respond more intentionally, and develop tools they can apply in everyday situations.</p>

                        <p>Coaching is collaborative and educational in nature. It focuses on insight, reflection, and practical strategy — not diagnosis or treatment.</p>

                        <hr />

                        <h2>Coaching Is Not Therapy or Medical Care</h2>

                        <p>Coaching is not psychotherapy, counseling, or medical treatment. Sessions do not involve clinical diagnosis, mental health treatment, or medical advice.</p>

                        <p>If you are experiencing severe emotional distress, crisis situations, or require licensed therapeutic or medical care, it is important to seek support from a qualified mental health professional or healthcare provider. Coaching may complement other forms of support but is not a substitute for them.</p>

                        <hr />

                        <h2>Personal Responsibility & Growth</h2>

                        <p>Each client remains fully responsible for their own decisions, actions, and well-being. Coaching offers structure, perspective, and tools — but lasting change comes from the client's own engagement and application.</p>

                        <p>Sessions are paced around the individual. Some clients move quickly; others prefer a more gradual process. The focus is on sustainable growth that fits the person rather than forced change.</p>

                        <hr />

                        <h2>Scheduling & Payment</h2>

                        <p>Sessions are typically scheduled personally by email to ensure the right fit and timing. Payment confirms a reserved session time.</p>

                        <p>Because coaching time is set aside specifically for each client, payments are generally non-refundable once a session has been confirmed, except in exceptional circumstances or scheduling errors.</p>

                        <hr />

                        <h2>Confidentiality & Respect</h2>

                        <p>Conversations during coaching are treated with care and discretion. While coaching is not bound by legal confidentiality standards like therapy, a respectful and private environment is central to the work.</p>

                        <hr />

                        <h2>Outcomes & Expectations</h2>

                        <p>Coaching supports clarity, resilience, and structured personal development. However, outcomes cannot be guaranteed. Each individual's experience depends on their goals, participation, and real-world context.</p>

                        <hr />

                        <h2>Questions</h2>

                        <p>If you have any questions about how coaching works or whether it's the right fit, you are always welcome to reach out before scheduling.</p>

                        <p className="text-gray-500 text-sm mt-8">© RELY ON GOD LLC</p>
                    </div>
                </article>
            </div>
        </>
    );
}
