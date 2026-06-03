import { Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, BookOpen } from 'lucide-react';

const ArticlesIndex = () => {
    // Schema for ItemList (helps AI understand the collection)
    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": articles.map((article, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "url": `https://michoelgoldschmidt.com/articles/${article.slug}`,
            "name": article.title,
            "description": article.excerpt
        }))
    };

    return (
        <div className="bg-gray-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <Helmet>
                <title>Articles & Resources | Michoel Goldschmidt Coaching</title>
                <meta name="description" content="Expert articles on emotional regulation, self-mastery, productivity systems, and emotional intelligence by Michoel Goldschmidt. Learn practical frameworks for breaking through emotional barriers." />
                <meta name="keywords" content="emotional intelligence articles, self-mastery, productivity systems, emotional regulation, CBT techniques, coaching resources" />
                <link rel="canonical" href="https://michoelgoldschmidt.com/articles" />

                {/* Open Graph */}
                <meta property="og:title" content="Articles & Resources | Michoel Goldschmidt Coaching" />
                <meta property="og:description" content="Expert articles on emotional regulation, self-mastery, and productivity systems." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://michoelgoldschmidt.com/articles" />

                {/* ItemList Schema for AEO */}
                <script type="application/ld+json">
                    {JSON.stringify(itemListSchema)}
                </script>
            </Helmet>

            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">Resources</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
                        Insights for Growth
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Practical systems and frameworks for mastering your emotions and schedule.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {articles.map((article) => (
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
                                <h2 className="text-2xl font-bold text-gray-900 mb-2 hover:text-primary transition-colors">
                                    <Link to={`/articles/${article.slug}`}>
                                        {article.title}
                                    </Link>
                                </h2>
                                {article.subtitle && (
                                    <h3 className="text-gray-500 font-medium mb-4 text-sm uppercase tracking-wide">
                                        {article.subtitle}
                                    </h3>
                                )}
                                <p className="text-gray-600 line-clamp-3 mb-6">
                                    {article.excerpt}
                                </p>
                            </div>
                            <div className="px-8 pb-8 mt-auto">
                                <Link
                                    to={`/articles/${article.slug}`}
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
        </div>
    );
};

export default ArticlesIndex;
