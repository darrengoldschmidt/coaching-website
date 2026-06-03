import Link from 'next/link';
import { articles } from '../data/articles';
import { ArrowRight } from 'lucide-react';

export default function RecentArticles() {
    const recentArticles = articles.filter(a => a.featured);

    return (
        <section id="articles" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-4">Latest Insights</p>
                        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                            Evidence-based frameworks for <span className="font-serif italic font-normal text-primary">self-mastery</span>.
                        </h3>
                    </div>
                    <Link
                        href="/articles"
                        className="group flex items-center text-gray-900 font-bold text-lg hover:text-primary transition-colors"
                    >
                        View all articles
                        <ArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {recentArticles.map((article) => (
                        <Link
                            key={article.id}
                            href={`/articles/${article.slug}`}
                            className="group block"
                        >
                            <article className="h-full border border-gray-100 rounded-2xl p-8 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col bg-gray-50/50">
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {article.categories.slice(0, 2).map(cat => (
                                        <span key={cat} className="px-3 py-1 bg-white border border-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                                            {cat}
                                        </span>
                                    ))}
                                </div>

                                <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors leading-snug">
                                    {article.title}
                                </h4>

                                <p className="text-gray-600 mb-8 line-clamp-3 leading-relaxed">
                                    {article.excerpt}
                                </p>

                                <div className="mt-auto flex items-center text-primary font-bold text-sm uppercase tracking-wider">
                                    Read Full Article
                                    <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
