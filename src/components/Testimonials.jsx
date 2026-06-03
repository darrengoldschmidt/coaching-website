
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "David T.",
        date: "June 12, 2025",
        content:
            "What a life improvement. I came to Michoel struggling with my business and marriage and not knowing what to do. He helped me identify the internal issues behind unhealthy dynamics and gave me the skills to own my marriage and my business. I highly recommend his coaching.",
        rating: 5,
        source: "Bark.com",
    },
    {
        name: "Jonathan Briks",
        date: "June 18, 2025",
        content:
            "Before coaching, I struggled to handle stressful situations and lacked guidance for future challenges. Michoel gave me tools to build real confidence and respond effectively in each situation. He tailored the coaching to my needs and made the process feel practical and approachable.",
        rating: 5,
        source: "Bark.com",
    },
    {
        name: "W. Z.",
        date: "June 20, 2025",
        content:
            "A total game changer. Life with anxiety can be challenging on so many levels, and I felt like I was being suffocated by it. With Michoel's clarity, sensitivity, and guidance, I was able to grow toward self-actualization.",
        rating: 5,
        source: "Bark.com",
    },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-primary text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <p className="text-amber-300 text-sm uppercase tracking-widest font-semibold mb-4">
                        Success Stories
                    </p>
                    <h3 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                        Client Results
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            viewport={{ once: true }}
                            className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors"
                        >
                            <div className="flex mb-4 text-accent">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={20} fill="currentColor" className="mr-1" />
                                ))}
                            </div>
                            <Quote className="text-gray-400 mb-4 opacity-50" size={32} />
                            <p className="text-base text-gray-200 italic mb-6 leading-relaxed">
                                "{t.content}"
                            </p>
                            <div className="flex items-center">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-orange-500 flex items-center justify-center font-bold text-white text-lg flex-shrink-0">
                                    {t.name.charAt(0)}
                                </div>
                                <div className="ml-4 flex-1 min-w-0">
                                    <p className="font-bold text-white">{t.name}</p>
                                    <p className="text-sm text-gray-400">{t.date}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 flex flex-col items-center">
                    <div className="flex items-center space-x-2 bg-white/10 px-6 py-3 rounded-full backdrop-blur-md">
                        <div className="flex -space-x-2">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={16} className="text-accent" fill="currentColor" />
                            ))}
                        </div>
                        <span className="font-medium">
                            5.0 Star Rating on{" "}
                            <a
                                href="https://www.bark.com/en/us/b/darren-goldschmidt--mens-emotional-breakthrough-amp-self-mastery-coach/4XjB6D/"
                                target="_blank"
                                rel="noreferrer"
                                className="underline underline-offset-4 hover:text-white transition-colors"
                            >
                                Bark.com
                            </a>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
