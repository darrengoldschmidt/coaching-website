import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const ArticleFAQ = ({ faqs }) => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    if (!faqs || faqs.length === 0) return null;

    return (
        <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4 font-sans">
                    Frequently Asked Questions
                </h2>
                <p className="text-gray-600 font-serif text-lg">
                    Common questions about this framework
                </p>
            </div>

            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        viewport={{ once: true }}
                        className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm"
                    >
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                            aria-expanded={openIndex === index}
                        >
                            <h3 className="text-base font-bold text-gray-900 pr-6 font-sans">
                                {faq.question}
                            </h3>
                            <div className="flex-shrink-0">
                                {openIndex === index ? (
                                    <Minus className="w-5 h-5 text-primary" />
                                ) : (
                                    <Plus className="w-5 h-5 text-primary" />
                                )}
                            </div>
                        </button>
                        
                        <div
                            className="px-5 pb-5 overflow-hidden"
                            style={{
                                display: openIndex === index ? 'block' : 'none'
                            }}
                        >
                            <p className="text-gray-700 leading-relaxed font-serif">
                                {faq.answer}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ArticleFAQ;
