import { useMemo, useState } from 'react';
import axios from 'axios';
import {
    AtSign,
    Facebook,
    Globe,
    Instagram,
    Link2,
    Linkedin,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Play,
    Plus,
    Send,
    Sparkles,
    Twitter,
    Youtube,
} from 'lucide-react';
import contactHeroImage from '../assets/contact-us.jpg';

const API_BASE = 'http://127.0.0.1:8000/api';

const Contact = () => {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState(null);
    const [openFaq, setOpenFaq] = useState(0);
    const fieldClass =
        'w-full rounded-xl border border-slate-300 bg-white/95 px-4 py-3 text-sm text-slate-800 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] outline-none transition placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100';

    const socialLinks = useMemo(
        () => [
            { label: 'Website', href: 'https://ganitwala.com', icon: Globe, hint: 'Official portal', tone: 'from-cyan-500 to-sky-500' },
            { label: 'Gmail', href: 'mailto:ag.contact.personal@gmail.com', icon: Mail, hint: 'Email support', tone: 'from-rose-500 to-pink-500' },
            { label: 'Contact No.', href: 'tel:+919172717667', icon: Phone, hint: 'Direct call', tone: 'from-emerald-500 to-teal-500' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ganitwala/', icon: Linkedin, hint: 'Career network', tone: 'from-blue-600 to-indigo-600' },
            { label: 'Facebook', href: 'https://www.facebook.com/ganitwalaacademy/', icon: Facebook, hint: 'Daily updates', tone: 'from-blue-500 to-blue-700' },
            { label: 'Business WhatsApp', href: 'https://wa.me/919172717667', icon: MessageCircle, hint: 'Fast replies', tone: 'from-emerald-500 to-green-600' },
            { label: 'Instagram', href: 'https://www.instagram.com/ganitwala/?hl=en', icon: Instagram, hint: 'Campus moments', tone: 'from-fuchsia-500 to-orange-500' },
            { label: 'X (Twitter)', href: 'https://x.com/ganitwala', icon: Twitter, hint: 'Announcements', tone: 'from-slate-700 to-slate-900' },
            { label: 'YouTube', href: 'https://www.youtube.com/channel/UCyC5kvXdS9a-CE9ZBLZBfhg', icon: Youtube, hint: 'Video lectures', tone: 'from-red-500 to-rose-600' },
            { label: 'Telegram', href: 'https://t.me/ganitwala', icon: Send, hint: 'Community', tone: 'from-sky-500 to-blue-600' },
            { label: 'Threads', href: 'https://www.threads.com/@ganitwala', icon: AtSign, hint: 'Quick posts', tone: 'from-violet-500 to-purple-600' },
            { label: 'Play Store App', href: 'https://play.google.com/store/apps/details?id=com.edukitapp.ganitwalaacademy&pcampaignid=web_share', icon: Play, hint: 'Learn on the go', tone: 'from-amber-500 to-orange-600' },
            { label: 'Linktree', href: 'https://linktr.ee/ganitwala', icon: Link2, hint: 'All links in one', tone: 'from-lime-500 to-green-600' },
        ],
        []
    );

    const branches = useMemo(
        () => [
            {
                name: 'Main Office',
                address: 'Main Office: 18.9742662, 76.3737278 (Sirsala, Maharashtra)',
                mapSrc: 'https://www.google.com/maps?q=18.9742662,76.3737278&output=embed',
            },
            {
                name: 'Ganitwala Kids School',
                address: 'X9HF+3HH, Parli Vaijanath-Beed Hwy, Sirsala, Maharashtra 431128',
                mapSrc: 'https://www.google.com/maps?q=X9HF%2B3HH%2C%20Parli%20Vaijanath-Beed%20Hwy%2C%20Sirsala%2C%20Maharashtra%20431128&output=embed',
            },
            {
                name: 'Pune Regional Office',
                address: 'FR5R+78H Parvati Complex, Shilptara Housing Society, Janaki Nagar, Raghav Nagar, Ambegaon Budruk, Pune, Maharashtra 411046',
                mapSrc: 'https://www.google.com/maps?q=FR5R%2B78H%20Parvati%20Complex%2C%20Shilptara%20Housing%20Society%2C%20Janaki%20Nagar%2C%20Raghav%20Nagar%2C%20Ambegaon%20Budruk%2C%20Pune%2C%20Maharashtra%20411046&output=embed',
            },
        ],
        []
    );

    const faqs = useMemo(
        () => [
            {
                q: 'How quickly do you respond to enquiries?',
                a: 'We usually respond within 2-6 business hours on working days. For urgent support, WhatsApp and phone are the fastest channels.',
            },
            {
                q: 'Can I book counselling before admission?',
                a: 'Yes. You can share your academic profile in the message form and our team will schedule a counselling call or in-person session.',
            },
            {
                q: 'Do you provide online and offline support?',
                a: 'Yes. Depending on the program, we provide classroom sessions, online follow-ups, and digital practice resources.',
            },
            {
                q: 'Which details should I include in my message?',
                a: 'Add class level, target exam, preferred mode (online/offline), and your timeline. This helps us suggest the right next step quickly.',
            },
            {
                q: 'Can I visit the campus before final admission?',
                a: 'Yes. You can schedule a campus visit to understand the environment, teaching style, and available programs before confirmation.',
            },
            {
                q: 'Do you support board-specific preparation (SSC/CBSE/ICSE)?',
                a: 'Yes. Our counselling and course mapping can be aligned with SSC, CBSE, and ICSE pathways based on student goals.',
            },
            {
                q: 'Is there support for competitive exams along with school studies?',
                a: 'Yes. We provide blended planning where students can balance school curriculum with competitive exam preparation.',
            },
            {
                q: 'Can parents request a progress review meeting?',
                a: 'Absolutely. Parents can request periodic review calls/meetings for performance, attendance, and strategy updates.',
            },
        ],
        []
    );

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus(null);
        setSubmitting(true);
        try {
            await axios.post(`${API_BASE}/contact/`, form);
            setStatus({ type: 'success', message: 'Thanks! We will get back to you soon.' });
            setForm({ name: '', email: '', phone: '', subject: '', message: '' });
        } catch (error) {
            console.error('Contact form failed:', error);
            setStatus({ type: 'error', message: 'Oops! Something went wrong. Please try again in a moment.' });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="relative min-h-screen overflow-hidden bg-[linear-gradient(145deg,#dff2ff_0%,#e9ecff_36%,#f8eefe_72%,#fff5e7_100%)] px-6 py-12 md:px-12">
            <style>{`
                @keyframes floatY {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes fadeRise {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes softGlow {
                    0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.22); }
                    50% { box-shadow: 0 0 0 14px rgba(99,102,241,0); }
                }
            `}</style>

            <div className="pointer-events-none absolute -left-16 top-6 h-40 w-40 rounded-full bg-sky-200/60 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 top-16 h-56 w-56 rounded-full bg-indigo-200/50 blur-3xl" />
            <div className="pointer-events-none absolute bottom-10 left-1/3 h-44 w-44 rounded-full bg-fuchsia-100/60 blur-3xl" />

            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-[2rem] border border-indigo-100 bg-[linear-gradient(135deg,#ffffff_0%,#eef4ff_45%,#f8f0ff_100%)] p-6 shadow-[0_30px_80px_-46px_rgba(30,64,175,0.5)] backdrop-blur md:p-10">
                    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                        <div className="relative mx-auto w-full max-w-xl">
                            <div className="absolute -left-10 top-2 h-28 w-28 rounded-full bg-indigo-200/60 blur-xl" />
                            <div className="absolute -right-6 top-6 h-20 w-20 rounded-full bg-sky-200/70 blur-lg" />
                            <div className="absolute -left-3 bottom-2 h-16 w-16 rounded-full bg-violet-200/70 blur-lg" />
                            <div className="relative z-10 overflow-hidden rounded-[2rem] border border-indigo-200 bg-white shadow-[0_24px_70px_-40px_rgba(79,70,229,0.6)]" style={{ animation: 'floatY 4.5s ease-in-out infinite' }}>
                                <img
                                    src={contactHeroImage}
                                    alt="Contact support illustration"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-indigo-700">
                                <Sparkles size={14} /> Contact Us
                            </span>
                            <h1 className="mt-4 text-4xl font-black leading-tight text-slate-900 md:text-5xl">
                                Let us connect and solve your learning needs.
                            </h1>
                            <p className="mt-4 max-w-xl text-slate-600 md:text-lg">
                                Reach out for admissions, counselling, classroom details, or partnership opportunities. Our team will guide you with clarity and speed.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <a href="tel:+919172717667" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 px-5 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-14px_rgba(79,70,229,0.7)] transition hover:-translate-y-0.5">
                                    <Phone size={15} /> Call Now
                                </a>
                                <a href="https://wa.me/919172717667" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-700">
                                    <MessageCircle size={15} /> WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="rounded-3xl border border-indigo-100 bg-[linear-gradient(140deg,#ffffff_0%,#edf6ff_60%,#eef0ff_100%)] p-6 shadow-[0_24px_60px_-45px_rgba(79,70,229,0.55)] backdrop-blur md:p-8">
                        <h2 className="mb-6 text-2xl font-black text-slate-900">Send a Message</h2>
                        <form onSubmit={handleSubmit} className="grid gap-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <label className="block">
                                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Full Name</span>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Your full name"
                                        required
                                        className={fieldClass}
                                    />
                                </label>
                                <label className="block">
                                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Email Address</span>
                                    <input
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="Your email"
                                        required
                                        className={fieldClass}
                                    />
                                </label>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2">
                                <label className="block">
                                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Phone Number</span>
                                    <input
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                        placeholder="Phone number (optional)"
                                        className={fieldClass}
                                    />
                                </label>
                                <label className="block">
                                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Subject</span>
                                    <input
                                        name="subject"
                                        value={form.subject}
                                        onChange={handleChange}
                                        placeholder="Subject (optional)"
                                        className={fieldClass}
                                    />
                                </label>
                            </div>
                            <label className="block">
                                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">Message</span>
                                <textarea
                                    name="message"
                                    rows="6"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Tell us what you are looking for..."
                                    required
                                    className={fieldClass}
                                />
                            </label>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-700 hover:to-sky-600 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {submitting ? 'Sending...' : 'Send Message'}
                            </button>
                            {status && (
                                <div className={`rounded-xl px-4 py-3 text-sm font-semibold ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                                    {status.message}
                                </div>
                            )}
                        </form>
                    </div>

                    <div className="rounded-3xl border border-indigo-100 bg-[linear-gradient(145deg,#ffffff_0%,#f2f7ff_55%,#f4eeff_100%)] p-6 shadow-[0_24px_60px_-45px_rgba(79,70,229,0.55)] backdrop-blur md:p-8">
                        <h2 className="text-2xl font-black text-slate-900">Social Connect</h2>
                        <p className="mt-2 text-sm text-slate-600">Interactive quick links for all channels.</p>
                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {socialLinks.map((link, index) => {
                                const Icon = link.icon;
                                return (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_18px_30px_-20px_rgba(79,70,229,0.6)]"
                                        style={{ animation: 'fadeRise 0.45s ease both', animationDelay: `${index * 45}ms` }}
                                    >
                                        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${link.tone}`} />
                                        <div className="flex items-center gap-3">
                                            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white ${link.tone}`}>
                                                <Icon size={18} />
                                            </span>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">{link.label}</p>
                                                <p className="text-xs text-slate-500">{link.hint}</p>
                                            </div>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="mt-12">
                    <div className="mb-5 flex items-center gap-2 text-indigo-700">
                        <MapPin size={18} />
                        <h2 className="text-2xl font-black text-slate-900">Visit Our Branches</h2>
                    </div>
                    <div className="grid gap-6 lg:grid-cols-3">
                        {branches.map((branch, index) => (
                            <div
                                key={branch.name}
                                className="overflow-hidden rounded-3xl border border-indigo-100 bg-[linear-gradient(150deg,#ffffff_0%,#eef6ff_70%,#f4f0ff_100%)] shadow-[0_20px_55px_-40px_rgba(30,58,138,0.45)]"
                                style={{ animation: 'fadeRise 0.5s ease both', animationDelay: `${index * 70}ms` }}
                            >
                                <div className="p-5">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Branch</p>
                                    <h3 className="mt-1 text-lg font-bold text-slate-900">{branch.name}</h3>
                                    <p className="mt-2 text-sm text-slate-600">{branch.address}</p>
                                </div>
                                <iframe
                                    title={branch.name}
                                    src={branch.mapSrc}
                                    className="h-52 w-full border-0"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 rounded-3xl border border-indigo-100 bg-[linear-gradient(145deg,#f7fbff_0%,#eef1ff_50%,#fdf4ff_100%)] p-6 shadow-[0_24px_60px_-44px_rgba(79,70,229,0.55)] md:p-8">
                    <h2 className="text-2xl font-black text-slate-900">FAQs</h2>
                    <p className="mt-2 text-sm text-slate-600">Quick answers to common contact and admission questions.</p>
                    <div className="mt-6 space-y-3">
                        {faqs.map((item, index) => (
                            <div key={item.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                                <div className="flex items-center justify-between gap-4 px-4 py-4">
                                    <span className="text-sm font-bold text-slate-900 md:text-base">{item.q}</span>
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq((prev) => (prev === index ? -1 : index))}
                                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 transition hover:bg-indigo-100"
                                        aria-label={openFaq === index ? 'Close answer' : 'Open answer'}
                                    >
                                        <Plus size={16} className={`transition-transform ${openFaq === index ? 'rotate-45' : ''}`} />
                                    </button>
                                </div>
                                <div className={`grid transition-all duration-300 ${openFaq === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                    <div className="overflow-hidden">
                                        <p className="border-t border-slate-100 px-4 py-4 text-sm text-slate-600">{item.a}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
