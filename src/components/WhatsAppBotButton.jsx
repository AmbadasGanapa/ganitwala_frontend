const WHATSAPP_NUMBER = '919172717667';
const WHATSAPP_MESSAGE = encodeURIComponent(
    'Hello Ganitwala Team, I need help ..!'
);

const WhatsAppBotButton = () => {
    return (
        <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-6 right-6 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/90 bg-white p-[3px] shadow-xl transition-transform hover:scale-105"
        >
            <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-[#25D366] text-white">
                <svg viewBox="0 0 32 32" className="h-9 w-9 fill-current" aria-hidden="true">
                    <path d="M19.11 17.23c-.27-.14-1.59-.79-1.84-.88-.25-.09-.43-.14-.62.14-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.14-1.12-.41-2.14-1.32-.79-.7-1.33-1.56-1.49-1.82-.16-.27-.02-.41.12-.55.12-.12.27-.31.41-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.62-1.49-.84-2.04-.22-.53-.44-.46-.62-.47h-.53c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27 0 1.34.98 2.63 1.11 2.81.14.18 1.91 2.92 4.64 4.09.65.28 1.16.45 1.56.57.66.21 1.27.18 1.75.11.53-.08 1.59-.65 1.82-1.27.23-.63.23-1.16.16-1.27-.07-.11-.25-.18-.52-.32zM16.04 27.2h-.01c-1.92 0-3.8-.52-5.43-1.5l-.39-.23-4.03 1.06 1.08-3.92-.25-.4a11.16 11.16 0 0 1-1.71-5.93c0-6.16 5.01-11.17 11.17-11.17 2.99 0 5.79 1.16 7.9 3.27 2.11 2.11 3.27 4.91 3.26 7.9-.01 6.16-5.02 11.16-11.18 11.16zm9.5-20.66A13.34 13.34 0 0 0 16.1 2.6C8.75 2.6 2.77 8.58 2.76 15.94c0 2.35.61 4.65 1.78 6.67L2.65 29.4l6.96-1.83a13.3 13.3 0 0 0 6.48 1.65h.01c7.35 0 13.33-5.98 13.34-13.34 0-3.56-1.39-6.91-3.9-9.42z" />
                </svg>
            </span>
        </a>
    );
};

export default WhatsAppBotButton;
