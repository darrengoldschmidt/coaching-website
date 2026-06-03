
import { motion } from 'framer-motion';
import { Search, MessageSquare, Repeat, ClipboardCheck } from 'lucide-react';

const services = [
    {
        title: "Diagnose the Loop",
        description: "Find what you're actually reacting to. Most emotional reactions look like one thing and turn out to be another. We work backward from the reaction to the real driver.",
        icon: Search,
    },
    {
        title: "Train the Response",
        description: "Build a toolbox for talking back to the thoughts and emotions that keep you stuck. Reframing, counter-emotion, humor, accurate self-talk. Tools you use in the moment.",
        icon: MessageSquare,
    },
    {
        title: "Install the Habit",
        description: "Translate insight into automatic behavior. Mental rehearsal, schedule design, and the structures that keep the new pattern running when motivation drops.",
        icon: Repeat,
    },
    {
        title: "Accurate Self-Accounting",
        description: "Acknowledge the rep, bank the proof, and build the inner evidence that holds the next habit in place. Most men dismiss their own work and call it humility. It isn't. It kills habits before they install.",
        icon: ClipboardCheck,
    },
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-4">
                        The Four Pillars
                    </p>
                    <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight tracking-tight">
                        How the work <span className="text-accent font-serif italic font-normal">gets done</span>.
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        One training system. Four pillars. Each one builds on the last.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-accent relative group"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <service.icon size={64} className="text-primary" />
                            </div>
                            <div className="mb-6 inline-flex items-center justify-center p-3 bg-blue-50 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <service.icon size={32} />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
                            <p className="text-gray-600 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-primary rounded-full hover:bg-blue-900 transition-all shadow-md hover:shadow-lg"
                    >
                        Book a Consultation
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Services;
