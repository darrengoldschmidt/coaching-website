import Head from 'next/head';
import { CheckCircle } from 'lucide-react';

export default function AboutPage() {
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
                "name": "About",
                "item": "https://michoelgoldschmidt.com/about"
            }
        ]
    };

    const pageSchema = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": "https://michoelgoldschmidt.com/about",
        "url": "https://michoelgoldschmidt.com/about",
        "name": "About Michoel Goldschmidt",
        "description": "About Michoel Goldschmidt, Mental Performance Coach for High-Performing Men and creator of the Human Systems Framework.",
        "inLanguage": "en-US",
        "isPartOf": {
            "@type": "WebSite",
            "url": "https://michoelgoldschmidt.com/"
        }
    };

    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://michoelgoldschmidt.com/#organization",
        "name": "Michoel Goldschmidt Coaching",
        "legalName": "RELY ON GOD LLC",
        "url": "https://michoelgoldschmidt.com",
        "logo": "https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png",
        "image": "https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png",
        "description": "Mental performance coaching for high-performing men. Creator of the Human Systems Framework.",
        "paymentAccepted": "Credit Card",
        "sameAs": [
            "https://www.bark.com/en/us/b/darren-goldschmidt--mens-emotional-breakthrough-amp-self-mastery-coach/4XjB6D/"
        ],
        "founder": {
            "@type": "Person",
            "name": "Michoel Goldschmidt",
            "url": "https://michoelgoldschmidt.com"
        }
    };

    return (
        <>
            <Head>
                <title>About | Michoel Goldschmidt</title>
                <meta
                    name="description"
                    content="About Michoel Goldschmidt, Mental Performance Coach for High-Performing Men and creator of the Human Systems Framework. Mental training combining habits, CBT, applied stoicism, and a practical method for talking back to the thoughts that keep men stuck."
                />
                <meta name="author" content="Michoel Goldschmidt" />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <link rel="canonical" href="https://michoelgoldschmidt.com/about" />

                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://michoelgoldschmidt.com/about" />
                <meta property="og:title" content="About | Michoel Goldschmidt" />
                <meta
                    property="og:description"
                    content="Mental Performance Coach for High-Performing Men. Creator of the Human Systems Framework."
                />
                <meta property="og:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://michoelgoldschmidt.com/about" />
                <meta property="twitter:title" content="About | Michoel Goldschmidt" />
                <meta
                    property="twitter:description"
                    content="Mental Performance Coach for High-Performing Men. Creator of the Human Systems Framework."
                />
                <meta property="twitter:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
            </Head>

            <section className="py-24 bg-white min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-14 text-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight font-sans">
                            About Michoel Goldschmidt
                        </h1>
                        <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                            Mental Performance Coach for High-Performing Men. Creator of the Human Systems Framework.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">
                                Mental Training, <br />
                                <span className="text-primary">Not Motivation.</span>
                            </h2>
                            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                                I&apos;m <strong>Michoel Goldschmidt</strong>, creator of the Human Systems Framework. I work with high-performing men who want real mental training.
                            </p>
                            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                                Most men were never taught how to handle their own minds. They were taught skills, careers, and responsibilities. The mental side got left out. So they end up reactive when they want to be steady, scattered when they want to be focused, and self-critical when they want to be confident. They handle their life. They just don&apos;t feel like they&apos;re running it.
                            </p>
                            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                                I train the mental side.
                            </p>
                            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                                The Human Systems Framework has four moving parts. Diagnose what you&apos;re actually reacting to. Train a response you can run in the moment. Install the habit so it holds when motivation drops. And acknowledge the work you did so the next rep gets easier.
                            </p>
                            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                                The methods underneath: habits, CBT, applied stoicism, visualization, and a practical toolbox for talking back to the thoughts that keep you stuck. The goal is mastery of your own mind.
                            </p>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                I&apos;m CTAA-accredited. Sessions are by Zoom. I also work as an AI systems architect at Twillory, where I lead Answer Engine Optimization. Same skill applied to two different systems.
                            </p>

                            <div className="space-y-4">
                                {[
                                    "Train the mental side most men were never taught.",
                                    "Master your own emotions instead of being run by them.",
                                    "Build habits that hold when motivation drops.",
                                    "Think clearly when life gets noisy.",
                                    "One on one by Zoom, strictly confidential."
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start">
                                        <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                                        <span className="ml-3 text-gray-700 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-100 aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                                <div className="absolute inset-0 bg-blue-900/5 mix-blend-multiply"></div>
                                <img
                                    src="/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png"
                                    alt="Portrait of Michoel Goldschmidt, Mental Performance Coach for High-Performing Men and creator of the Human Systems Framework"
                                    className="w-full h-full object-cover grayscale"
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                                    <p className="text-white font-bold text-xl">Michoel Goldschmidt</p>
                                    <p className="text-gray-300 text-sm">Mental Performance Coach</p>
                                </div>
                            </div>
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10"></div>
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

