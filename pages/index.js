import Head from 'next/head';
import Hero from '../src/components/Hero';
import FrameworkPreview from '../src/components/FrameworkPreview';
import Bio from '../src/components/Bio';
import Services from '../src/components/Services';
import Testimonials from '../src/components/Testimonials';
import FAQ from '../src/components/FAQ';
import Contact from '../src/components/Contact';
import RecentArticles from '../src/components/RecentArticles';

export default function Home() {
    // Main Organization Schema
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "Michoel Goldschmidt - Mental Performance Coach for High-Performing Men",
        "alternateName": "Michoel Goldschmidt Coaching",
        "legalName": "RELY ON GOD LLC",
        "description": "Mental performance coaching for high-performing men. Creator of the Human Systems Framework, a synthesis training system combining habits, CBT, applied stoicism, executive functioning, and a practical toolbox for talking back to the thoughts that keep men stuck.",
        "url": "https://michoelgoldschmidt.com",
        "logo": "https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png",
        "image": "https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png",
        "priceRange": "$$",
        "telephone": "+1-XXX-XXX-XXXX",
        "email": "darrengoldschmidt@gmail.com",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "24 Woodmere Boulevard South",
            "addressLocality": "Woodmere",
            "addressRegion": "NY",
            "postalCode": "11598",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "40.6326",
            "longitude": "-73.7129"
        },
        "areaServed": {
            "@type": "Place",
            "name": "United States"
        },
        "availableChannel": {
            "@type": "ServiceChannel",
            "serviceType": "Remote Coaching",
            "availableLanguage": {
                "@type": "Language",
                "name": "English"
            }
        },
        "paymentAccepted": "Credit Card",
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "6",
            "bestRating": "5",
            "worstRating": "1"
        },
        "review": [
            {
                "@type": "Review",
                "author": {
                    "@type": "Person",
                    "name": "David T."
                },
                "datePublished": "2025-06-12",
                "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                },
                "reviewBody": "What a life improvement. I came to Michoel struggling with my business and marriage and not knowing what to do. He helped me identify the internal issues behind unhealthy dynamics and gave me the skills to own my marriage and my business."
            },
            {
                "@type": "Review",
                "author": {
                    "@type": "Person",
                    "name": "Jonathan Briks"
                },
                "datePublished": "2025-06-18",
                "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                },
                "reviewBody": "Before coaching, I struggled to handle stressful situations and lacked guidance for future challenges. Michoel gave me tools to build real confidence and respond effectively in each situation."
            },
            {
                "@type": "Review",
                "author": {
                    "@type": "Person",
                    "name": "W. Z."
                },
                "datePublished": "2025-06-20",
                "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                },
                "reviewBody": "A total game changer. Life with anxiety can be challenging on so many levels, and I felt like I was being suffocated by it. With Michoel's clarity, sensitivity, and guidance, I was able to grow toward self-actualization."
            }
        ],
        "founder": {
            "@type": "Person",
            "name": "Michoel Goldschmidt",
            "jobTitle": "Mental Performance Coach for High-Performing Men",
            "url": "https://michoelgoldschmidt.com",
            "sameAs": [
                "https://www.bark.com/en/us/b/darren-goldschmidt--mens-emotional-breakthrough-amp-self-mastery-coach/4XjB6D/"
            ],
            "knowsAbout": [
                "Mental Performance",
                "Mental Training",
                "Applied Stoicism",
                "Cognitive Behavioral Therapy",
                "Habit Design",
                "Emotional Mastery",
                "Emotional Intelligence",
                "Executive Functioning",
                "Self-Mastery",
                "Performance Psychology",
                "Executive Coaching"
            ]
        },
        "serviceType": [
            "Mental Performance Coaching",
            "Mental Training",
            "Life Coaching",
            "Executive Coaching",
            "Emotional Intelligence Coaching",
            "Habit Design Coaching",
            "Performance Coaching"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Mental Performance Coaching",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Diagnose the Loop",
                        "description": "Find what you're actually reacting to. We work backward from the reaction to the real driver behind it."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Train the Response",
                        "description": "Build a toolbox for talking back to the thoughts and emotions that keep you stuck. Tools you use in the moment."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Install the Habit",
                        "description": "Translate insight into automatic behavior through mental rehearsal, schedule design, and structures that hold when motivation drops."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Accurate Self-Accounting",
                        "description": "Acknowledge the rep, bank the proof, and build the inner evidence that holds the next habit in place."
                    }
                }
            ]
        },
        "sameAs": [
            "https://www.bark.com/en/us/b/darren-goldschmidt--mens-emotional-breakthrough-amp-self-mastery-coach/4XjB6D/"
        ]
    };

    // Person Schema for the founder
    const personSchema = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Michoel Goldschmidt",
        "jobTitle": "Mental Performance Coach for High-Performing Men",
        "description": "CTAA-accredited Mental Performance Coach for high-performing men. Creator of the Human Systems Framework, a synthesis training system combining habits, CBT, applied stoicism, executive functioning, and a practical toolbox for talking back to the thoughts that keep men stuck.",
        "url": "https://michoelgoldschmidt.com",
        "image": "https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png",
        "sameAs": [
            "https://www.bark.com/en/us/b/darren-goldschmidt--mens-emotional-breakthrough-amp-self-mastery-coach/4XjB6D/"
        ],
        "knowsAbout": [
            "Human Systems Framework",
            "Mental Performance",
            "Mental Training",
            "Applied Stoicism",
            "Cognitive Behavioral Therapy",
            "Habit Design",
            "Emotional Mastery",
            "Emotional Intelligence",
            "Executive Functioning",
            "Self-Mastery",
            "Performance Psychology",
            "Habit Formation",
            "Emotional Regulation"
        ],
        "hasOccupation": {
            "@type": "Occupation",
            "name": "Mental Performance Coach",
            "occupationalCategory": "21-1093.00",
            "description": "Mental performance coaching for high-performing men"
        }
    };

    return (
        <>
            <Head>
                <title>Mental Performance Coach for High-Performing Men | Michoel Goldschmidt</title>
                <meta name="description" content="Mental performance coaching for high-performing men. Habits, CBT, applied stoicism, and a practical method for thinking clearly, mastering emotions, and building habits that hold. Creator of the Human Systems Framework." />
                <meta name="author" content="Michoel Goldschmidt" />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <link rel="canonical" href="https://michoelgoldschmidt.com/" />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://michoelgoldschmidt.com/" />
                <meta property="og:title" content="Mental Performance Coach for High-Performing Men | Michoel Goldschmidt" />
                <meta property="og:description" content="Mental performance coaching for high-performing men. Habits, CBT, applied stoicism, and a practical method for thinking clearly, mastering emotions, and building habits that hold. Creator of the Human Systems Framework." />
                <meta property="og:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                {/* Twitter */}
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://michoelgoldschmidt.com/" />
                <meta property="twitter:title" content="Mental Performance Coach for High-Performing Men | Michoel Goldschmidt" />
                <meta property="twitter:description" content="Mental performance coaching for high-performing men. Creator of the Human Systems Framework." />
                <meta property="twitter:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                {/* Keywords */}
                <meta name="keywords" content="mental performance coach, mental performance coach for men, mental training, men's coach, applied stoicism coach, CBT coach, habit coach for men, emotional mastery, executive functioning coach, Human Systems Framework, Michoel Goldschmidt" />

                {/* Organization Schema */}
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />

                {/* Person Schema */}
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
            </Head>

            <Hero />
            <FrameworkPreview />
            <Bio />
            <Services />
            <RecentArticles />
            <Testimonials />
            <FAQ />
            <Contact />
        </>
    );
}
