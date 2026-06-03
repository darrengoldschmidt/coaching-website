import Hero from '../components/Hero';
import Bio from '../components/Bio';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    // Main Organization Schema
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "Michoel Goldschmidt - Men's Emotional Breakthrough Coach & AI Systems Architect",
        "alternateName": "Michoel Goldschmidt Coaching",
        "description": "Expert coaching for men seeking emotional breakthrough and self-mastery, combined with AI systems architecture. Specializing in dismantling emotional patterns using CBT-based tools and clarity-driven systems.",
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
            "jobTitle": "Emotional Breakthrough Coach & AI Systems Architect",
            "url": "https://michoelgoldschmidt.com",
            "sameAs": [
                "https://www.bark.com/en/us/b/darren-goldschmidt--mens-emotional-breakthrough-amp-self-mastery-coach/4XjB6D/"
            ],
            "knowsAbout": [
                "Emotional Intelligence",
                "Cognitive Behavioral Therapy",
                "Self-Mastery",
                "Answer Engine Optimization (AEO)",
                "AI Systems Architecture",
                "Performance Psychology"
            ]
        },
        "serviceType": [
            "Life Coaching",
            "Executive Coaching",
            "Emotional Intelligence Coaching",
            "AI Systems Strategy",
            "Self-Mastery Coaching",
            "Performance Coaching"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Coaching Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Emotional Breakthrough Coaching",
                        "description": "Identify and dismantle subconscious patterns that cause anxiety, frustration, and avoidance."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Self-Mastery Systems",
                        "description": "Replace reactive emotions with tactical responses and build habits for sustained performance."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Performance Fortification",
                        "description": "Build resilience against burnout for professionals in high-stakes environments."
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
        "jobTitle": "Emotional Breakthrough Coach & AI Systems Architect",
        "description": "CTAA Accredited coach and AI Systems Architect. Specializing in emotional breakthrough for professionals and building clarity-driven systems for both humans and intelligent machines.",
        "url": "https://michoelgoldschmidt.com",
        "image": "https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png",
        "sameAs": [
            "https://www.bark.com/en/us/b/darren-goldschmidt--mens-emotional-breakthrough-amp-self-mastery-coach/4XjB6D/"
        ],
        "knowsAbout": [
            "Emotional Intelligence",
            "Cognitive Behavioral Therapy",
            "AI Systems Architecture",
            "Answer Engine Optimization (AEO)",
            "Self-Mastery",
            "Performance Psychology"
        ],
        "worksFor": [
            {
                "@type": "Organization",
                "name": "Twillory",
                "description": "Leading AEO Strategy and AI Systems Architecture"
            },
            {
                "@type": "Organization",
                "name": "Michoel Goldschmidt Coaching",
                "description": "Emotional Breakthrough Coaching"
            }
        ],
        "hasOccupation": {
            "@type": "Occupation",
            "name": "Coach & AI Architect",
            "occupationalCategory": "21-1093.00",
            "description": "Emotional breakthrough coaching and AI systems architecture"
        }
    };

    return (
        <>
            <Helmet>
                <title>Men's Emotional Breakthrough Coach | Michoel Goldschmidt</title>
                <meta name="description" content="Expert coaching for men seeking emotional breakthrough, self-mastery, and confidence. Helping working professionals overcome stress, anxiety, and emotional barriers through proven systems." />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://michoelgoldschmidt.com/" />
                <meta property="og:title" content="Men's Emotional Breakthrough Coach | Michoel Goldschmidt" />
                <meta property="og:description" content="Expert coaching for men seeking emotional breakthrough, self-mastery, and confidence. Helping working professionals overcome stress, anxiety, and emotional barriers." />
                <meta property="og:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                {/* Twitter */}
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://michoelgoldschmidt.com/" />
                <meta property="twitter:title" content="Men's Emotional Breakthrough Coach | Michoel Goldschmidt" />
                <meta property="twitter:description" content="Expert coaching for men seeking emotional breakthrough, self-mastery, and confidence." />
                <meta property="twitter:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                {/* Keywords */}
                <meta name="keywords" content="men's coach, emotional breakthrough, self-mastery, life coaching, executive coaching, stress management, anxiety coaching, confidence building, emotional intelligence, working professionals coach, Michoel Goldschmidt" />

                {/* Organization Schema */}
                <script type="application/ld+json">
                    {JSON.stringify(organizationSchema)}
                </script>

                {/* Person Schema */}
                <script type="application/ld+json">
                    {JSON.stringify(personSchema)}
                </script>
            </Helmet>
            <Hero />
            <Bio />
            <Services />
            <Testimonials />
            <FAQ />
            <Contact />
        </>
    );
};

export default Home;
