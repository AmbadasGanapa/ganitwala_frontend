import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    BriefcaseBusiness,
    Building2,
    CalendarCheck2,
    ChevronLeft,
    ChevronRight,
    Compass,
    GraduationCap,
    Layers,
    MessageSquareText,
    Rocket,
    Sparkles,
    Target,
} from 'lucide-react';
import HeadOfMBACounselling from '../assets/HeadOfMBACounselling.jpg';
import HeadOfCareerCounselling from '../assets/HeadOfCareerCounselling.jpg';
import productManager from '../assets/productManager.jpg';

const serviceGroups = [
    {
        title: 'MBA Admission Counselling',
        icon: BriefcaseBusiness,
        items: [
            { name: 'MBA-CET Admission Assistance Program', for: 'For MBA (Regular) Aspirants' },
            { name: 'MBA (Lateral) Admission Assistance Program', for: 'For MBA (Lateral) Aspirants' },
            { name: 'MBA (Working) Admission Assistance Program', for: 'For MBA (Working) Aspirants' },
            { name: "COEP Technological University's MBA Guide", for: 'For MBA Aspirants' },
        ],
    },
    {
        title: 'MCA Admission Counselling',
        icon: Layers,
        items: [
            { name: 'MCA-CET Admission Assistance Program', for: 'For MCA (Regular) Aspirants' },
            { name: 'MCA (Lateral) Admission Assistance Program', for: 'For MCA (Lateral) Aspirants' },
            { name: 'MCA (Working) Admission Assistance Program', for: 'For MCA (Working) Aspirants' },
        ],
    },
    {
        title: 'B.Tech/B.E Admission Counselling',
        icon: GraduationCap,
        items: [
            { name: 'Engineering Admission Assistance Program', for: 'For MHT-CET / JEE Main Aspirants' },
            { name: "COEP Technological University's Engineering Guide", for: 'For MHT-CET / JEE Main Aspirants' },
        ],
    },
    {
        title: 'Direct Second Year Admission Counselling',
        icon: Rocket,
        items: [
            { name: 'Engineering Admission Assistance Program', for: 'For DSE (Regular) Aspirants' },
            { name: 'Engineering Admission Assistance Program', for: 'For DSE (Working) Aspirants' },
        ],
    },
    {
        title: 'MCA & BCA Admission Counselling',
        icon: Building2,
        items: [
            { name: 'UG Engineering Admission Assistance Program', for: 'For MHT-CET Aspirants' },
            { name: 'UG Admission Strategy Session', for: 'For BCA / MCA Planning Aspirants' },
        ],
    },
    {
        title: "Combo's",
        icon: Sparkles,
        items: [
            { name: 'Combo Pack for MBA (MBA-CET)', for: 'For MBA-CET Aspirants' },
            { name: 'Combo Pack for Engineering (MHT-CET)', for: 'For MHT-CET Aspirants' },
        ],
    },
];

const workflow = [
    {
        title: 'Book An Appointment',
        desc: 'Click on "For More Information", read terms and policies carefully, then check available slots.',
        icon: CalendarCheck2,
    },
    {
        title: 'Choose Time Slot',
        desc: 'Choose a convenient time slot and block your FIRST CONSULTATION.',
        icon: Target,
    },
    {
        title: 'First Consultation',
        desc: 'Consult with our counsellor and finalize your Admission Roadmap.',
        icon: MessageSquareText,
    },
    {
        title: 'Follow Up Sessions',
        desc: 'Attend follow-ups if needed. Updates and notices are shared via WhatsApp and phone call.',
        icon: Compass,
    },
];

const experts = [
    {
        name: 'Ms. Kalyani Bangar',
        role: 'SIMSREEian | PICTian | ICICI | Admission Counsellor',
        bio: 'A dynamic professional with strong exposure to engineering and management pathways, guiding students for admissions with practical and structured advice.',
        image: HeadOfMBACounselling,
    },
    {
        name: 'Mr. Abhay Khade',
        role: 'COEPian | Admission Counsellor',
        bio: 'Head of Admission Counselling at Ganitwala, known for undergraduate admission support and wide student outreach through College Guru guidance content.',
        image: HeadOfCareerCounselling,
    },
    {
        name: 'Mr. Deepak Sonwane',
        role: 'IITian | COEPian | Product Manager | Counsellor | Full Stack Developer',
        bio: 'Experienced admission counsellor focused on helping students choose the right institutes, branches, and strategy through personalized planning.',
        image: productManager,
    },
];

const testimonials = [
    {
        quote: 'My vision for pursuing an MBA at a top B-school became clearer and far more confident after the personalized session.',
        author: 'Mr. Akshay Kanhe',
    },
    {
        quote: 'The 1:1 COEP-focused MBA guidance gave me a strong understanding of what to expect and how to plan better.',
        author: 'Mr. Tejas Ghodke',
    },
    {
        quote: 'Admission assistance for Engineering was a game-changer. The process became smooth and I secured my desired seat.',
        author: 'Mr. Sumit Mahajan',
    },
    {
        quote: "Ganitwala's cutoff and seat matrix resources made the entire admission journey practical and stress-free.",
        author: 'Mr. Abhi Darade',
    },
    {
        quote: "The MBA cutoff guidance was affordable, comprehensive, and easy to use throughout the admission process.",
        author: 'Ms. Prachi Dubey',
    },
];

const AdmissionCounselling = () => {
    const navigate = useNavigate();
    const [activeGroup, setActiveGroup] = useState(serviceGroups[0].title);
    const [activeStep, setActiveStep] = useState(0);
    const [activeTestimonial, setActiveTestimonial] = useState(0);

    const selectedGroup = useMemo(
        () => serviceGroups.find((group) => group.title === activeGroup) ?? serviceGroups[0],
        [activeGroup]
    );

    const prevTestimonial = () => {
        setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const nextTestimonial = () => {
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    };

    return (
        <div className="relative overflow-hidden bg-slate-50 text-slate-900">
            <div className="pointer-events-none absolute inset-0 opacity-40">
                <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-amber-200 blur-3xl" />
                <div className="absolute top-44 left-0 h-80 w-80 rounded-full bg-emerald-100 blur-3xl" />
                <div className="absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-sky-100 blur-3xl" />
            </div>

            <section className="relative px-6 py-16 md:px-12 md:py-20">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
                    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1 text-sm font-semibold text-amber-800">
                            <Sparkles size={16} />
                            Introducing Ganitwala's Comprehensive Admission Counselling
                        </p>
                        <h1 className="text-4xl font-black leading-tight md:text-5xl">
                            Guiding Dreams Into Reality.
                            <span className="block text-emerald-700">Empowering Futures Through Admission Counselling.</span>
                        </h1>
                        <p className="mt-5 max-w-2xl text-lg text-slate-600">
                            Unlock doors to academic success through structured admission planning, expert support, and focused counselling.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <button
                                onClick={() => navigate('/contact')}
                                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                            >
                                Book Admission Session <ArrowRight size={16} />
                            </button>
                            <button
                                onClick={() => navigate('/terms-and-conditions')}
                                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                            >
                                Terms and Policies
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="rounded-3xl border border-emerald-100 bg-white p-7 shadow-xl"
                    >
                        <h2 className="text-xl font-bold">Our Services</h2>
                        <p className="mt-3 text-slate-600">
                            An empowering voyage blending knowledge, compassion, and practical strategy for every admission stage.
                        </p>
                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl bg-slate-100 p-4">
                                <p className="text-2xl font-black text-emerald-700">MBA</p>
                                <p className="text-sm text-slate-600">Regular, Lateral, Working</p>
                            </div>
                            <div className="rounded-2xl bg-slate-100 p-4">
                                <p className="text-2xl font-black text-emerald-700">MCA</p>
                                <p className="text-sm text-slate-600">CET, Lateral, Working</p>
                            </div>
                            <div className="rounded-2xl bg-slate-100 p-4">
                                <p className="text-2xl font-black text-emerald-700">B.Tech/B.E</p>
                                <p className="text-sm text-slate-600">MHT-CET and JEE Main</p>
                            </div>
                            <div className="rounded-2xl bg-slate-100 p-4">
                                <p className="text-2xl font-black text-emerald-700">Combos</p>
                                <p className="text-sm text-slate-600">MBA-CET and MHT-CET</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="relative px-6 pb-8 md:px-12 md:pb-12">
                <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                    <h2 className="text-2xl font-black">Explore Programs</h2>
                    <p className="mt-2 text-slate-600">Choose a counselling category to view matching admission assistance programs.</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {serviceGroups.map((group) => {
                            const Icon = group.icon;
                            const active = activeGroup === group.title;
                            return (
                                <button
                                    type="button"
                                    key={group.title}
                                    onClick={() => setActiveGroup(group.title)}
                                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                                        active ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                                >
                                    <Icon size={15} />
                                    {group.title}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        {selectedGroup.items.map((item) => (
                            <div key={`${selectedGroup.title}-${item.name}-${item.for}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                                <p className="mt-2 text-sm font-semibold text-emerald-700">{item.for}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-16">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-2xl font-black">How Admission Counselling Works</h2>
                    <div className="mt-6 grid gap-4 lg:grid-cols-4">
                        {workflow.map((step, idx) => {
                            const Icon = step.icon;
                            const active = activeStep === idx;
                            return (
                                <button
                                    type="button"
                                    key={step.title}
                                    onClick={() => setActiveStep(idx)}
                                    className={`rounded-2xl border p-5 text-left transition ${
                                        active ? 'border-emerald-700 bg-emerald-700 text-white shadow-lg' : 'border-slate-200 bg-white hover:border-emerald-300'
                                    }`}
                                >
                                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${active ? 'bg-white/15' : 'bg-emerald-100 text-emerald-700'}`}>
                                        <Icon size={18} />
                                    </span>
                                    <p className={`mt-4 text-xs font-semibold ${active ? 'text-emerald-100' : 'text-slate-500'}`}>Step {idx + 1}</p>
                                    <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
                                    <p className={`mt-2 text-sm leading-relaxed ${active ? 'text-emerald-50' : 'text-slate-600'}`}>{step.desc}</p>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-16">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-2xl font-black">About Our Expert Admission Counsellors</h2>
                    <p className="mt-2 text-slate-600">Your dedicated allies for admission strategy, college selection, and roadmap execution.</p>
                    <div className="mt-6 grid gap-5 lg:grid-cols-3">
                        {experts.map((expert) => (
                            <article key={expert.name} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                                <img src={expert.image} alt={expert.name} className="h-56 w-full object-cover" />
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-slate-900">{expert.name}</h3>
                                    <p className="mt-1 text-sm font-semibold text-emerald-700">{expert.role}</p>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{expert.bio}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-16">
                <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                    <h2 className="text-2xl font-black">Testimonials</h2>
                    <div className="mt-6 rounded-2xl bg-slate-50 p-6">
                        <p className="text-lg italic leading-relaxed text-slate-700">"{testimonials[activeTestimonial].quote}"</p>
                        <p className="mt-4 font-bold text-slate-900">{testimonials[activeTestimonial].author}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                        <div className="flex gap-2">
                            {testimonials.map((item, idx) => (
                                <button
                                    key={`${item.author}-${idx}`}
                                    type="button"
                                    onClick={() => setActiveTestimonial(idx)}
                                    className={`h-2.5 rounded-full transition ${idx === activeTestimonial ? 'w-8 bg-emerald-700' : 'w-2.5 bg-slate-300'}`}
                                    aria-label={`Go to testimonial ${idx + 1}`}
                                />
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={prevTestimonial}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
                            >
                                <ChevronLeft size={17} />
                            </button>
                            <button
                                type="button"
                                onClick={nextTestimonial}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
                            >
                                <ChevronRight size={17} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative px-6 pb-16 md:px-12 md:pb-20">
                <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-emerald-700 to-teal-700 p-8 text-white shadow-xl md:p-10">
                    <h2 className="text-3xl font-black leading-tight md:text-4xl">Ready To Secure The Right Admission Path?</h2>
                    <p className="mt-3 max-w-2xl text-emerald-50">
                        Start with the right counselling plan and move ahead with clarity on colleges, cutoffs, documents, and timelines.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <button
                            onClick={() => navigate('/contact')}
                            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
                        >
                            For More Information <ArrowRight size={16} />
                        </button>
                        <button
                            onClick={() => navigate('/register')}
                            className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            Enroll at Ganitwala
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdmissionCounselling;
