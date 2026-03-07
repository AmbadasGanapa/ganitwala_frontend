import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    BriefcaseBusiness,
    CalendarCheck2,
    ChevronLeft,
    ChevronRight,
    Compass,
    GraduationCap,
    HeartPulse,
    Lightbulb,
    MessageSquareText,
    Sparkles,
    Target,
} from 'lucide-react';
import HeadOfCareerCounselling from '../assets/HeadOfCareerCounselling.jpg';
import productManager from '../assets/productManager.jpg';
import HeadOfMBACounselling from '../assets/HeadOfMBACounselling.jpg';

const serviceTracks = [
    {
        group: 'Career Counselling',
        items: [
            { title: "Explorer's Compass", subtitle: 'For 8th Std and 9th Std Students', board: 'STATE, CBSE, ICSE and NIOS' },
            { title: 'Destiny Forge', subtitle: 'For 10th Std Students', board: 'STATE, CBSE, ICSE and NIOS' },
            { title: 'Horizon Harbor', subtitle: 'For 11th Std and 12th Std Students', board: 'STATE, CBSE, ICSE and NIOS' },
            { title: 'Elevate360', subtitle: 'For 12th Std+ Students', board: 'STATE, CBSE, ICSE and NIOS' },
        ],
    },
    {
        group: 'Engineering Counselling',
        items: [{ title: 'TechTrek: Engineer Elevate', subtitle: 'For Engineering Aspirants', board: 'Personalized planning and admission guidance' }],
    },
    {
        group: 'MBBS/BAMS/BDS Counselling',
        items: [{ title: 'MedMission: Med Mentor', subtitle: 'For Medical Aspirants', board: 'Exam strategy, college targeting, and counselling support' }],
    },
    {
        group: 'MBA Counselling',
        items: [{ title: 'BizBoost: MBA Momentum', subtitle: 'For MBA Aspirants', board: 'Profile building, exam approach, and admissions roadmap' }],
    },
];

const howItWorks = [
    {
        title: 'Book An Appointment',
        description:
            'Click on the "For More Information" section, read terms and policies carefully, and review available slots.',
        icon: CalendarCheck2,
    },
    {
        title: 'Choose Time Slot',
        description: 'Select a convenient slot and block your FIRST CONSULTATION.',
        icon: Target,
    },
    {
        title: 'First Consultation',
        description: 'Connect with our counsellor and finalize your personalized Career Roadmap.',
        icon: MessageSquareText,
    },
    {
        title: 'Follow-up Sessions',
        description: 'Attend follow-ups when needed. Updates and notices are shared via WhatsApp and phone call.',
        icon: Sparkles,
    },
];

const counsellors = [
    {
        name: 'Mr. Mayur Wadekar',
        role: 'PICTian | Career Counsellor | Software Engineer at Apexx Global | Ex-Consultant at Ria Advisory',
        bio: 'As Head of Career Counselling at Ganitwala, he combines technical depth and mentoring experience to help students take informed career decisions.',
        image: HeadOfCareerCounselling,
    },
    {
        name: 'Ms. Shreya Bandewar',
        role: 'COEPian | Business Analyst in Making',
        bio: 'MBA professional with strengths in business analytics, communication, and project coordination, guiding students with practical career clarity.',
        image: HeadOfMBACounselling,
    },
    {
        name: 'Mr. Deepak Sonwane',
        role: 'IITian | COEPian | Product Manager | Counsellor | Full Stack Developer | Business Analyst',
        bio: 'A dedicated counsellor with years of experience helping students build meaningful academic journeys through structured and practical guidance.',
        image: productManager,
    },
];

const testimonials = [
    {
        quote: 'Sir is just amazing. It looks like he knows each and everything. Loved the session.',
        author: 'Ms. Ritu Bapat',
        school: 'Delhi Public School Parli',
    },
    {
        quote: 'The career guidance session was incredibly beneficial and gave me a clearer direction.',
        author: 'Mr. Ajay Patil',
        school: 'Podar International School Pune',
    },
    {
        quote: 'I was unaware of so many career options before. Thank you, Deepak Sir.',
        author: 'Ms. Shreya Borse',
        school: 'Student Testimonial',
    },
    {
        quote: 'I feel more confident and well-informed about making crucial decisions for my future.',
        author: 'Ms. Parth Deshmukh',
        school: '1:1 Personal Guidance Session',
    },
];

const iconByTrack = {
    'Career Counselling': Compass,
    'Engineering Counselling': GraduationCap,
    'MBBS/BAMS/BDS Counselling': HeartPulse,
    'MBA Counselling': BriefcaseBusiness,
};

const CareerCounselling = () => {
    const navigate = useNavigate();
    const [activeTrack, setActiveTrack] = useState(serviceTracks[0].group);
    const [activeStep, setActiveStep] = useState(0);
    const [activeTestimonial, setActiveTestimonial] = useState(0);

    const visibleTrack = useMemo(
        () => serviceTracks.find((track) => track.group === activeTrack) ?? serviceTracks[0],
        [activeTrack]
    );

    const goPrevTestimonial = () => {
        setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const goNextTestimonial = () => {
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    };

    return (
        <div className="relative overflow-hidden bg-slate-50 text-slate-900">
            <div className="pointer-events-none absolute inset-0 opacity-35">
                <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-200 blur-3xl" />
                <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-amber-100 blur-3xl" />
                <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-indigo-100 blur-3xl" />
            </div>

            <section className="relative px-6 py-16 md:px-12 md:py-20">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
                    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-4 py-1 text-sm font-semibold text-cyan-800">
                            <Lightbulb size={16} />
                            Introducing Ganitwala's Comprehensive Career Counselling
                        </p>
                        <h1 className="text-4xl font-black leading-tight text-slate-900 md:text-5xl">
                            Passion Meets Profession.
                            <span className="block text-cyan-700">Purpose Fuels Success.</span>
                        </h1>
                        <p className="mt-5 max-w-2xl text-lg text-slate-600">
                            Career counselling is the compass that helps individuals navigate possibilities and build a future with confidence.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <button
                                onClick={() => navigate('/contact')}
                                className="inline-flex items-center gap-2 rounded-full bg-cyan-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-800"
                            >
                                Book Session <ArrowRight size={16} />
                            </button>
                            <button
                                onClick={() => navigate('/terms-and-conditions')}
                                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700"
                            >
                                Terms and Policies
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="rounded-3xl border border-cyan-100 bg-white p-7 shadow-xl"
                    >
                        <h2 className="text-xl font-bold text-slate-900">Our Promise</h2>
                        <p className="mt-3 text-slate-600">
                            Career counselling is not just about finding a job. It is a journey of self-discovery, aligning passion with purpose and navigating toward a meaningful professional life.
                        </p>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl bg-slate-100 p-4">
                                <p className="text-2xl font-black text-cyan-700">1:1</p>
                                <p className="text-sm text-slate-600">Personalized guidance sessions</p>
                            </div>
                            <div className="rounded-2xl bg-slate-100 p-4">
                                <p className="text-2xl font-black text-cyan-700">4+</p>
                                <p className="text-sm text-slate-600">Targeted counselling tracks</p>
                            </div>
                            <div className="rounded-2xl bg-slate-100 p-4">
                                <p className="text-2xl font-black text-cyan-700">8th+</p>
                                <p className="text-sm text-slate-600">Student coverage from 8th grade</p>
                            </div>
                            <div className="rounded-2xl bg-slate-100 p-4">
                                <p className="text-2xl font-black text-cyan-700">All Boards</p>
                                <p className="text-sm text-slate-600">STATE, CBSE, ICSE and NIOS</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="relative px-6 pb-8 md:px-12 md:pb-12">
                <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                    <h2 className="text-2xl font-black text-slate-900">Our Services</h2>
                    <p className="mt-2 text-slate-600">Choose the counselling stream and explore the matching programs.</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {serviceTracks.map((track) => {
                            const Icon = iconByTrack[track.group] ?? Compass;
                            const isActive = activeTrack === track.group;
                            return (
                                <button
                                    key={track.group}
                                    type="button"
                                    onClick={() => setActiveTrack(track.group)}
                                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                                        isActive ? 'bg-cyan-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                                >
                                    <Icon size={15} />
                                    {track.group}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        {visibleTrack.items.map((item) => (
                            <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                                <p className="mt-1 text-sm font-semibold text-cyan-700">{item.subtitle}</p>
                                <p className="mt-2 text-sm text-slate-600">{item.board}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-16">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-2xl font-black text-slate-900">How Career Counselling Works</h2>
                    <div className="mt-6 grid gap-4 lg:grid-cols-4">
                        {howItWorks.map((step, idx) => {
                            const Icon = step.icon;
                            const isActive = activeStep === idx;
                            return (
                                <button
                                    type="button"
                                    key={step.title}
                                    onClick={() => setActiveStep(idx)}
                                    className={`rounded-2xl border p-5 text-left transition ${
                                        isActive ? 'border-cyan-700 bg-cyan-700 text-white shadow-lg' : 'border-slate-200 bg-white hover:border-cyan-300'
                                    }`}
                                >
                                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${isActive ? 'bg-white/15' : 'bg-cyan-100 text-cyan-700'}`}>
                                        <Icon size={18} />
                                    </span>
                                    <p className={`mt-4 text-xs font-semibold ${isActive ? 'text-cyan-100' : 'text-slate-500'}`}>Step {idx + 1}</p>
                                    <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
                                    <p className={`mt-2 text-sm leading-relaxed ${isActive ? 'text-cyan-50' : 'text-slate-600'}`}>{step.description}</p>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-16">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-2xl font-black text-slate-900">About Our Expert Career Counsellors</h2>
                    <p className="mt-2 text-slate-600">Empowering dreams and illuminating paths with dedicated mentorship.</p>
                    <div className="mt-6 grid gap-5 lg:grid-cols-3">
                        {counsellors.map((person) => (
                            <article key={person.name} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                                <img src={person.image} alt={person.name} className="h-56 w-full object-cover" />
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-slate-900">{person.name}</h3>
                                    <p className="mt-1 text-sm font-semibold text-cyan-700">{person.role}</p>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{person.bio}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-16">
                <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                    <h2 className="text-2xl font-black text-slate-900">Testimonials</h2>
                    <div className="mt-6 rounded-2xl bg-slate-50 p-6">
                        <p className="text-lg italic leading-relaxed text-slate-700">"{testimonials[activeTestimonial].quote}"</p>
                        <p className="mt-4 font-bold text-slate-900">{testimonials[activeTestimonial].author}</p>
                        <p className="text-sm text-slate-600">{testimonials[activeTestimonial].school}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                        <div className="flex gap-2">
                            {testimonials.map((item, idx) => (
                                <button
                                    key={item.author}
                                    type="button"
                                    onClick={() => setActiveTestimonial(idx)}
                                    className={`h-2.5 rounded-full transition ${idx === activeTestimonial ? 'w-8 bg-cyan-700' : 'w-2.5 bg-slate-300'}`}
                                    aria-label={`Go to testimonial ${idx + 1}`}
                                />
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={goPrevTestimonial}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-cyan-300 hover:text-cyan-700"
                            >
                                <ChevronLeft size={17} />
                            </button>
                            <button
                                type="button"
                                onClick={goNextTestimonial}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-cyan-300 hover:text-cyan-700"
                            >
                                <ChevronRight size={17} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative px-6 pb-16 md:px-12 md:pb-20">
                <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-cyan-700 to-sky-700 p-8 text-white shadow-xl md:p-10">
                    <h2 className="text-3xl font-black leading-tight md:text-4xl">Ready to Book Your First Counselling Session?</h2>
                    <p className="mt-3 max-w-2xl text-cyan-50">
                        Take the first step with a focused conversation, a clear roadmap, and actionable next moves for your academic and career journey.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <button
                            onClick={() => navigate('/contact')}
                            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-50"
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

export default CareerCounselling;
