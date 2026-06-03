import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const Layout = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();
    const isHome = router.pathname === '/';

    const handleNavClick = (href, e) => {
        setIsMenuOpen(false);
        if (href.startsWith('#')) {
            e.preventDefault();
            const elementId = href.substring(1);
            if (isHome) {
                // If on home, smooth scroll
                const element = document.getElementById(elementId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // If not on home, navigate to home then scroll (simple hash nav)
                router.push(`/${href}`);
            }
        }
    };

    const navLinks = [
        { name: 'Home', href: '#home', isAnchor: true },
        { name: 'The Framework', href: '/human-systems-framework', isAnchor: false },
        { name: 'Articles', href: '/articles', isAnchor: false },
        { name: 'Work With Me', href: '/work-with-me', isAnchor: false },
        { name: 'The Pillars', href: '#services', isAnchor: true },
        { name: 'About', href: '#about', isAnchor: true },
        { name: 'Testimonials', href: '#testimonials', isAnchor: true },
        { name: 'Contact', href: '#contact', isAnchor: true },
    ];

    const footerLinks = [
        ...navLinks,
        { name: 'Terms & Clarity', href: '/coaching-terms', isAnchor: false },
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-white">
            {/* Navigation */}
            <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20 gap-x-4 lg:gap-x-8">
                        <div className="flex-shrink-0 flex items-center">
                            <Link href="/" onClick={() => window.scrollTo(0, 0)} className="text-xl xl:text-2xl font-bold text-primary tracking-tight whitespace-nowrap">
                                Michoel Goldschmidt
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex items-center space-x-3 xl:space-x-6">
                            {navLinks.map((link) => (
                                link.isAnchor ? (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={(e) => handleNavClick(link.href, e)}
                                        className="text-gray-600 hover:text-primary font-medium transition-colors duration-200 cursor-pointer lg:text-sm xl:text-base whitespace-nowrap"
                                    >
                                        {link.name}
                                    </a>
                                ) : (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="text-gray-600 hover:text-primary font-medium transition-colors duration-200 lg:text-sm xl:text-base whitespace-nowrap"
                                    >
                                        {link.name}
                                    </Link>
                                )
                            ))}
                            <a
                                href="#contact"
                                onClick={(e) => handleNavClick('#contact', e)}
                                className="bg-primary text-white lg:px-4 lg:py-1.5 xl:px-5 xl:py-2 rounded-full font-medium hover:bg-blue-900 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 lg:text-sm xl:text-base whitespace-nowrap"
                            >
                                Book Consultation
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="lg:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-gray-600 hover:text-primary focus:outline-none"
                            >
                                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-lg">
                            {navLinks.map((link) => (
                                link.isAnchor ? (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={(e) => handleNavClick(link.href, e)}
                                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 cursor-pointer"
                                    >
                                        {link.name}
                                    </a>
                                ) : (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                                    >
                                        {link.name}
                                    </Link>
                                )
                            ))}
                            <a
                                href="#contact"
                                onClick={(e) => handleNavClick('#contact', e)}
                                className="block px-3 py-2 mt-4 text-center rounded-md text-base font-medium bg-primary text-white hover:bg-blue-900"
                            >
                                Book Consultation
                            </a>
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-grow pt-20">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-primary text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4">Michoel Goldschmidt</h3>
                            <p className="text-gray-300">
                                Mental Performance Coach for High-Performing Men. Creator of the Human Systems Framework.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                {footerLinks.map((link) => (
                                    <li key={link.name}>
                                        {link.isAnchor ? (
                                            <a
                                                href={link.href}
                                                onClick={(e) => handleNavClick(link.href, e)}
                                                className="text-gray-300 hover:text-white transition-colors cursor-pointer"
                                            >
                                                {link.name}
                                            </a>
                                        ) : (
                                            <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                                                {link.name}
                                            </Link>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Contact</h4>
                            <p className="text-gray-300">Running Remote Sessions via Zoom</p>
                        </div>
                    </div>
                    <div className="border-t border-blue-800 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; {new Date().getFullYear()} Michoel Goldschmidt. All rights reserved.</p>
                        <p className="text-sm mt-2">&copy; RELY ON GOD LLC</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
