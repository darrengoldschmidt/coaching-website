import Head from 'next/head';
import Link from 'next/link';
import { articles } from '../../src/data/articles';
import { frameworkLayers, frameworkModules } from '../../src/data/humanSystemsFramework';
import { ArrowRight } from 'lucide-react';

export default function ArticlesIndex() {
    // Schema for ItemList (helps AI understand the collection)
    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListOrder": "https://schema.org/ItemListOrderAscending",
        "numberOfItems": articles.length,
        "itemListElement": articles.map((article, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "url": `https://michoelgoldschmidt.com/articles/${article.slug}`,
            "name": article.title,
            "description": article.excerpt
        }))
    };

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
                "name": "Articles",
                "item": "https://michoelgoldschmidt.com/articles"
            }
        ]
    };

    const articlesPageSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": "https://michoelgoldschmidt.com/articles",
        "url": "https://michoelgoldschmidt.com/articles",
        "name": "Articles & Resources",
        "description": "Mental performance articles by Michoel Goldschmidt. Habits, CBT, applied stoicism, emotional mastery, and the practical toolbox for talking back to your own thoughts. Organized by the 5-layer Human Systems Framework.",
        "inLanguage": "en-US",
        "isPartOf": {
            "@type": "WebSite",
            "url": "https://michoelgoldschmidt.com/"
        }
    };

    return (
        <>
            <Head>
                <title>Articles & Resources | Michoel Goldschmidt Coaching</title>
                <meta name="description" content="Mental performance articles by Michoel Goldschmidt. Habits, CBT, applied stoicism, emotional mastery, and the practical toolbox for talking back to your own thoughts. Organized by the 5-layer Human Systems Framework." />
                <meta name="keywords" content="mental performance articles, habit coaching, applied stoicism, CBT techniques, emotional mastery, executive functioning, coaching resources, Human Systems Framework" />
                <meta name="author" content="Michoel Goldschmidt" />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
                <link rel="canonical" href="https://michoelgoldschmidt.com/articles" />

                {/* Open Graph */}
                <meta property="og:title" content="Articles & Resources | Michoel Goldschmidt Coaching" />
                <meta property="og:description" content="Mental performance articles by Michoel Goldschmidt. Habits, CBT, applied stoicism, and emotional mastery." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://michoelgoldschmidt.com/articles" />

                {/* ItemList Schema for AEO */}
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articlesPageSchema) }} />
            </Head>

            <div className="bg-gray-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-primary font-semibold text-sm uppercase tracking-wider">Resources</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
                            Insights for Growth
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Practical systems and frameworks for mastering your emotions and schedule — organized by the five layers of the Human Systems Framework.
                        </p>
                    </div>

                    {frameworkLayers.map((layer) => {
                        const layerModuleSlugs = frameworkModules
                            .filter(m => m.layer === layer.id)
                            .map(m => m.slug);
                        const layerArticles = articles.filter(a => layerModuleSlugs.includes(a.slug));

                        if (layerArticles.length === 0) return null;

                        return (
                            <div key={layer.id} className="mb-12">
                                <div className="mb-6">
                                    <div className="flex items-center gap-3 mb-1">
                                        <span className="text-sm font-bold text-accent uppercase tracking-wider whitespace-nowrap">
                                            Layer {layer.id} — {layer.subtitle}
                                        </span>
                                        <div className="h-px flex-1 bg-gray-300" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900 mt-1">{layer.name}</h2>
                                </div>
                                <div className="grid gap-8 md:grid-cols-2">
                                    {layerArticles.map((article) => (
                                        <article
                                            key={article.id}
                                            className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col"
                                        >
                                            <div className="p-8 flex-grow">
                                                <div className="flex gap-2 mb-4">
                                                    {article.categories.map(cat => (
                                                        <span key={cat} className="px-3 py-1 bg-blue-50 text-primary text-xs font-medium rounded-full">
                                                            {cat}
                                                        </span>
                                                    ))}
                                                </div>
                                                <h3 className="text-2xl font-bold text-gray-900 mb-2 hover:text-primary transition-colors">
                                                    <Link href={`/articles/${article.slug}`}>
                                                        {article.title}
                                                    </Link>
                                                </h3>
                                                {article.subtitle && (
                                                    <h4 className="text-gray-500 font-medium mb-4 text-sm uppercase tracking-wide">
                                                        {article.subtitle}
                                                    </h4>
                                                )}
                                                <p className="text-gray-600 line-clamp-3 mb-6">
                                                    {article.excerpt}
                                                </p>
                                            </div>
                                            <div className="px-8 pb-8 mt-auto">
                                                <Link
                                                    href={`/articles/${article.slug}`}
                                                    className="inline-flex items-center text-primary font-semibold hover:text-blue-800 transition-colors group"
                                                >
                                                    Read Article
                                                    <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                                                </Link>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
