import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const faqs = [
    {
        question: "What is the Human Systems Framework?",
        answer: "A synthesis. Most coaching draws from one tradition. The Human Systems Framework draws from many: habit design, CBT, applied stoicism, the recognition that you have different voices and parts inside you, executive functioning, proactive thinking, and a practical toolbox for talking back to your own thoughts. The combination is what makes it different. Each man's mix is different. The right tools get matched to the right person."
    },
    {
        question: "How is this different from regular coaching?",
        answer: "Most coaching picks one tradition and stays there. Habit coaches do habits. CBT coaches do CBT. Stoicism coaches push toughness. The work I do combines them and adds what each tradition misses. Habits paired with deep emotional understanding. Stoicism paired with acknowledging your own wins. Mental discipline paired with mastering your emotions, not suppressing them. The synthesis is the difference."
    },
    {
        question: "Who do you work with?",
        answer: "Men who handle their work and responsibilities but want their mental side to catch up. Executives, founders, professionals, athletes. Most are men who already perform somewhere but want to run their own minds the way they run their work."
    },
    {
        question: "How do remote sessions work?",
        answer: "One on one by Zoom. We identify what's stuck, train a response, and you leave with a tool you can use that week. Each session ends with a clear next step."
    },
    {
        question: "How quickly will I see change?",
        answer: "Most men feel clearer within the first few sessions. The deeper habit changes install over time, as the new patterns get rehearsed and the wins get banked."
    },
    {
        question: "What methods do you use?",
        answer: "CBT-style thinking work, applied stoicism, habit design, visualization, and a practical toolbox for talking back to your own thoughts in the moment. Methods get matched to what you need, not run as a script."
    },
    {
        question: "Do you work with men outside the US?",
        answer: "Yes. Sessions are by Zoom. Time zones get matched on availability."
    },
    {
        question: "Is coaching confidential?",
        answer: "Yes. What you say in session stays in session."
    },
    {
        question: "Are you direct or gentle?",
        answer: "Both, at the same time. I'm direct, because the work needs honesty to function. And I'm gentle, because I believe in building men up. Harshness rarely strengthens a person. Honesty and clarity do. So the truth comes through clearly, in a way that makes you stronger."
    },
    {
        question: "Do I have to move fast?",
        answer: "No. The pace is yours. Some men move quickly because they're ready to. Others take longer. Both work."
    },
    {
        question: "Can we go deep on emotions?",
        answer: "As deep as you want to go. Mastering your emotions is a major part of mental performance, and it's something I work with deeply. Some men go long on this work, others move through it faster. Depends on the person."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    // FAQ Schema for AEO
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <section id="faq" className="py-24 bg-white">
            {/* FAQ Schema */}
            <script type="application/ld+json">
                {JSON.stringify(faqSchema)}
            </script>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-4">
                        Common Questions
                    </p>
                    <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight tracking-tight">
                        Frequently Asked Questions
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Common questions about mental performance coaching and the Human Systems Framework.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="border border-gray-200 rounded-lg overflow-hidden"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                            >
                                <h4 className="text-lg font-bold text-gray-900 pr-8">
                                    {faq.question}
                                </h4>
                                <div className="flex-shrink-0">
                                    {openIndex === index ? (
                                        <Minus className="w-5 h-5 text-primary" />
                                    ) : (
                                        <Plus className="w-5 h-5 text-primary" />
                                    )}
                                </div>
                            </button>

                            <motion.div
                                initial={false}
                                animate={{
                                    height: openIndex === index ? "auto" : 0,
                                    opacity: openIndex === index ? 1 : 0
                                }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                            >
                                <div className="px-6 pb-6">
                                    <p className="text-gray-600 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-gray-600 mb-3">
                        Pricing and next steps: <Link href="/work-with-me" className="text-primary hover:text-blue-900 underline">See 'Work With Me'</Link>.
                    </p>
                    <p className="text-gray-600 mb-4">
                        Still have questions?
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-primary rounded-full hover:bg-blue-900 transition-all"
                    >
                        Book a Consultation
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
