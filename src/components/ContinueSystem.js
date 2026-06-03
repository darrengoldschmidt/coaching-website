import Link from 'next/link';
import { frameworkModules } from '../data/humanSystemsFramework';

const ContinueSystem = ({ relatedArticles, currentSlug }) => {
    if (!relatedArticles || relatedArticles.length === 0) return null;

    const currentModule = frameworkModules.find(m => m.slug === currentSlug);
    const currentLayer = currentModule?.layer;

    const getRelationLabel = (relatedSlug) => {
        const relModule = frameworkModules.find(m => m.slug === relatedSlug);
        if (!relModule || !currentLayer) return "Related";
        if (relModule.layer < currentLayer) return "Foundation";
        if (relModule.layer === currentLayer) return "Parallel Tool";
        return "Next Step";
    };

    return (
        <div className="mt-16 pt-12 border-t border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 font-sans tracking-tight">Continue the System</h3>
            <div className="grid gap-6 sm:grid-cols-2">
                {relatedArticles.map((article) => (
                    <Link
                        key={article.slug}
                        href={`/articles/${article.slug}`}
                        className="group block p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary/20 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                        <span className="block text-xs font-bold tracking-widest text-primary uppercase mb-2 opacity-70 group-hover:opacity-100 transition-opacity">
                            {getRelationLabel(article.slug)}
                        </span>
                        <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors leading-snug">
                            {article.title}
                        </h4>
                        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed font-serif">
                            {article.excerpt}
                        </p>
                    </Link>
                ))}
            </div>
            <p className="mt-6 text-sm text-gray-400 italic font-serif">
                Each module in the Human Systems Framework builds on the others, from diagnosis to rehearsal.
            </p>
        </div>
    );
};

export default ContinueSystem;
