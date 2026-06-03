
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const Bio = () => {
    return (
        <section id="about" className="py-24 bg-white group">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-4">
                            About
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
                            Mental Training,
                            <span className="block text-primary">Not Motivation.</span>
                        </h2>
                        <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                            I'm <strong>Michoel Goldschmidt</strong>, creator of the Human Systems Framework. I work with high-performing men who want real mental training.
                        </p>
                        <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                            Most men were never taught how to handle their own minds. They were taught skills, careers, and responsibilities. The mental side got left out. So they end up reactive when they want to be steady, scattered when they want to be focused, and self-critical when they want to be confident. They handle their life. They just don't feel like they're running it.
                        </p>
                        <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                            I train the mental side.
                        </p>
                        <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                            The Human Systems Framework has four moving parts. Diagnose what you're actually reacting to. Train a response you can run in the moment. Install the habit so it holds when motivation drops. And acknowledge the work you did so the next rep gets easier.
                        </p>
                        <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                            The methods underneath: habits, CBT, applied stoicism, visualization, and a practical toolbox for talking back to the thoughts that keep you stuck. The goal is mastery of your own mind.
                        </p>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            I'm CTAA-accredited. Sessions are by Zoom. I also work as an AI systems architect at Twillory, where I lead Answer Engine Optimization. Same skill applied to two different systems.
                        </p>

                        <div className="space-y-4 mb-8">
                            {[
                                "Train the mental side most men were never taught.",
                                "Master your own emotions instead of being run by them.",
                                "Build habits that hold when motivation drops.",
                                "Think clearly when life gets noisy.",
                                "One on one by Zoom, strictly confidential."
                            ].map((item, index) => (
                                <div key={index} className="flex items-start">
                                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                                    <span className="ml-3 text-gray-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <a href="#testimonials" className="text-primary font-bold hover:text-blue-900 underline underline-offset-4 decoration-2">
                            See what my clients say
                        </a>
                    </motion.div>

                    {/* Image/Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-100 aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                            {/* Placeholder until user provides real photo */}
                            <div className="absolute inset-0 bg-blue-900/5 mix-blend-multiply"></div>
                            <img
                                src="/Gemini_Generated_Image_e5u1f8e5u1f8e5u1.png"
                                alt="Portrait of Michoel Goldschmidt, Mental Performance Coach for High-Performing Men and creator of the Human Systems Framework"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                                <p className="text-white font-bold text-xl">Michoel Goldschmidt</p>
                                <p className="text-gray-300 text-sm">Mental Performance Coach</p>
                            </div>
                        </div>
                        {/* Decoration */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10"></div>
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10"></div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Bio;
