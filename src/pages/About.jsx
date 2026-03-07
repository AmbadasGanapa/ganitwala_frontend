import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import founderImage from "../assets/founder.png";
import cofounder from "../assets/cofounder.jpg";
import HeadOfMaths from "../assets/HeadOfMaths.jpg";
import productManager from "../assets/productManager.jpg";
import HeadOfSpokenEnglish from "../assets/HeadOfSpokenEnglish.jpeg";
import HeadOfCareerCounselling from "../assets/HeadOfCareerCounselling.jpg";
import HeadOfEngCounselling from "../assets/HeadOfEngineeringCourselling.jpeg";
import HeadOfMBACounselling from "../assets/HeadOfMBACounselling.jpg";
import HeadOfExamGuide from "../assets/HeadOfExamGuide.jpeg";
// import HeadOfCareerCounselling from "../assets/HeadOfCareerCounselling.jpg";

import { MapContainer, TileLayer, CircleMarker, Popup, Polyline } from 'react-leaflet';
import {
    GraduationCap,
    Target,
    Eye,
    Sparkles,
    Star,
    MapPin,
    ArrowRight,
    CalendarDays,
    Building2,
    ExternalLink, 
    AtSign,
    Facebook,
    Globe,
    Instagram,
    Link2,
    Linkedin,
    Mail,
    MessageCircle,
    Phone,
    Play,
    Send,
    Twitter,
    Youtube,

    Users,
    } from 'lucide-react';

const foundationCards = [
    {
        title: 'Our Vision',
        text: 'To be India\'s most trusted educational institution that transforms every student into a confident, capable individual.',
        detailTitle: 'Vision in Action',
        detailPoints: [
            'Build confident learners through conceptual clarity and discipline.',
            'Extend quality academic support across cities and districts.',
            'Create future-ready students with ethics and problem-solving ability.',
        ],
        icon: Eye,
        iconWrap: 'bg-indigo-100',
        iconColor: 'text-indigo-700',
    },
    {
        title: 'Our Mission',
        text: 'To provide affordable, innovative, and student-centric coaching that bridges the gap between potential and achievement.',
        detailTitle: 'Mission Framework',
        detailPoints: [
            'Affordable, structured, and high-quality coaching programs.',
            'Weekly performance evaluation and personalized mentoring plans.',
            'Focused preparation for foundational and competitive examinations.',
        ],
        icon: Target,
        iconWrap: 'bg-amber-100',
        iconColor: 'text-amber-600',
    },
    {
        title: 'Our Tagline',
        text: '"Building Bright Futures, One Student at a Time" where every workshop, class, and mentor interaction creates impact.',
        detailTitle: 'Tagline Commitment',
        detailPoints: [
            'Every student receives careful academic attention.',
            'Every class is designed for measurable learning outcomes.',
            'Every interaction reinforces confidence, consistency, and growth.',
        ],
        icon: Sparkles,
        iconWrap: 'bg-cyan-100',
        iconColor: 'text-cyan-700',
    },
];

const journeyTimeline = [
    {
        year: ' 2017',
        title: 'Foundation Year',
        text: 'Ganitwala was established with a clear objective: conceptual mathematics with discipline and measurable outcomes.',
        highlight: 'Started in Pune with one center',
    },
    {
        year: '2018',
        title: 'Structured Programs',
        text: 'Foundation and competitive tracks were formalized with weekly tests and parent review mechanisms.',
        highlight: 'Introduced standard learning framework',
    },
    {
        year: '2020',
        title: 'Faculty Expansion',
        text: 'Subject-specialist faculty teams were onboarded for mathematics, reasoning, and applied sciences.',
        highlight: 'Dedicated department heads appointed',
    },
    {
        year: '2022',
        title: 'Results Milestone',
        text: 'Consistent top-tier outcomes were achieved across state and national competitive examinations.',
        highlight: 'Major jump in student selections',
    },
    {
        year: '2024',
        title: 'Multi-City Growth',
        text: 'Operations scaled through hybrid learning, city workshops, and centralized curriculum standards.',
        highlight: 'Presence expanded beyond Maharashtra',
    },
    {
        year: '2026',
        title: 'Our First Kids School',
        text: 'Technology-enabled mentoring and analytics-driven personalized plans now support every enrolled student.',
        highlight: 'Integrated digital progress tracking',
    },
];

const founderProfiles = [
    {
        name: 'Mrs Usha Sonwane',
        role: 'Founder - Director ',
        image: founderImage,
        education: 'M.Sc. Mathematics, B.Ed.',
        details: 'Mrs. Usha Sonwane, Founder of Ganitwala, combines entrepreneurial expertise and educational commitment, having previously established Usha Enterprises, a successful printing services venture in Pune.Balancing business, education, and family responsibilities with dedication, she plays a vital role in shaping Ganitwala’s vision, growth, and long-term success.',
        message: 'Mathematics is not difficult when taught with logic, patience, and structure.',
        socials: {
            linkedin: 'https://www.linkedin.com/',
            facebook: 'https://www.facebook.com/',
            instagram: 'https://www.instagram.com/',
        },
    },
    {
        name: 'Mr. Ratnakar Sonwane',
        role: 'Co-founder - Director ',
        image: cofounder,
        education: 'MBA (Education Management)',
        details: 'Mr. Ratnakar Sonwane Sir, Co-Founder of Ganitwala, brings 27 years of rich experience in coaching, education strategy, and student counselling, after completing his higher studies from Vaidyanath College, Parli. With deep expertise in academic mentoring, he has guided countless students toward success in prestigious institutions like IIMs, IITs, NITs, ISRO, and top government and global leadership positions',
        message: 'Every learner deserves personal attention, confidence, and a clear growth plan.',
        socials: {
            linkedin: 'https://www.linkedin.com/',
            facebook: 'https://www.facebook.com/',
            instagram: 'https://www.instagram.com/',
        },
    },
];

const teamProfiles = [
    {
        name: 'Mr. Deepak Sonwane',
        role: 'Product Manager',
        image: productManager,
        summary: 'Institutional governance and quality systems',
        education: 'IITian (Madras) | COEPian | Product Manager | Business Analyst | Consultant',
        details: 'Mastermind behind Ganitwala and Master in Mathematics (specially 10th & 12th). He is counselling students freely by seminars and workshops held all over Maharashtra. He believes in Ideology of Chhatrapati Shivaji Maharaj. In his workshops he urge students to use Education as weapon to fight Corruption and other social Issues. ',
    },
    {
        name: 'Mr. Govind Tidke',
        role: 'Head Of Mathematics',
        image: HeadOfMaths,
        summary: 'Strategy, growth, and city expansion',
        education: 'B.Sc (Mathematics) | M.Sc (Statistics) | Mathematics Expert',
        details: ' Mr. Govind Tidke Sir is a distinguished Mathematics Specialist holding degrees in B.Sc (Mathematics) and M.Sc (Statistics). As the Head of Mathematics at Ganitwala, he brings a wealth of expertise to education. Known for his innovative teaching methods, Mr. Govind Sir transforms mathematical learning into an exciting journey, ensuring students not only grasp fundamental concepts but also develop a deep appreciation for the elegance and applicability of mathematics in real-world scenarios. Leads scale strategy, branch operations, and cross-functional business planning.',
    },
    {
        name: 'Mr. Mayur Wadekar',
        role: 'Head Of Career Counselling',
        image: HeadOfCareerCounselling,
        summary: 'Program design and learner experience',
        education: 'PICTian | Career Counsellor | Software Engineer at Apexx Global | Ex- Consultant at Ria Advisory ',
        details: 'Mr. Mayur Wadekar Sir is a Multifaceted Professional, serving as a dedicated  Software Engineer at Apexx Global. With a background as an ex-Ria Advisory Consultant, he brings a wealth of experience and insight to his roles. In addition to his corporate endeavors, Mayur Sir holds a prominent position as the Head of Career Counselling at Ganitwala.',
    },
        {
        name: 'Mr. Abhay Khade',
        role: 'Head Of Engineering Counselling',
        image: HeadOfEngCounselling,
        summary: 'Program design and learner experience',
        education: 'COEPian | Admission Counsellor',
        details: 'Mr. Abhay Khade Sir , a seasoned professional with a background rooted in COEP (College of Engineering, Pune). Leveraging his expertise, he currently serves as an Admission Counsellor at Ganitwala, guiding aspiring minds on their Educational Journey. ',
    },
        {
        name: 'Ms. Kalyani Bangar',
        role: 'Head Of MBA Counselling ',
        image: HeadOfMBACounselling,
        summary: 'Program design and learner experience',
        education: 'SIMSREEian | PICTian | ICICI  | Admission Counsellor',
        details: 'Ms. Kalyani Bangar Mam, a dynamic professional with a passion for shaping futures and guiding career paths. Ms. Kalyani Mam holds a degree in Electronics & Telecommunication Engineering from PICT (Pune Institute of Computer Technology) and further honed her skills with a Master\'s in Management Studies from SIMSREE.Currently, she serves as a Management Trainee in Institutional Sales at ICICI Prudential AMC, where she leverages her expertise to navigate the intricate world of financial markets and investments.',
    },
        {
        name: 'Mr. Rajkumar Kande',
        role: 'Head Of Exam Guide',
        image: HeadOfExamGuide,
        summary: 'Program design and learner experience',
        education: 'COEPian | Counsellor | Consultant at Jio | Scored 95%+ in 10th and 12th ',
        details: 'Mr. Rajkumar Kande Sir , a seasoned professional with a background rooted in COEP (College of Engineering, Pune). Leveraging his expertise, he currently serves as an Admission Counsellor at Ganitwala, guiding aspiring minds on their Educational Journey. ',
    },
        {
        name: 'Ms. Shrishti Singh',
        role: 'Head Of Spoken English ',
        image: HeadOfSpokenEnglish,
        summary: 'Program design and learner experience',
        education: 'COEPian | Business Analyst in Making | linguist ',
        details: 'Ms. Shrishti Singh Mam , a dynamic individual and a proud COEPian, currently carving her path as a budding Business Analyst. Beyond her analytical prowess, she\'s a linguist at heart, driven by a passion for language and Effective Communication.',
    },
    {
        name: 'Dr. S. Iyer',
        role: 'Head of Mathematics',
        image: 'https://randomuser.me/api/portraits/men/52.jpg',
        summary: 'Curriculum rigor and concept mastery',
        education: 'Ph.D. Mathematics',
        details: 'Owns curriculum depth, faculty training, and conceptual problem-solving methodology.',
    },
    {
        name: 'Mr. P. Chavan',
        role: 'Head of Student Success',
        image: 'https://randomuser.me/api/portraits/men/61.jpg',
        summary: 'Mentorship, counseling, and outcomes',
        education: 'M.A. Psychology',
        details: 'Leads mentoring workflows, student counseling, and performance intervention cycles.',
    },
];

const stats = [
    { label: 'Students Trained', end: 2500, suffix: '+' },
    { label: 'District Presence', end: 3, suffix: '+' },
    { label: 'Workshops Conducted', end: 1200, suffix: '+' },
    { label: 'Courses Offered', end: 12, suffix: '+' },
];

const branches = [
    {
        city: 'Main Office',
        coords: [18.9742662, 76.3737278],
        address: '18.9742662, 76.3737278 (Sirsala, Maharashtra)',
        mapUrl: 'https://maps.google.com/?q=18.9742662,76.3737278',
    },
    {
        city: 'Ganitwala Kids School',
        coords: [18.9751, 76.3743],
        address: 'X9HF+3HH, Parli Vaijanath-Beed Hwy, Sirsala, Maharashtra 431128',
        mapUrl: 'https://maps.google.com/?q=X9HF%2B3HH%2C%20Parli%20Vaijanath-Beed%20Hwy%2C%20Sirsala%2C%20Maharashtra%20431128',
    },
    {
        city: 'Pune Regional Office',
        coords: [18.4516, 73.8437],
        address: 'FR5R+78H Parvati Complex, Shilptara Housing Society, Janaki Nagar, Raghav Nagar, Ambegaon Budruk, Pune, Maharashtra 411046',
        mapUrl: 'https://maps.google.com/?q=FR5R%2B78H%20Parvati%20Complex%2C%20Shilptara%20Housing%20Society%2C%20Janaki%20Nagar%2C%20Raghav%20Nagar%2C%20Ambegaon%20Budruk%2C%20Pune%2C%20Maharashtra%20411046',
    },
];

const ganitwalaSocialLinks = [
    { label: 'Website', href: 'https://ganitwala.com', icon: Globe },    
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ganitwala/', icon: Linkedin },    
    { label: 'Whatsapp', href: 'https://wa.me/919172717667', icon: MessageCircle },    
    { label: 'Gmail', href: 'https://linkedin.com', icon: Mail },
    { label: 'Instagram', href: 'https://www.instagram.com/ganitwala/', icon: Instagram },
    { label: 'Facebook', href: 'https://www.facebook.com/ganitwalaacademy/', icon: Facebook },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCyC5kvXdS9a-CE9ZBLZBfhg', icon: Youtube },
    { label: 'X (Twitter)', href: 'https://x.com/ganitwala', icon:Twitter  },,
    { label: 'Telegram', href: 'https://t.me/ganitwala', icon: Send },
    { label: 'Threads', href: 'https://www.threads.com/@ganitwala', icon: AtSign },

];

const testimonials = [
    {
        quote: 'The discipline, concept clarity, and revision system helped me build confidence and perform strongly in competitive exams.',
        name: 'Anaya Deshmukh',
        note: 'Engineering Entrance Student',
    },
    {
        quote: 'Faculty mentoring and progress tracking gave me a clear roadmap. I always knew what to improve each week.',
        name: 'Rohan Kulkarni',
        note: 'Foundation Program Student',
    },
    {
        quote: 'Ganitwala combines strong teaching with practical exam strategy. The environment is professional and motivating.',
        name: 'Meera Jadhav',
        note: 'Scholarship Test Qualifier',
    },
];

const CounterValue = ({ end, suffix = '' }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { amount: 0.5, once: true });
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!inView) return;

        let frame;
        const duration = 1400;
        const start = performance.now();

        const run = (timestamp) => {
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.floor(end * eased));
            if (progress < 1) frame = requestAnimationFrame(run);
        };

        frame = requestAnimationFrame(run);
        return () => cancelAnimationFrame(frame);
    }, [end, inView]);

    return (
        <span ref={ref}>
            {value.toLocaleString('en-IN')}
            {suffix}
        </span>
    );
};

const BranchLeafletMap = () => {
    return (
        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
            <MapContainer
                center={[20.5937, 78.9629]}
                zoom={5.2}
                scrollWheelZoom={false}
                className="h-[420px] w-full"
            >
                <TileLayer
                    attribution="Tiles &copy; Esri"
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                />
                <TileLayer
                    attribution="Labels &copy; Esri"
                    url="https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
                />

                <Polyline positions={branches.map((b) => b.coords)} pathOptions={{ color: '#4338ca', weight: 2.5, opacity: 0.75 }} />

                {branches.map((branch) => (
                    <CircleMarker
                        key={branch.city}
                        center={branch.coords}
                        radius={8}
                        pathOptions={{ color: '#1d4ed8', fillColor: '#38bdf8', fillOpacity: 0.85, weight: 2 }}
                    >
                        <Popup>
                            <p className="font-semibold">{branch.city}</p>
                            <p className="text-xs">{branch.address}</p>
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    );
};

const About = () => {
    const navigate = useNavigate();
    const [activeYear, setActiveYear] = useState(journeyTimeline[0].year);
    const [activeFoundation, setActiveFoundation] = useState(foundationCards[0].title);
    const activeMilestone = journeyTimeline.find((item) => item.year === activeYear) || journeyTimeline[0];
    const activeFoundationCard = foundationCards.find((card) => card.title === activeFoundation) || foundationCards[0];
    const coreTeamProfiles = teamProfiles.slice(0, 9);
    const otherPositionProfiles = teamProfiles.slice(7);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <section className="relative overflow-hidden bg-gradient-to-r from-indigo-800 via-blue-700 to-cyan-500 px-6 pb-32 pt-24 text-white md:px-12">
                <div className="pointer-events-none absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 1px)', backgroundSize: '38px 38px' }} />
                <div className="pointer-events-none absolute -left-10 top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                <div className="pointer-events-none absolute right-16 top-40 h-20 w-20 rounded-full bg-cyan-200/20 blur-xl" />
                <div className="relative mx-auto max-w-7xl text-center">
                    <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-2 text-sm font-semibold">
                        <GraduationCap size={14} /> About Ganitwala Coaching Institute
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black leading-[0.95] md:text-8xl">
                        Empowering Minds,
                        <br />
                        <span className="text-amber-400">Shaping Futures</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mx-auto mt-6 max-w-4xl text-2xl italic text-indigo-100">
                        "Ganitwala - Jithe Ganit Sopa Hota!"
                    </motion.p>
                    <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mx-auto mt-8 max-w-3xl text-lg text-sky-100/95">
                        Since 2017, Ganitwala has been on a mission to make quality education accessible to every child from foundational mathematics to competitive exam coaching.
                    </motion.p>
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xl font-semibold">
                            <CalendarDays size={16} /> Est. 2017, Pune
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xl font-semibold">
                            <MapPin size={16} /> 3 Offices Across Maharashtra
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xl font-semibold">
                            <Users size={16} /> 5000+ Students
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-slate-50 [clip-path:ellipse(75%_100%_at_50%_100%)]" />
            </section>

            <section className="px-6 py-20 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ amount: 0.4, once: false }}
                        className="mx-auto mb-4 w-fit rounded-full bg-indigo-100 px-4 py-1 text-sm font-semibold text-indigo-700"
                    >
                        Who We Are
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ amount: 0.4, once: false }}
                        className="mb-12 text-center text-4xl font-black"
                    >
                        Our Foundation
                    </motion.h2>

                    <div className="grid gap-6 lg:grid-cols-3">
                        {foundationCards.map((card, index) => {
                            const Icon = card.icon;
                            const isActive = activeFoundation === card.title;
                            return (
                                <motion.div
                                    key={card.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ amount: 0.3, once: false }}
                                    transition={{ duration: 0.45, delay: index * 0.07 }}
                                    whileHover={{ y: -6 }}
                                    onMouseEnter={() => setActiveFoundation(card.title)}
                                    onClick={() => setActiveFoundation(card.title)}
                                    className={`cursor-pointer rounded-3xl border bg-white p-10 text-center shadow-sm transition-all ${isActive ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-slate-200'}`}
                                >
                                    <div className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl ${card.iconWrap}`}>
                                        <Icon size={32} className={card.iconColor} />
                                    </div>
                                    <h3 className="mb-4 text-4xl font-black tracking-tight">{card.title}</h3>
                                    <p className="text-lg leading-relaxed text-slate-600">{card.text}</p>
                                </motion.div>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFoundationCard.title}
                            initial={{ opacity: 0, y: 20, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.98 }}
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                            className="mt-8 rounded-3xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-cyan-50 p-8 shadow-sm"
                        >
                            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">Detailed View</p>
                            <h3 className="mt-2 text-3xl font-black text-slate-900">{activeFoundationCard.detailTitle}</h3>
                            <p className="mt-2 text-slate-700">{activeFoundationCard.text}</p>
                            <div className="mt-5 grid gap-3 md:grid-cols-3">
                                {activeFoundationCard.detailPoints.map((point) => (
                                    <div key={point} className="rounded-2xl border border-indigo-100 bg-white/90 p-4 text-sm text-slate-700">
                                        {point}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            <section className="bg-gradient-to-b from-slate-100 to-white px-6 py-20 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ amount: 0.25, once: false }}
                        className="mb-4 text-center text-4xl font-black"
                    >
                        Interactive Journey
                    </motion.h2>
                    <p className="mx-auto mb-12 max-w-3xl text-center text-slate-600">
                        Scroll and interact with each year. Hover or click milestones to spotlight key achievements.
                    </p>

                    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                        <div className="relative">
                            <motion.div
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                viewport={{ amount: 0.2, once: false }}
                                transition={{ duration: 0.8 }}
                                className="absolute left-6 top-0 h-full w-1 origin-top rounded bg-[var(--brand-soft-border)]"
                            />
                            <div className="space-y-5">
                                {journeyTimeline.map((item, index) => (
                                    <motion.button
                                        key={item.year}
                                        type="button"
                                        initial={{ opacity: 0, x: -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ amount: 0.35, once: false }}
                                        transition={{ duration: 0.45, delay: index * 0.05 }}
                                        whileHover={{ scale: 1.01 }}
                                        onMouseEnter={() => setActiveYear(item.year)}
                                        onClick={() => setActiveYear(item.year)}
                                        className={`relative ml-0 flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${activeYear === item.year ? 'border-[var(--brand-soft-border)] bg-white shadow-lg' : 'border-slate-200 bg-white/90 hover:shadow-sm'}`}
                                    >
                                        <div className={`z-10 mt-1 h-4 w-4 rounded-full border-2 ${activeYear === item.year ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)]' : 'border-[var(--brand-soft-border)] bg-white'}`} />
                                        <div>
                                            <p className="text-sm font-bold uppercase tracking-wider text-[var(--brand-primary)]">{item.year}</p>
                                            <h3 className="text-xl font-extrabold">{item.title}</h3>
                                            <p className="mt-2 text-sm text-slate-600">{item.text}</p>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            key={activeMilestone.year}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="sticky top-28 h-fit rounded-3xl border border-[var(--brand-soft-border)] bg-gradient-to-br from-[var(--brand-primary)] via-[var(--brand-primary-dark)] to-slate-900 p-8 text-white shadow-xl"
                        >
                            <p className="text-sm font-semibold uppercase tracking-wider text-sky-100">Milestone Spotlight</p>
                            <h3 className="mt-2 text-3xl font-black">{activeMilestone.year}</h3>
                            <p className="mt-2 text-xl font-bold">{activeMilestone.title}</p>
                            <p className="mt-4 text-slate-200">{activeMilestone.text}</p>
                            <div className="mt-6 rounded-2xl border border-white/10 bg-white/10 p-4">
                                <p className="text-sm font-semibold text-cyan-200">Highlight</p>
                                <p className="mt-1 text-sm">{activeMilestone.highlight}</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-4 text-center text-4xl font-black">Founder and Co-Founder</h2>
                    <p className="mx-auto mb-12 max-w-3xl text-center text-slate-600">
                        Leadership profiles with centered portrait framing and complete details.
                    </p>
                    <div className="grid gap-8 md:grid-cols-2">
                        {founderProfiles.map((person, sectionIndex) => (
                            <motion.div
                                key={`${person.role}-${person.name}`}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ amount: 0.25, once: false }}
                                transition={{ duration: 0.4, delay: sectionIndex * 0.08 }}
                                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                            >
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ amount: 0.3, once: false }}
                                    transition={{ duration: 0.5, ease: 'easeOut' }}
                                    whileHover={{ scale: 1.03 }}
                                    className="flex h-[420px] items-center justify-center bg-gradient-to-b from-slate-100 to-slate-200 p-6"
                                >
                                    <motion.img
                                        src={person.image}
                                        alt={person.name}
                                        className="h-full w-full object-contain object-center"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.35, ease: 'easeOut' }}
                                    />
                                </motion.div>
                                <div className="p-6">
                                    <p className="text-2xl font-black text-slate-900">{person.name}</p>
                                    <p className="text-sm font-semibold uppercase tracking-wider text-indigo-700">{person.role}</p>
                                    <p className="mt-4 text-sm text-slate-700"><span className="font-semibold text-slate-900">Educational Details:</span> {person.education}</p>
                                    <p className="mt-3 text-sm text-slate-700">{person.details}</p>
                                    <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm italic text-slate-700">&quot;{person.message}&quot;</p>
                                    <div className="mt-5 flex items-center gap-3">
                                        <a href={person.socials.linkedin} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-200 p-2 text-indigo-700 hover:bg-indigo-50"><Linkedin size={16} /></a>
                                        <a href={person.socials.facebook} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-200 p-2 text-indigo-700 hover:bg-indigo-50"><Facebook size={16} /></a>
                                        <a href={person.socials.instagram} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-200 p-2 text-indigo-700 hover:bg-indigo-50"><Instagram size={16} /></a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white px-6 py-20 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-4 text-center text-4xl font-black">Team Members and Other Positions</h2>
                    <p className="mx-auto mb-12 max-w-3xl text-center text-slate-600">
                        Expanded profiles with larger visuals and detailed role information.
                    </p>

                    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                        {coreTeamProfiles.map((person, index) => (
                            <motion.div
                                key={`${person.role}-${person.name}`}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ amount: 0.3, once: false }}
                                transition={{ duration: 0.35, delay: index * 0.07 }}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50"
                            >
                                <div className="relative h-72 overflow-hidden bg-slate-100 p-4">
                                    <img src={person.image} alt={person.name} className="h-full w-full rounded-2xl object-cover object-center" />
                                    <div className="absolute inset-x-4 bottom-4 translate-y-full rounded-2xl border border-white/20 bg-slate-950/85 p-4 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">{person.role}</p>
                                        <p className="mt-2 text-sm"><span className="font-semibold text-cyan-200">Focus:</span> {person.summary}</p>
                                        
                                        <p className="mt-2 line-clamp-4 text-sm text-slate-100">{person.details}</p>
                                    </div>
                                </div>
                                <div className="space-y-3 p-6">
                                    <p className="text-2xl font-black text-slate-900">{person.name}</p>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">{person.role}</p>
                                    <p className="text-sm text-slate-600">{person.education}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <br></br>
                    <div className="grid gap-8 md:grid-cols-2">
                        {otherPositionProfiles.map((person, index) => (
                            <motion.div
                                key={`${person.role}-${person.name}`}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ amount: 0.3, once: false }}
                                transition={{ duration: 0.35, delay: index * 0.07 }}
                                className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-[220px_1fr]"
                            >
                                <div className="relative h-64 overflow-hidden bg-slate-100 p-4 md:h-full">
                                    <img src={person.image} alt={person.name} className="h-full w-full rounded-2xl object-cover object-center" />
                                    <div className="absolute inset-x-4 bottom-4 translate-y-full rounded-2xl border border-white/20 bg-slate-950/85 p-4 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">{person.role}</p>
                                        <p className="mt-2 text-sm"><span className="font-semibold text-cyan-200">Role Summary:</span> {person.summary}</p>
                                        <p className="mt-2 text-sm"><span className="font-semibold text-cyan-200">Education:</span> {person.education}</p>
                                        <p className="mt-2 line-clamp-4 text-sm text-slate-100">{person.details}</p>
                                    </div>
                                </div>
                                <div className="space-y-3 p-6">
                                    <p className="text-2xl font-black text-slate-900">{person.name}</p>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">{person.role}</p>
                                    <p className="text-sm text-slate-600">Hover on image to view full profile details.</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white px-6 py-20 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-4 text-center text-4xl font-black text-slate-900">Connect with Ganitwala</h2>
                    <p className="mx-auto mb-10 max-w-3xl text-center text-slate-600">
                        Follow official social channels for updates, workshops, results, and announcements.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {ganitwalaSocialLinks.map((item) => {
                            const Icon = item.icon;
                            return (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                                >
                                    <Icon size={16} />
                                    {item.label}
                                </a>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="h-10 bg-white" />

            <section className="bg-slate-900 px-6 py-20 text-white md:px-12">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-12 text-center text-4xl font-black">Impact at a Glance</h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((item, index) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ amount: 0.35, once: false }}
                                transition={{ duration: 0.35, delay: index * 0.07 }}
                                className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
                            >
                                <p className="text-4xl font-black text-amber-300">
                                    <CounterValue end={item.end} suffix={item.suffix} />
                                </p>
                                <p className="mt-2 text-sm text-slate-200">{item.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white px-6 py-20 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-4 text-center text-4xl font-black">Student Testimonials</h2>
                    <p className="mx-auto mb-12 max-w-3xl text-center text-slate-600">
                        Student voices reflect our focus on conceptual clarity, confidence, and consistent performance.
                    </p>
                    <div className="grid gap-6 md:grid-cols-3">
                        {testimonials.map((item, index) => (
                            <motion.div
                                key={item.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ amount: 0.3, once: false }}
                                transition={{ duration: 0.4, delay: index * 0.06 }}
                                className="rounded-2xl border border-slate-200 bg-slate-50 p-7"
                            >
                                <div className="mb-4 flex gap-1 text-amber-500">
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                </div>
                                <p className="text-slate-700">&quot;{item.quote}&quot;</p>
                                <p className="mt-5 font-bold">{item.name}</p>
                                <p className="text-sm text-indigo-700">{item.note}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-4 text-center text-4xl font-black">Photorealistic Branch Map</h2>
                    <p className="mx-auto mb-12 max-w-3xl text-center text-slate-600">
                        Satellite-style map view with our Main Office, Ganitwala Kids School, and Pune Regional Office.
                    </p>

                    <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ amount: 0.2, once: false }}
                            className="rounded-3xl bg-white p-3 shadow-sm"
                        >
                            <BranchLeafletMap />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ amount: 0.2, once: false }}
                            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                        >
                            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-700">Active Cities</p>
                            <h3 className="mb-6 text-2xl font-black">Branch Locations</h3>
                            <div className="space-y-3">
                                {branches.map((branch) => (
                                    <a
                                        key={branch.city}
                                        href={branch.mapUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-between gap-3 rounded-xl bg-slate-100 px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-200"
                                    >
                                        <span className="flex items-center gap-2">
                                            <Building2 size={15} className="text-indigo-700" />
                                            <span>
                                                <span className="block font-semibold">{branch.city}</span>
                                                <span className="block text-xs text-slate-500">{branch.address}</span>
                                            </span>
                                        </span>
                                        <ExternalLink size={14} className="text-indigo-700" />
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="bg-gradient-to-r from-indigo-700 to-blue-700 px-6 py-16 text-white md:px-12">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-100">Start Your Journey</p>
                        <h3 className="mt-1 text-3xl font-black">Learn with Ganitwala, grow with confidence.</h3>
                    </div>
                    <button
                        onClick={() => navigate('/register')}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-indigo-700 transition-colors hover:bg-indigo-50"
                    >
                        Enroll Today <ArrowRight size={18} />
                    </button>
                </div>
            </section>
        </div>
    );
};

export default About;
