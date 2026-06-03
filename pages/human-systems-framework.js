import Head from 'next/head';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { frameworkModules, frameworkLayers } from '../src/data/humanSystemsFramework';

export default function HumanSystemsFramework() {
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
                "name": "Human Systems Framework",
                "item": "https://michoelgoldschmidt.com/human-systems-framework"
            }
        ]
    };

    const frameworkPageSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": "https://michoelgoldschmidt.com/human-systems-framework",
        "url": "https://michoelgoldschmidt.com/human-systems-framework",
        "name": "The Human Systems Framework",
        "description": "A 5-layer mental training system for high-performing men. From diagnosing what you're reacting to, through installing the habit that holds when motivation drops.",
        "inLanguage": "en-US",
        "isPartOf": {
            "@type": "WebSite",
            "url": "https://michoelgoldschmidt.com/"
        },
        "mainEntity": {
            "@type": "ItemList",
            "itemListOrder": "https://schema.org/ItemListOrderAscending",
            "numberOfItems": frameworkModules.length,
            "itemListElement": frameworkModules.map((module, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "url": `https://michoelgoldschmidt.com${module.articlePath}`,
                "name": module.title,
                "description": module.shortDescription
            }))
        }
    };

    const courseSchema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "The Human Systems Framework",
        "description": "A synthesis training system for high-performing men. Combines habits, CBT, applied stoicism, executive functioning, and a practical toolbox for talking back to your own thoughts. Organized into 5 dependency layers: Foundation, Identity, Response Tools, Rehearsal, and Infrastructure.",
        "provider": {
            "@type": "Person",
            "name": "Michoel Goldschmidt",
            "url": "https://michoelgoldschmidt.com"
        },
        "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "Online",
            "courseWorkload": "Self-paced"
        },
        "hasPart": frameworkLayers.map(layer => ({
            "@type": "CreativeWork",
            "name": `Layer ${layer.id}: ${layer.name}`,
            "description": layer.description,
            "position": layer.id,
            "hasPart": frameworkModules
                .filter(m => m.layer === layer.id)
                .map(m => ({
                    "@type": "Article",
                    "name": m.title,
                    "description": m.shortDescription,
                    "url": `https://michoelgoldschmidt.com${m.articlePath}`
                }))
        }))
    };

    return (
        <>
            <Head>
                <title>The Human Systems Framework | Michoel Goldschmidt</title>
                <meta name="description" content="The Human Systems Framework. A 5-layer mental training system for high-performing men. Habits, CBT, applied stoicism, executive functioning, and a practical toolbox for talking back to your own thoughts." />
                <meta name="author" content="Michoel Goldschmidt" />
                <link rel="canonical" href="https://michoelgoldschmidt.com/human-systems-framework" />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://michoelgoldschmidt.com/human-systems-framework" />
                <meta property="og:title" content="The Human Systems Framework | Michoel Goldschmidt" />
                <meta property="og:description" content="A 5-layer mental training system for high-performing men. Synthesis of habits, CBT, applied stoicism, and executive functioning." />
                <meta property="og:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                {/* Twitter */}
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://michoelgoldschmidt.com/human-systems-framework" />
                <meta property="twitter:title" content="The Human Systems Framework | Michoel Goldschmidt" />
                <meta property="twitter:description" content="A 5-layer mental training system for high-performing men." />
                <meta property="twitter:image" content="https://michoelgoldschmidt.com/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png" />

                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(frameworkPageSchema) }} />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
            </Head>

            <section className="py-24 bg-white min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto mb-20"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            The Human Systems Framework
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-4">
                            A mental training system organized into five dependency layers. Each layer builds on the previous, from diagnosing what you're actually reacting to, through installing the habit that holds when motivation drops.
                        </p>
                    </motion.div>

                    {/* Layer Sections */}
                    {frameworkLayers.map((layer, layerIndex) => {
                        const layerModules = frameworkModules.filter(m => m.layer === layer.id);
                        const gridCols = layerModules.length >= 3
                            ? 'md:grid-cols-2 lg:grid-cols-3'
                            : layerModules.length === 2
                                ? 'md:grid-cols-2'
                                : '';

                        return (
                            <div key={layer.id} className="mb-16">
                                {/* Layer Header */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: layerIndex * 0.05 }}
                                    viewport={{ once: true }}
                                    className="mb-8"
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-sm font-bold text-accent uppercase tracking-wider whitespace-nowrap">
                                            Layer {layer.id} — {layer.subtitle}
                                        </span>
                                        <div className="h-px flex-1 bg-gray-200" />
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                                        {layer.name}
                                    </h2>
                                    <p className="text-gray-600 leading-relaxed">
                                        {layer.description}
                                    </p>
                                </motion.div>

                                {/* Module Cards for this Layer */}
                                <div className={`grid grid-cols-1 ${gridCols} gap-8 ${layerModules.length === 1 ? 'max-w-lg' : ''}`}>
                                    {layerModules.map((module, index) => (
                                        <motion.div
                                            key={module.slug}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                            viewport={{ once: true }}
                                        >
                                            <Link
                                                href={module.articlePath}
                                                className="block bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border-t-4 border-accent relative group h-full"
                                            >
                                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                                    <module.icon size={64} className="text-primary" />
                                                </div>
                                                <div className="mb-6 inline-flex items-center justify-center p-3 bg-blue-50 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                    <module.icon size={32} />
                                                </div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-3">{module.title}</h3>
                                                <p className="text-gray-600 leading-relaxed">
                                                    {module.shortDescription}
                                                </p>
                                                <div className="mt-4 text-primary font-semibold group-hover:text-accent transition-colors">
                                                    Read More →
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="mt-20 text-center"
                    >
                        <p className="text-lg text-gray-600 mb-6">
                            Ready to apply these systems to your own challenges?
                        </p>
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-primary rounded-full hover:bg-blue-900 transition-all shadow-md hover:shadow-lg"
                        >
                            Book a Consultation
                        </a>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
