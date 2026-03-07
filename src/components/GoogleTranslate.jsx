import { useEffect } from 'react';

const GoogleTranslate = () => {
    useEffect(() => {
        const applyTranslateUiFixes = () => {
            const bannerFrame = document.querySelector('iframe.goog-te-banner-frame');
            if (bannerFrame) {
                bannerFrame.style.display = 'none';
            }
            if (document.body) {
                document.body.style.top = '0px';
            }
        };
        const intervalId = setInterval(applyTranslateUiFixes, 500);

        window.googleTranslateElementInit = () => {
            if (!window.google?.translate?.TranslateElement) return;

            new window.google.translate.TranslateElement(
                {
                    pageLanguage: 'en',
                    includedLanguages: 'en,mr',
                    autoDisplay: false,
                    layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
                },
                'google_translate_element',
            );
            applyTranslateUiFixes();
        };

        if (window.google?.translate?.TranslateElement) {
            window.googleTranslateElementInit();
            return () => clearInterval(intervalId);
        }

        const existingScript = document.querySelector('script[src*="translate_a/element.js"]');
        if (existingScript) return () => clearInterval(intervalId);

        const script = document.createElement('script');
        script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.body.appendChild(script);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="rounded-xl border border-gray-700 bg-gray-800/70 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-300">Translate</p>
            <div id="google_translate_element" className="min-h-8 text-sm" />
            <p className="mt-2 text-xs text-gray-400">English <span className="px-1">|</span> Marathi</p>
        </div>
    );
};

export default GoogleTranslate;
