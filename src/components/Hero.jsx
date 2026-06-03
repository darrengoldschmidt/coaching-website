
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center bg-gray-900 overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-blue-900/40 to-gray-900 opacity-90"></div>
                {/* Local background image for stability */}
                <div className="w-full h-full bg-[url('/hero-bg-original.jpg')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Eyebrow — credit as identifier, with rule marker */}
                        <div className="inline-flex items-center gap-3 mb-8">
                            <span aria-hidden="true" className="h-px w-8 bg-amber-300/70"></span>
                            <p className="text-amber-200 text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                                Creator of the Human Systems Framework
                            </p>
                        </div>

                        {/* Headline — editorial serif italic accent, no forced break */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[1.05] tracking-tight">
                            Master Your{' '}
                            <span className="font-serif italic font-normal text-white">Own Mind</span>
                        </h1>

                        {/* Lead — tight, one role */}
                        <p className="text-xl md:text-2xl text-gray-100 mb-5 leading-snug max-w-2xl font-light">
                            Mental performance coaching for high-performing men.
                        </p>

                        {/* Body */}
                        <p className="text-base md:text-lg text-gray-300 mb-10 leading-relaxed max-w-2xl">
                            Habits, CBT, applied stoicism, and a practical method for talking back to the thoughts that keep you stuck. This is how men learn to think clearly, master their own emotions, build habits that hold, and stop getting pushed around by life.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-accent rounded-full hover:bg-amber-600 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-amber-900/20"
                            >
                                Book Your Consultation
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </a>
                            <a
                                href="#services"
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white border border-white/25 rounded-full hover:bg-white/10 transition-all"
                            >
                                View Services
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
