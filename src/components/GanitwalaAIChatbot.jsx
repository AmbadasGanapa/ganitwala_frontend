import { useEffect, useMemo, useState } from 'react';
import { Bot, X } from 'lucide-react';

const RULES = [
    {
        keywords: ['course', 'courses', 'program', 'jee', 'neet', 'batch', 'class'],
        answer:
            'We offer exam-focused programs for JEE, NEET, and board preparation. Open the Courses section to see details, fees, and duration.',
    },
    {
        keywords: ['fee', 'fees', 'price', 'cost', 'payment'],
        answer:
            'Course fees depend on the selected program and duration. Please check the course card on the website or contact counseling for exact pricing.',
    },
    {
        keywords: ['admission', 'admissions', 'enroll', 'enrollment', 'join', 'register'],
        answer:
            'Admissions are open. You can click "Start Your Journey" on the homepage to register and complete the enrollment process.',
    },
    {
        keywords: ['demo', 'trial', 'sample class'],
        answer:
            'You can request a demo or counseling call through WhatsApp. Our team will guide you to the best batch.',
    },
    {
        keywords: ['timing', 'schedule', 'time', 'hours'],
        answer:
            'Batch timings vary by course and level. Share your class and exam target with our team to get the available time slots.',
    },
    {
        keywords: ['location', 'address', 'offline', 'center', 'contact'],
        answer:
            'For center location and offline class details, please use the Contact section or ping us on WhatsApp for quick navigation support.',
    },
    {
        keywords: ['hello', 'hi', 'hey'],
        answer:
            'Hello. I am Ganitwala.AI. I can help with courses, fees, admissions, and schedules.',
    },
];

const COMMANDS = ['Courses', 'Fees', 'Admissions', 'Timings', 'Contact'];

const BOT_WELCOME = {
    role: 'bot',
    text: 'Hello. I am Ganitwala.ai. Click a command or ask me about courses, fees, admissions, or schedule.',
};

const getBotReply = (message) => {
    const normalized = message.toLowerCase().trim();
    if (!normalized) {
        return 'Please type your question so I can help.';
    }

    const match = RULES.find((rule) => rule.keywords.some((keyword) => normalized.includes(keyword)));
    if (match) {
        return match.answer;
    }

    return 'I can currently answer course, fee, admission, and timing questions. Please rephrase your question in those areas.';
};

const GanitwalaAIChatbot = () => {
    const storageKey = useMemo(() => {
        const refreshToken = localStorage.getItem('refresh_token');
        const accessToken = localStorage.getItem('access_token');
        const identity = refreshToken || accessToken || 'guest';
        return `ganitwala_ai_chat_${identity.slice(-24)}`;
    }, []);
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState(() => {
        try {
            const stored = localStorage.getItem(storageKey);
            if (!stored) return [BOT_WELCOME];
            const parsed = JSON.parse(stored);
            return Array.isArray(parsed) && parsed.length > 0 ? parsed : [BOT_WELCOME];
        } catch {
            return [BOT_WELCOME];
        }
    });

    const canSend = useMemo(() => input.trim().length > 0, [input]);

    const sendMessage = (text) => {
        const userText = text.trim();
        if (!userText) return;

        const botReply = getBotReply(userText);
        setMessages((prev) => [...prev, { role: 'user', text: userText }, { role: 'bot', text: botReply }]);
        setInput('');
    };

    const onSubmit = (event) => {
        event.preventDefault();
        sendMessage(input);
    };

    const clearChat = () => {
        setMessages([BOT_WELCOME]);
    };

    useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(messages));
    }, [messages, storageKey]);

    return (
        <>
            {isOpen && (
                <div className="fixed bottom-40 right-6 z-[65] flex w-[320px] max-h-[calc(100vh-9rem)] flex-col overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-[0_18px_45px_rgba(255,214,102,0.35)]">
                    <div className="flex items-start justify-between gap-2 rounded-t-2xl bg-indigo-700 px-4 py-3 text-white">
                        <div>
                            <h3 className="text-sm font-bold">Ganitwala.AI</h3>
                            <p className="text-xs text-indigo-100">Rule-based assistant</p>
                        </div>
                        <button
                            type="button"
                            onClick={clearChat}
                            className="rounded-md border border-white/40 bg-white/15 px-2 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
                        >
                            Clear
                        </button>
                    </div>

                    <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3">
                        {messages.map((message, index) => (
                            <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                                        message.role === 'user' ? 'bg-indigo-700 text-white' : 'bg-gray-100 text-gray-800'
                                    }`}
                                >
                                    {message.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="shrink-0 px-3 pb-2">
                        <div className="mb-2">
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-gray-500">Commands</p>
                            <div className="flex flex-wrap gap-2">
                                {COMMANDS.map((command) => (
                                    <button
                                        key={command}
                                        type="button"
                                        onClick={() => sendMessage(command)}
                                        className="rounded-full border border-gray-300 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                                    >
                                        {command}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <form onSubmit={onSubmit} className="flex shrink-0 gap-2 border-t border-gray-100 p-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Ask Ganitwala.AI..."
                            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                        <button
                            type="submit"
                            disabled={!canSend}
                            className="rounded-lg bg-indigo-700 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-indigo-300"
                        >
                            Send
                        </button>
                    </form>
                </div>
            )}

            <div className="group fixed bottom-24 right-6 z-[64]">
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label="Open Ganitwala AI chatbot"
                    className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/90 bg-indigo-700 text-white shadow-[0_10px_30px_rgba(255,214,102,0.55)] transition-transform hover:scale-105 hover:bg-indigo-800"
                >
                    {isOpen ? <X size={22} /> : <Bot size={22} />}
                </button>
                <span className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-xs font-semibold text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
                    Ganitwala.ai
                </span>
            </div>
        </>
    );
};

export default GanitwalaAIChatbot;
