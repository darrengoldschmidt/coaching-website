import { motion } from 'framer-motion';
import Link from 'next/link';
import { frameworkModules } from '../data/humanSystemsFramework';

const FrameworkPreview = () => {
    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-14"
                >
                    <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-4">
                        The Methodology
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight tracking-tight">
                        The Human Systems Framework
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Selected public modules from a structured coaching methodology.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    {frameworkModules.map((module, index) => (
                        <motion.div
                            key={module.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-accent"
                        >
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="p-2 bg-blue-50 rounded-lg text-primary">
                                        <module.icon size={24} />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">{module.title}</h3>
                                    <p className="text-sm text-gray-600">{module.microDescription}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <Link
                        href="/human-systems-framework"
                        className="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-primary rounded-full hover:bg-blue-900 transition-all shadow-md hover:shadow-lg"
                    >
                        Explore the Framework
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default FrameworkPreview;
