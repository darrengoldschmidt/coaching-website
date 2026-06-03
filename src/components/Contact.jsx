
import { MapPin, Clock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { fireMetaEvent } from '../utils/metaTracking';

const Contact = () => {
    const form = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus(null);

        if (!serviceId || !templateId || !publicKey) {
            setStatus('CONFIG');
            setIsSubmitting(false);
            return;
        }

        // Capture form values BEFORE EmailJS resets the form
        const formData = new FormData(form.current);
        const userName = formData.get('user_name');
        const userEmail = formData.get('user_email');

        emailjs.sendForm(serviceId, templateId, form.current, publicKey)
            .then((result) => {
                console.log(result.text);
                setStatus('SUCCESS');
                form.current.reset();

                // Fire Meta Lead event (browser Pixel + server CAPI mirror, shared event_id)
                const nameParts = String(userName || '').trim().split(/\s+/);
                fireMetaEvent({
                    eventName: 'Lead',
                    userData: {
                        em: userEmail,
                        fn: nameParts[0],
                        ln: nameParts.length > 1 ? nameParts.slice(1).join(' ') : undefined,
                    },
                });
            }, (error) => {
                console.log(error.text);
                setStatus('FAILED');
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    return (
        <section id="contact" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-4">
                            Get in Touch
                        </p>
                        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
                            Book a Consultation
                        </h3>
                        <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                            If you want mental training that goes beyond motivation, let's talk. The first call is free so we can see if it's a fit.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="bg-white p-3 rounded-lg shadow-md text-primary mr-5">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-1">Location</h4>
                                    <p className="text-gray-600">Running Remote Sessions via Zoom</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-white p-3 rounded-lg shadow-md text-primary mr-5">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-1">Availability (Eastern Time, ET)</h4>
                                    <p className="text-gray-600">Sunday to Thursday: Sessions available until 2:00 PM ET</p>
                                    <p className="text-gray-600">Friday to Saturday: Closed</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-white p-3 rounded-lg shadow-md text-primary mr-5">
                                    <Calendar size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-1">Sessions</h4>
                                    <p className="text-gray-600">Strictly confidential 1-on-1 coaching.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl shadow-xl p-8 md:p-12 hover:shadow-2xl transition-shadow"
                    >
                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="user_name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                                    <input required type="text" name="user_name" id="user_name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Your Name" />
                                </div>
                                <div>
                                    <label htmlFor="user_email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input required type="email" name="user_email" id="user_email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="email@example.com" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                <select name="subject" id="subject" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white">
                                    <option>General Inquiry</option>
                                    <option>Booking a Consultation</option>
                                    <option>Mental Performance Coaching</option>
                                    <option>The Human Systems Framework</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea required name="message" id="message" rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="How can I help you?"></textarea>
                            </div>

                            <button disabled={isSubmitting} type="submit" className={`w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-blue-900 transition-colors shadow-lg transform hover:-translate-y-0.5 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}>
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                            {status === 'SUCCESS' && <p className="text-green-600 text-center mt-4">Message sent successfully!</p>}
                            {status === 'FAILED' && <p className="text-red-600 text-center mt-4">Failed to send message. Please try again.</p>}
                            {status === 'CONFIG' && (
                                <p className="text-amber-700 text-center mt-4 text-sm">
                                    Contact form is not configured (missing EmailJS env vars). See <code className="text-xs bg-amber-50 px-1 rounded">docs/DEVELOPER-HANDBOOK.md</code> and <code className="text-xs bg-amber-50 px-1 rounded">.env.example</code>.
                                </p>
                            )}
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
