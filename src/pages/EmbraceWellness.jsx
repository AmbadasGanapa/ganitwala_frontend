import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    Brain,
    CalendarCheck2,
    CheckCircle2,
    Clock3,
    HeartHandshake,
    HeartPulse,
    MessagesSquare,
    ShieldCheck,
    Sparkles,
    Star,
    Video,
    X,
} from 'lucide-react';

const services = [
    {
        key: 'EMBRACE_WELLNESS',
        title: 'Embrace Wellness',
        description: 'A holistic center dedicated to psychological, emotional, and overall well-being.',
        icon: HeartHandshake,
        gradient: 'from-cyan-500 via-sky-500 to-blue-600',
        bg: 'from-cyan-50 to-blue-50',
    },
    {
        key: 'DEPRESSION_LONELINESS',
        title: 'Depression and Loneliness Support Service',
        description: 'Compassionate counselling to reduce isolation and restore emotional stability.',
        icon: HeartPulse,
        gradient: 'from-blue-600 via-indigo-600 to-violet-700',
        bg: 'from-blue-50 to-indigo-50',
    },
    {
        key: 'BREAKUP_SUPPORT',
        title: 'Healing Hearts: Breakup Support Service',
        description: 'Structured support to rebuild confidence and process emotional pain.',
        icon: MessagesSquare,
        gradient: 'from-fuchsia-500 via-pink-500 to-rose-600',
        bg: 'from-pink-50 to-rose-50',
    },
    {
        key: 'SUICIDE_PREVENTION',
        title: 'Suicide Prevention and Support Service',
        description: 'Safe, urgent, and empathetic intervention support for critical emotional distress.',
        icon: ShieldCheck,
        gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
        bg: 'from-emerald-50 to-cyan-50',
    },
    {
        key: 'EXAM_STRESS',
        title: 'Exam Stress & Anxiety Relief Service',
        description: 'Practical tools and therapy support to improve calmness and exam performance.',
        icon: Brain,
        gradient: 'from-amber-500 via-orange-500 to-red-500',
        bg: 'from-amber-50 to-orange-50',
    },
];

const flowSteps = [
    'Book Appointment',
    'Pick Time Slot',
    'First Consultation',
    'Follow-Up Sessions',
];

const testimonials = [
    {
        quote: "I battled depression, but Deepak sir's therapy sessions became my guiding light. Grateful doesn't begin to cover it! Thanks to his expertise, I've reclaimed my life. Highly recommend for anyone seeking support and understanding. Thank you, Deepak sir!",
        author: 'Ms Rucha Maske',
    },
    {
        quote: "Deepak sir's exam stress and anxiety relief service made a significant impact on my well-being. His personalized approach and practical strategies transformed my experience. Grateful for the support and highly recommend!",
        author: 'Ms Siddhi Agashe',
    },
    {
        quote: "Deepak sir's Breakup Support Service has been invaluable in my healing journey. Empathetic guidance, personalized insights, and genuine support. Highly recommend for anyone navigating a breakup. Thank you, Deepak sir!",
        author: 'Mr. Ajinkya Moghe',
    },
    {
        quote: "Deepak sir was my lifeline when I battled suicidal thoughts. Introduced by a friend, Sir's compassion & 24/7 helpline provided immediate support. Grateful for life. Thanks Sir!",
        author: 'Ms. Shruti Mane',
    },
];

const fallbackSlots = [
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '12:30',
    '13:00',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30',
    '18:00',
    '18:30',
];

const todayISO = () => new Date().toISOString().slice(0, 10);
const formatSlotLabel = (value) => {
    const [h, m] = value.split(':').map(Number);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
};

const initialForm = {
    full_name: '',
    email: '',
    phone_number: '',
    service_type: 'EMBRACE_WELLNESS',
    appointment_date: todayISO(),
    appointment_time: '',
    concern: '',
    consent_policy: false,
};

const EmbraceWellness = () => {
    const [form, setForm] = useState(initialForm);
    const [slots, setSlots] = useState([]);
    const [slotLoading, setSlotLoading] = useState(false);
    const [slotError, setSlotError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [showReviewPopup, setShowReviewPopup] = useState(false);

    const activeService = useMemo(
        () => services.find((item) => item.key === form.service_type) || services[0],
        [form.service_type],
    );

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        const fetchSlots = async () => {
            setSlotLoading(true);
            setSlotError('');
            try {
                const response = await axios.get('http://127.0.0.1:8000/api/wellness/availability/', {
                    params: { date: form.appointment_date },
                });
                setSlots(response.data?.slots || []);
            } catch {
                setSlotError('Live slot service unavailable. Showing default slots.');
                setSlots(fallbackSlots.map((time) => ({ time, is_available: true })));
            } finally {
                setSlotLoading(false);
            }
        };

        fetchSlots();
    }, [form.appointment_date]);

    const onChange = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
            ...(key === 'appointment_date' ? { appointment_time: '' } : {}),
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            await axios.post('http://127.0.0.1:8000/api/wellness/appointments/', form);
            setShowReviewPopup(true);
            setForm((prev) => ({
                ...initialForm,
                service_type: prev.service_type,
                appointment_date: todayISO(),
            }));
        } catch (submitError) {
            const data = submitError.response?.data;
            if (data && typeof data === 'object') {
                const message = Object.entries(data)
                    .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
                    .join(' ');
                setError(message || 'Unable to complete booking.');
            } else if (typeof data === 'string') {
                setError(data);
            } else if (!submitError.response) {
                setError('Unable to connect booking service. Please ensure backend is running on port 8000.');
            } else {
                setError('Unable to complete booking.');
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-indigo-50 text-slate-900">
            <AnimatePresence>
                {showReviewPopup && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 16, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 16, scale: 0.98 }}
                            className="w-full max-w-lg rounded-2xl border border-cyan-200 bg-white p-6 shadow-2xl"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-xl font-black text-slate-900">Request Submitted</p>
                                    <p className="mt-2 text-sm text-slate-700">
                                        Admin is reviewing your request. Once approved, you will receive an email with Google Meet link.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowReviewPopup(false)}
                                    className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                                >
                                    <X size={15} />
                                </button>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowReviewPopup(false)}
                                className="mt-5 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-bold text-white hover:bg-cyan-700"
                            >
                                OK
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <section className="relative overflow-hidden px-6 pb-20 pt-16 md:px-12">
                <div className="pointer-events-none absolute -left-10 top-10 h-56 w-56 rounded-full bg-cyan-200/50 blur-3xl" />
                <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-indigo-200/50 blur-3xl" />
                <div className="relative mx-auto max-w-7xl">
                    <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-cyan-700"
                    >
                        <Sparkles size={14} /> Embrace Wellness
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-5 max-w-5xl text-4xl font-black leading-tight text-slate-900 md:text-6xl"
                    >
                        Introducing Ganitwala&apos;s Comprehensive Wellness Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-5 max-w-5xl text-lg italic text-slate-600"
                    >
                        &quot;Life doesn&apos;t make any sense without interdependence. We need each other and the sooner we learn that, the better for us all.&quot; - Erik Erikson
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="mt-5 max-w-4xl text-slate-700"
                    >
                        Embark on a transformative wellness journey with a holistic center dedicated to nurturing psychological and emotional growth with real support systems.
                    </motion.p>
                </div>
            </section>

            <section className="px-6 py-12 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-center text-4xl font-black">Our Services</h2>
                    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <motion.div
                                    key={service.key}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                    transition={{ delay: index * 0.06 }}
                                    whileHover={{ y: -6 }}
                                    className={`rounded-[26px] bg-gradient-to-r p-[1.5px] ${service.gradient}`}
                                >
                                    <div className={`h-full rounded-[25px] bg-gradient-to-b p-6 ${service.bg}`}>
                                        <div className={`inline-flex rounded-2xl bg-gradient-to-r p-3 text-white shadow-lg ${service.gradient}`}>
                                            <Icon size={18} />
                                        </div>
                                        <h3 className="mt-4 text-xl font-black text-slate-900">{service.title}</h3>
                                        <p className="mt-2 text-sm text-slate-700">{service.description}</p>
                                        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-bold text-amber-700">
                                            Rs. 249 for 45 min
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="px-6 py-14 md:px-12">
                <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
                    <h2 className="text-3xl font-black">How Your Therapy Journey Moves Forward</h2>
                    <p className="mt-2 text-slate-600">Simple process with clear movement from first contact to follow-up care.</p>
                    <div className="mt-8 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
                        {flowSteps.map((step, idx) => (
                            <div key={step} className="flex flex-1 items-center gap-3">
                                <motion.div
                                    initial={{ opacity: 0, x: -12 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 font-black text-white shadow-md"
                                >
                                    {idx + 1}
                                </motion.div>
                                <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                                    <p className="truncate text-sm font-bold text-slate-800">{step}</p>
                                </div>
                                {idx < flowSteps.length - 1 && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -8 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.12 + 0.1 }}
                                        className="hidden text-cyan-600 lg:block"
                                    >
                                        <ArrowRight size={20} />
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-12 md:px-12">
                <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
                    <p className="text-xs font-bold uppercase tracking-widest text-cyan-700">About Our Chief Expert</p>
                    <h3 className="mt-2 text-3xl font-black">Mr. Deepak Sonwane</h3>
                    <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-indigo-700">
                        IITian | COEPian | Counsellor | Product Manager | Full Stack Developer | Business Analyst | Agriculturalist
                    </p>
                    <p className="mt-4 text-slate-700">
                        Step into a realm of mental well-being guided by a dedicated expert with over three years of rich experience. He blends psychotherapy and assessments to provide a safe and practical path to healing and growth.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3 text-sm">
                        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-cyan-700"><CheckCircle2 size={14} /> Personalized Therapy Plan</span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-indigo-700"><Clock3 size={14} /> Consistent Follow-Ups</span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-emerald-700"><Video size={14} /> Live Session Support</span>
                    </div>
                </div>
            </section>

            <section className="px-6 py-14 md:px-12">
                <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
                    <h2 className="text-3xl font-black">Book Appointment</h2>
                    <p className="mt-2 text-sm text-slate-600">Each session is chargeable at Rs. 249 for 45 min.</p>

                    {error && <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
                    {slotError && <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">{slotError}</div>}

                    <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
                        <input
                            className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                            placeholder="Full Name*"
                            value={form.full_name}
                            onChange={(e) => onChange('full_name', e.target.value)}
                            required
                        />
                        <input
                            type="email"
                            className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                            placeholder="Email*"
                            value={form.email}
                            onChange={(e) => onChange('email', e.target.value)}
                            required
                        />
                        <input
                            className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                            placeholder="Phone Number* (e.g. +919876543210)"
                            value={form.phone_number}
                            onChange={(e) => onChange('phone_number', e.target.value)}
                            pattern="^\+?[1-9]\d{7,14}$"
                            required
                        />
                        <select
                            className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                            value={form.service_type}
                            onChange={(e) => onChange('service_type', e.target.value)}
                        >
                            {services.map((service) => (
                                <option key={service.key} value={service.key}>{service.title}</option>
                            ))}
                        </select>
                        <input
                            type="date"
                            min={todayISO()}
                            className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                            value={form.appointment_date}
                            onChange={(e) => onChange('appointment_date', e.target.value)}
                            required
                        />
                        <div className="rounded-xl border border-slate-300 bg-white px-4 py-3">
                            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
                                <Clock3 size={14} /> Available Time Slots
                            </p>
                            <div className="flex max-h-36 flex-wrap gap-2 overflow-y-auto">
                                {slotLoading && <span className="text-xs text-slate-500">Loading slots...</span>}
                                {!slotLoading && slots.map((slot) => (
                                    <button
                                        key={slot.time}
                                        type="button"
                                        disabled={!slot.is_available}
                                        onClick={() => onChange('appointment_time', slot.time)}
                                        className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
                                            form.appointment_time === slot.time
                                                ? 'border-cyan-500 bg-cyan-500 text-white'
                                                : slot.is_available
                                                    ? 'border-slate-300 bg-slate-50 text-slate-700 hover:border-cyan-400'
                                                    : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                                        }`}
                                    >
                                        {formatSlotLabel(slot.time)}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <textarea
                            rows={4}
                            className="md:col-span-2 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                            placeholder="Share your concern (optional)"
                            value={form.concern}
                            onChange={(e) => onChange('concern', e.target.value)}
                        />
                        <label className="md:col-span-2 flex items-start gap-3 text-sm text-slate-700">
                            <input
                                type="checkbox"
                                checked={form.consent_policy}
                                onChange={(e) => onChange('consent_policy', e.target.checked)}
                                className="mt-0.5"
                                required
                            />
                            I have read terms and policies and agree to proceed.
                        </label>
                        <button
                            type="submit"
                            disabled={submitting || !form.appointment_time}
                            className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 px-6 py-3 font-bold text-white disabled:opacity-60"
                        >
                            <CalendarCheck2 size={16} />
                            {submitting ? 'Submitting Request...' : `Request ${activeService.title}`}
                        </button>
                    </form>
                </div>
            </section>

            <section className="px-6 pb-16 pt-6 md:px-12">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-center text-4xl font-black">Testimonials</h2>
                    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
                        <motion.div
                            key={activeTestimonial}
                            initial={{ opacity: 0, x: 26 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.45 }}
                            className="text-center"
                        >
                            <div className="mb-4 flex justify-center gap-1 text-amber-500">
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                            </div>
                            <p className="mx-auto max-w-4xl text-lg leading-relaxed text-slate-700">
                                &quot;{testimonials[activeTestimonial].quote}&quot;
                            </p>
                            <p className="mt-6 text-base font-black text-indigo-700">-- {testimonials[activeTestimonial].author}</p>
                        </motion.div>
                        <div className="mt-6 flex justify-center gap-2">
                            {testimonials.map((item, idx) => (
                                <button
                                    key={item.author}
                                    type="button"
                                    onClick={() => setActiveTestimonial(idx)}
                                    className={`h-2.5 w-8 rounded-full ${idx === activeTestimonial ? 'bg-cyan-500' : 'bg-slate-300'}`}
                                    aria-label={`Go to testimonial ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EmbraceWellness;
