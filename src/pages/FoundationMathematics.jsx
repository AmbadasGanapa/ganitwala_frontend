import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calculator, CheckCircle2, ChevronLeft, ChevronRight, MessageSquareText, School, Sparkles, UserCheck } from 'lucide-react';
import headOfMaths from '../assets/HeadOfMaths.jpg';
import productManager from '../assets/productManager.jpg';
import classPhoto1 from '../assets/Problem.jpg';
import classPhoto2 from '../assets/StepByStepSolution.jpg';
import classPhoto3 from '../assets/Board.jpg';

const gradePrograms = [
    { name: 'MathExplorer', grade: 'For 5th Std Students', board: 'For STATE, CBSE, ICSE and NIOS Board' },
    { name: 'MathVoyager', grade: 'For 6th Std Students', board: 'For STATE, CBSE, ICSE and NIOS Board' },
    { name: 'MathPioneer', grade: 'For 7th Std Students', board: 'For STATE, CBSE, ICSE and NIOS Board' },
    { name: 'MathTrailblazer', grade: 'For 8th Std Students', board: 'For STATE, CBSE, ICSE and NIOS Board' },
    { name: 'MathQuester', grade: 'For 9th Std Students', board: 'For STATE, CBSE, ICSE and NIOS Board' },
    { name: 'MathAchiever', grade: 'For 10th Std Students', board: 'For STATE, CBSE, ICSE and NIOS Board' },
];

const testimonials = [
    {
        quote:
            "Ganitwala's MathMarvel is fantastic. The tutors are patient and explain concepts in a way that makes sense. It has been a game-changer for my math confidence.",
        author: 'Ms. Radhika Dhaigude',
    },
    {
        quote:
            'The MathExplorer service at Ganitwala is brilliant. I can ask questions anytime and the tutors make sure I really understand. It has made a huge difference in my grades.',
        author: 'Mr. Rahul Pingale',
    },
    {
        quote:
            'MathVoyager has been a lifesaver. The tutors are super helpful, and the interactive sessions make learning math much more interesting. Highly recommended.',
        author: 'Ms. Aisha Sathe',
    },
    {
        quote:
            'MathQuester is a must-try. The tutors are skilled, and the one-on-one sessions have been key to my understanding of advanced math concepts.',
        author: 'Ms. Neha Desai',
    },
    {
        quote:
            'MathTrailblazer has taken the stress out of 8th-grade math. The tutors break down complex problems, and progress tracking helps me stay on top of my studies.',
        author: 'Mr. Pushkar Dange',
    },
    {
        quote:
            'MathAchiever has exceeded my expectations. The tutors are knowledgeable and make learning enjoyable. Flexible scheduling is perfect for high school life.',
        author: 'Mr. Varun Shastri',
    },
];

const learningGallery = [
    { title: 'Concept Building Sessions', image: classPhoto1 },
    { title: 'Step-by-Step Problem Solving', image: classPhoto2 },
    { title: 'Interactive Board Practice', image: classPhoto3 },
];

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0 },
};

const FoundationMathematics = () => {
    const [activeProgram, setActiveProgram] = useState(gradePrograms[0]);
    const [activeTestimonial, setActiveTestimonial] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 4200);
        return () => clearInterval(timer);
    }, []);

    const formulaBits = useMemo(() => ['x²+y²', 'a²-b²', '∑n', 'π', '√x', 'Δ', 'f(x)'], []);

    return (
        <div className="overflow-hidden bg-[#f6fbff] text-slate-900">
            <section className="relative bg-gradient-to-r from-[#0a2d76] via-[#1145a8] to-[#1c61d2] px-6 py-16 text-white md:px-12 md:py-20">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />
                    <div className="absolute -right-20 bottom-4 h-64 w-64 rounded-full bg-yellow-300/20 blur-3xl" />
                    {formulaBits.map((item, idx) => (
                        <motion.span
                            key={item}
                            className="absolute text-sm font-bold text-white/20"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: [0.15, 0.35, 0.15], y: [0, -8, 0] }}
                            transition={{ duration: 3.5, delay: idx * 0.2, repeat: Infinity }}
                            style={{ left: `${8 + idx * 12}%`, top: `${12 + (idx % 3) * 22}%` }}
                        >
                            {item}
                        </motion.span>
                    ))}
                </div>
                <div className="relative mx-auto max-w-6xl">
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-sm font-bold uppercase tracking-wider text-cyan-100"
                    >
                        Ganitwala
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mt-3 text-4xl font-black leading-tight md:text-5xl"
                    >
                        Introducing Ganitwala&apos;s Comprehensive Mathematics
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-6 max-w-4xl text-sm leading-relaxed text-blue-100 md:text-base"
                    >
                        &quot;Mathematics is the poetry of logical ideas, where numbers dance in harmony, and equations unfold the symphony
                        of the universe.&quot; - Carl Friedrich Gauss
                    </motion.p>
                </div>
            </section>

            <section className="px-6 py-12 md:px-12">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.12 }}
                    className="mx-auto max-w-6xl rounded-3xl border border-[#d7e8ff] bg-white p-6 shadow-sm md:p-8"
                >
                    <motion.h2 variants={cardVariants} className="text-2xl font-black text-[#0f3f9d]">Our Services</motion.h2>
                    <motion.p variants={cardVariants} className="mt-3 text-sm font-medium text-slate-700">
                        &quot;Empower your mind with the wisdom of numbers. In the realm of Ganitwala, every equation is a pathway to
                        knowledge and every problem is a stepping stone to success.&quot;
                    </motion.p>
                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        <motion.div
                            variants={cardVariants}
                            whileHover={{ y: -4, scale: 1.01 }}
                            className="rounded-2xl border border-[#dce9ff] bg-[#f5f9ff] p-5"
                        >
                            <p className="inline-flex items-center gap-2 rounded-full bg-[#e4eeff] px-3 py-1 text-xs font-bold text-[#0f3f9d]">
                                <MessageSquareText size={14} /> Mathematics Doubt Clearance Service
                            </p>
                            <p className="mt-3 text-sm text-slate-700">
                                Instant concept-level support for classroom topics, homework, and exam preparation.
                            </p>
                        </motion.div>
                        <motion.div
                            variants={cardVariants}
                            whileHover={{ y: -4, scale: 1.01 }}
                            className="rounded-2xl border border-[#dce9ff] bg-[#f5f9ff] p-5"
                        >
                            <p className="inline-flex items-center gap-2 rounded-full bg-[#e4eeff] px-3 py-1 text-xs font-bold text-[#0f3f9d]">
                                <Calculator size={14} /> Mathematics Exam Paper Solution Service
                            </p>
                            <p className="mt-3 text-sm text-slate-700">
                                For 5th Std to 10th Std students across State, CBSE, ICSE and NIOS board.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            <section className="px-6 pb-10 md:px-12">
                <div className="mx-auto max-w-6xl rounded-3xl border border-[#d7e8ff] bg-white p-6 shadow-sm md:p-8">
                    <h2 className="text-2xl font-black text-[#0f3f9d]">Program Tracks</h2>
                    <p className="mt-2 text-sm text-slate-600">Tap any program to view details.</p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {gradePrograms.map((item) => {
                            const isActive = activeProgram.name === item.name;
                            return (
                                <motion.button
                                    key={item.name}
                                    type="button"
                                    whileHover={{ y: -4 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setActiveProgram(item)}
                                    className={`rounded-2xl border p-4 text-left transition ${
                                        isActive
                                            ? 'border-[#0f3f9d] bg-[#edf4ff] shadow-[0_10px_25px_-18px_rgba(15,63,157,0.8)]'
                                            : 'border-[#d7e8ff] bg-[#f8fbff]'
                                    }`}
                                >
                                    <p className="inline-flex items-center gap-2 text-sm font-black text-[#0f3f9d]">
                                        <School size={15} /> {item.name}
                                    </p>
                                    <p className="mt-1 text-xs font-semibold text-slate-700">{item.grade}</p>
                                </motion.button>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeProgram.name}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25 }}
                            className="mt-5 rounded-2xl border border-[#cfe4ff] bg-gradient-to-r from-[#f3f8ff] to-[#eef5ff] p-5"
                        >
                            <p className="text-lg font-black text-[#0f3f9d]">{activeProgram.name}</p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">{activeProgram.grade}</p>
                            <p className="mt-2 text-sm text-slate-700">{activeProgram.board}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            <section className="px-6 py-12 md:px-12">
                <div className="mx-auto max-w-6xl rounded-3xl border border-[#cfe4ff] bg-white p-6 shadow-sm md:p-8">
                    <h2 className="text-2xl font-black text-[#0f3f9d]">About Our Subject Experts</h2>
                    <p className="mt-3 text-sm text-slate-700">
                        &quot;Mathematics is the poetry of logic, revealing beauty and elegance in the language of numbers.&quot;
                    </p>
                    <div className="mt-6 grid gap-5 md:grid-cols-2">
                        <motion.article
                            whileHover={{ y: -5 }}
                            className="rounded-2xl border border-[#dce9ff] bg-[#f7fbff] p-5"
                        >
                            <div className="mb-4 overflow-hidden rounded-xl">
                                <img src={headOfMaths} alt="Prof. Samadhan Murkute" className="h-52 w-full object-cover" />
                            </div>
                            <p className="inline-flex items-center gap-2 text-sm font-black text-[#0f3f9d]">
                                <UserCheck size={15} /> Prof. Samadhan Murkute
                            </p>
                            <p className="mt-1 text-xs font-semibold text-slate-700">D.Ed | B.Ed | M.Ed | Mathematics Specialist</p>
                            <p className="mt-3 text-sm text-slate-700">
                                Head of Mathematics at Ganitwala, known for practical and engaging teaching methods that build strong
                                fundamentals and real confidence.
                            </p>
                        </motion.article>
                        <motion.article
                            whileHover={{ y: -5 }}
                            className="rounded-2xl border border-[#dce9ff] bg-[#f7fbff] p-5"
                        >
                            <div className="mb-4 overflow-hidden rounded-xl">
                                <img src={productManager} alt="Mr. Deepak Sonwane" className="h-52 w-full object-cover" />
                            </div>
                            <p className="inline-flex items-center gap-2 text-sm font-black text-[#0f3f9d]">
                                <Sparkles size={15} /> Mr. Deepak Sonwane
                            </p>
                            <p className="mt-1 text-xs font-semibold text-slate-700">
                                IITian | COEPian | Product Manager | Counsellor | Full Stack Developer | Business Analyst | Agriculturalist
                            </p>
                            <p className="mt-3 text-sm text-slate-700">
                                A dedicated mathematics expert focused on simplifying complex topics and guiding students through consistent
                                academic growth.
                            </p>
                        </motion.article>
                    </div>
                </div>
            </section>

            <section className="px-6 pb-10 md:px-12">
                <div className="mx-auto max-w-6xl rounded-3xl border border-[#d7e8ff] bg-white p-6 shadow-sm md:p-8">
                    <h2 className="text-2xl font-black text-[#0f3f9d]">Learning in Action</h2>
                    <div className="mt-5 grid gap-4 md:grid-cols-3">
                        {learningGallery.map((item, idx) => (
                            <motion.article
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.35, delay: idx * 0.08 }}
                                whileHover={{ y: -4 }}
                                className="overflow-hidden rounded-2xl border border-[#dce9ff] bg-[#f9fcff]"
                            >
                                <img src={item.image} alt={item.title} className="h-48 w-full object-cover" />
                                <div className="p-4">
                                    <p className="text-sm font-bold text-[#0f3f9d]">{item.title}</p>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 pb-16 md:px-12">
                <div className="mx-auto max-w-6xl rounded-3xl border border-[#d7e8ff] bg-white p-6 shadow-sm md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-2xl font-black text-[#0f3f9d]">Testimonials</h2>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                                className="rounded-full border border-[#cfe4ff] bg-white p-2 text-[#0f3f9d] hover:bg-[#edf4ff]"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                                className="rounded-full border border-[#cfe4ff] bg-white p-2 text-[#0f3f9d] hover:bg-[#edf4ff]"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.article
                            key={activeTestimonial}
                            initial={{ opacity: 0, x: 28 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -28 }}
                            transition={{ duration: 0.28 }}
                            className="mt-5 rounded-2xl border border-[#d7e8ff] bg-[#f8fbff] p-5"
                        >
                            <p className="text-sm text-slate-700">{testimonials[activeTestimonial].quote}</p>
                            <p className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#0f3f9d]">
                                <CheckCircle2 size={13} /> {testimonials[activeTestimonial].author}
                            </p>
                        </motion.article>
                    </AnimatePresence>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {testimonials.map((_, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setActiveTestimonial(idx)}
                                className={`h-2.5 rounded-full transition-all ${
                                    idx === activeTestimonial ? 'w-7 bg-[#0f3f9d]' : 'w-2.5 bg-[#c3d8fa]'
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FoundationMathematics;
