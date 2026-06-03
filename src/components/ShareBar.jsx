import React, { useState, useEffect } from 'react';
import { Link as LinkIcon, Mail, MessageCircle, Check } from 'lucide-react';

const ShareBar = ({ title }) => {
    const [copied, setCopied] = useState(false);
    const [currentUrl, setCurrentUrl] = useState('');

    useEffect(() => {
        setCurrentUrl(window.location.href);
    }, []);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(currentUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch (err) {
            console.error('Failed to copy: ', err);
            // Fallback for older browsers or if API fails
            const textArea = document.createElement('textarea');
            textArea.value = currentUrl;
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
            } catch (copyErr) {
                console.error('Fallback copy failed: ', copyErr);
            }
            document.body.removeChild(textArea);
        }
    };

    const shareData = {
        email: {
            subject: 'Thought you’d like this',
            body: `I thought you might find this helpful:\n\n${title}\n${currentUrl}`,
        },
        whatsapp: {
            text: `${title} — ${currentUrl}`,
        }
    };

    const emailUrl = `mailto:?subject=${encodeURIComponent(shareData.email.subject)}&body=${encodeURIComponent(shareData.email.body)}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareData.whatsapp.text)}`;

    return (
        <div className="mt-16 py-8 border-t border-b border-gray-100/60">
            <div className="flex flex-col items-center text-center space-y-6">
                <div className="space-y-1">
                    <h3 className="text-xl font-bold text-gray-900 font-sans">
                        Know someone who would benefit from this?
                    </h3>
                    <p className="text-sm text-gray-500 font-medium">
                        Share it with them.
                    </p>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                    {/* Copy Link Button */}
                    <button
                        onClick={handleCopy}
                        className="flex flex-col items-center gap-2 group transition-all"
                        aria-label="Copy link to clipboard"
                    >
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 text-gray-600 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                            {copied ? <Check className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-gray-900 transition-colors">
                            {copied ? 'Copied' : 'Link'}
                        </span>
                    </button>

                    {/* Email Button */}
                    <a
                        href={emailUrl}
                        className="flex flex-col items-center gap-2 group transition-all"
                        aria-label="Share via Email"
                    >
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 text-gray-600 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                            <Mail className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-gray-900 transition-colors">
                            Email
                        </span>
                    </a>

                    {/* WhatsApp Button */}
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center gap-2 group transition-all"
                        aria-label="Share via WhatsApp"
                    >
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 text-gray-600 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                            <MessageCircle className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-gray-900 transition-colors">
                            WhatsApp
                        </span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ShareBar;
