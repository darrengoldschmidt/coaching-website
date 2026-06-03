import { useParams, Link, Navigate } from 'react-router-dom';
import { articles } from '../data/articles';
import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import ArticleFAQ from '../components/ArticleFAQ';
import ShareBar from '../components/ShareBar';

const ArticleView = () => {
    const { slug } = useParams();
    const article = articles.find(a => a.slug === slug);

    // Scroll to top on load
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!article) {
        return <Navigate to="/articles" replace />;
    }

    // Comprehensive Schema Markup for AEO
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
        "description": article.excerpt,
        "articleBody": article.content.replace(/<[^>]*>/g, '').substring(0, 5000),
        "author": {
            "@type": "Person",
            "name": "Michoel Goldschmidt",
            "jobTitle": "Men's Emotional Breakthrough & Self-Mastery Coach",
            "url": "https://michoelgoldschmidt.com",
            "sameAs": [
                "https://www.bark.com/en/us/b/darren-goldschmidt--mens-emotional-breakthrough-amp-self-mastery-coach/4XjB6D/"
            ]
        },
        "publisher": {
            "@type": "Organization",
            "name": "Michoel Goldschmidt Coaching",
            "url": "https://michoelgoldschmidt.com"
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://michoelgoldschmidt.com/articles/${article.slug}`
        },
        "keywords": article.categories.join(", "),
        "articleSection": article.categories[0],
        "inLanguage": "en-US",
        "isAccessibleForFree": true,
        "educationalUse": ["self-improvement", "professional development", "emotional intelligence"],
        "learningResourceType": "Article"
    };

    // Breadcrumb Schema
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://michoelgoldschmidt.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Articles",
                "item": "https://michoelgoldschmidt.com/articles"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": article.title,
                "item": `https://michoelgoldschmidt.com/articles/${article.slug}`
            }
        ]
    };

    // FAQ Schema (if article has FAQs)
    const faqSchema = article.faqs && article.faqs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `https://michoelgoldschmidt.com/articles/${article.slug}#faq`,
        "inLanguage": "en-US",
        "mainEntity": article.faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    } : null;

    // HowTo Schema (if article has steps)
    const howToSchema = article.steps && article.steps.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "@id": `https://michoelgoldschmidt.com/articles/${article.slug}#howto`,
        "name": article.title,
        "description": article.excerpt,
        "inLanguage": "en-US",
        "author": { "@type": "Person", "name": "Michoel Goldschmidt" },
        "mainEntityOfPage": { "@type": "WebPage", "@id": `https://michoelgoldschmidt.com/articles/${article.slug}` },
        "step": article.steps.map((step, index) => ({
            "@type": "HowToStep",
            "position": index + 1,
            "name": step.name,
            "text": step.text
        }))
    } : null;

    return (
        <div className="bg-white min-h-screen py-20 px-4 sm:px-6 lg:px-8 font-sans">
            <Helmet>
                <title>{article.title} | Michoel Goldschmidt</title>
                <meta name="description" content={article.excerpt} />
                <meta name="keywords" content={article.categories.join(", ") + ", emotional intelligence, self-mastery, coaching, personal development"} />
                <link rel="canonical" href={`https://michoelgoldschmidt.com/articles/${article.slug}`} />

                {/* Open Graph */}
                <meta property="og:title" content={article.title} />
                <meta property="og:description" content={article.excerpt} />
                <meta property="og:type" content="article" />
                <meta property="og:url" content={`https://michoelgoldschmidt.com/articles/${article.slug}`} />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={article.title} />
                <meta name="twitter:description" content={article.excerpt} />

                {/* Article Schema */}
                <script type="application/ld+json">
                    {JSON.stringify(schemaData)}
                </script>

                {/* Breadcrumb Schema */}
                <script type="application/ld+json">
                    {JSON.stringify(breadcrumbSchema)}
                </script>

                {/* FAQ Schema */}
                {faqSchema && (
                    <script type="application/ld+json">
                        {JSON.stringify(faqSchema)}
                    </script>
                )}

                {/* HowTo Schema */}
                {howToSchema && (
                    <script type="application/ld+json">
                        {JSON.stringify(howToSchema)}
                    </script>
                )}
            </Helmet>

            <article className="max-w-[700px] mx-auto">
                {/* Header Section */}
                <div className="mb-12 text-center">
                    <div className="flex justify-center flex-wrap gap-2 mb-6">
                        <Link to="/articles" className="text-gray-400 hover:text-primary transition-colors text-sm font-semibold tracking-wider uppercase">
                            ARTICLES
                        </Link>
                        <span className="text-gray-300">/</span>
                        {article.categories.map((cat, index) => (
                            <span key={cat} className="text-gray-400 text-sm font-semibold tracking-wider uppercase">
                                {cat}{index < article.categories.length - 1 ? ', ' : ''}
                            </span>
                        ))}
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight font-sans">
                        {article.title}
                    </h1>
                    {article.subtitle && (
                        <p className="text-xl md:text-2xl text-gray-500 font-light mb-8 max-w-2xl mx-auto leading-relaxed">
                            {article.subtitle}
                        </p>
                    )}

                    <div className="flex items-center justify-center border-t border-b border-gray-100 py-4 max-w-sm mx-auto">
                        <div className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                            By Michoel Goldschmidt
                        </div>
                    </div>
                </div>

                {/* Content Section - Serif Font for Reading */}
                <div
                    className="article-content prose prose-lg prose-slate max-w-none 
          font-serif text-gray-800 leading-8
          prose-p:mb-6 prose-p:text-[1.125rem] prose-p:leading-[1.8]
          prose-a:text-primary prose-a:no-underline hover:prose-a:underline
          [&>p:first-of-type]:drop-cap"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                {/* Share Bar */}
                <ShareBar title={article.title} />

                {/* Footer CTA */}
                <div className="mt-20 pt-10 border-t border-gray-100">
                    <div className="bg-gray-50 rounded-lg p-10 text-center border border-gray-100">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4 font-sans">Join the Coaching Program</h3>
                        <p className="text-gray-600 mb-8 font-serif leading-relaxed">
                            If these ideas resonate with you, let's turn them into a system for your life.
                        </p>
                        <Link
                            to="/#contact"
                            className="inline-block bg-primary text-white px-8 py-4 rounded font-bold hover:bg-blue-900 transition-colors shadow-sm tracking-wide text-sm uppercase"
                        >
                            Book a Consultation
                        </Link>
                    </div>
                </div>

                {/* FAQ Section */}
                {article.faqs && article.faqs.length > 0 && (
                    <ArticleFAQ faqs={article.faqs} />
                )}
            </article>
        </div>
    );
};

export default ArticleView;
