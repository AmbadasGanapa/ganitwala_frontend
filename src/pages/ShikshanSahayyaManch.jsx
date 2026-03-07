import { useEffect, useState } from 'react';
import axios from 'axios';
import QRCode from "../assets/QRCode.png";
import { motion } from 'framer-motion';
import CLEO from "../assets/CLEO.png";
import { HeartHandshake, IndianRupee, QrCode, ShieldCheck, Target, Users } from 'lucide-react';

const recipients = [
    {
        title: 'Economically Weaker Students',
        image: 'https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?auto=format&fit=crop&w=900&q=80',
        info: 'Support for fees, books, and essential learning resources.',
    },
    {
        title: 'Orphan Students',
        image: 'https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=900&q=80',
        info: 'Educational assistance with mentoring and long-term guidance.',
    },
    {
        title: 'Son/Daughter of Farmer',
        image: 'https://picsum.photos/seed/son-daughter-of-farmer/900/600',
        info: 'Scholarships to reduce family financial pressure.',
    },
    {
        title: 'Son/Daughter of Military Personnel',
        image: 'https://images.unsplash.com/photo-1541872705-1f73c6400ec9?auto=format&fit=crop&w=900&q=80',
        info: 'Continuity support despite transfer and mobility challenges.',
    },
    {
        title: 'Students with Disabilities',
        image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80',
        info: 'Inclusive support through accessibility and assistive resources.',
    },
];

const expenses = [
    { title: 'Tuition Fees', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80', info: 'Direct fee support for uninterrupted education.' },
    { title: 'Hostel Expenses', image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80', info: 'Safe and stable living support for students.' },
    { title: 'Food Expenses', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80', info: 'Daily nutrition for healthy learning outcomes.' },
    { title: 'Travel Expenses', image: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=900&q=80', info: 'Transport support for regular class attendance.' },
    { title: 'Uniform Expenses', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80', info: 'Uniform and essentials for school readiness.' },
    { title: 'Books and Stationary Expenses', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80', info: 'Core study materials and exam preparation items.' },
    { title: 'Laptop/Tablet Funds', image: 'https://picsum.photos/seed/laptop-tablet-funds/900/600', info: 'Digital devices for modern learning access.' },
    { title: 'Mobile Funds', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80', info: 'Basic mobile access for learning communication.' },
    { title: 'Mobile Recharge', image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80', info: 'Internet connectivity for classes and updates.' },
    { title: 'Certifications', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80', info: 'Certification support for career progression.' },
];

const initialForm = {
    full_name: '',
    phone_number: '',
    email: '',
    city: '',
    donor_type: 'INDIVIDUAL',
    donation_amount: '',
    payment_mode: 'UPI',
    donation_purpose: '',
    transaction_reference: '',
    message: '',
    whatsapp_for_receipt: true,
    whatsapp_number: '',
};

const ShikshanSahayyaManch = () => {
    const [form, setForm] = useState(initialForm);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [donationGivers, setDonationGivers] = useState([]);

    const onChange = (key, value) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const fetchDonationGivers = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/donation-givers/');
            setDonationGivers(response.data || []);
        } catch {
            setDonationGivers([]);
        }
    };

    useEffect(() => {
        fetchDonationGivers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccess('');

        try {
            await axios.post('http://127.0.0.1:8000/api/donation-givers/', {
                ...form,
                donation_amount: form.donation_amount ? Number(form.donation_amount) : null,
                whatsapp_number: form.whatsapp_for_receipt ? form.whatsapp_number : '',
            });
            setSuccess('Thank you for your support. Your details are submitted successfully.');
            setForm(initialForm);
            fetchDonationGivers();
        } catch (submitError) {
            if (submitError.response?.data) {
                const data = submitError.response.data;
                const message = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join(' ');
                setError(message || 'Unable to submit donation details.');
            } else {
                setError('Unable to submit donation details. Please try again.');
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-100 via-blue-50 to-indigo-50 text-slate-900">
            <section className="bg-gradient-to-r from-indigo-900 via-blue-800 to-cyan-700 px-6 py-20 text-white md:px-12">
                <div className="mx-auto max-w-7xl">
                    <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold">
                        <HeartHandshake size={14} /> Ganitwala Presents
                    </p>
                    <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">Shikshan Sahayya Manch</h1>
                    <p className="mt-6 max-w-4xl text-lg text-sky-100">
                        &quot;Education is the key that unlocks doors, empowers minds, and transforms futures.&quot;
                    </p>
                    <p className="mt-1 text-sm text-sky-200">- Unknown</p>
                </div>
            </section>

            <section className="px-6 py-16 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8 grid gap-4 sm:grid-cols-3">
                        <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 14 }} className="rounded-2xl border border-indigo-300 bg-gradient-to-br from-indigo-100 to-indigo-50 p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">Core Aim</p>
                            <p className="mt-2 text-sm text-slate-700">Equal educational access for deserving students.</p>
                        </motion.div>
                        <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 14 }} transition={{ delay: 0.08 }} className="rounded-2xl border border-cyan-300 bg-gradient-to-br from-cyan-100 to-cyan-50 p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-wider text-cyan-700">Approach</p>
                            <p className="mt-2 text-sm text-slate-700">Financial aid + mentorship + inclusive support.</p>
                        </motion.div>
                        <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 14 }} transition={{ delay: 0.16 }} className="rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-100 to-emerald-50 p-5 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Outcome</p>
                            <p className="mt-2 text-sm text-slate-700">Sustainable impact for students and families.</p>
                        </motion.div>
                    </div>
                    <div className="rounded-3xl border border-indigo-300 bg-gradient-to-r from-indigo-900 via-blue-900 to-cyan-800 p-8 shadow-xl">
                        <p className="text-center text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">Mission and Vision Framework</p>
                        <p className="mx-auto mt-3 max-w-3xl text-center text-sm text-blue-100">
                            We combine community support, strategic aid, and long-term mentoring to drive educational equity at scale.
                        </p>
                        <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -18 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-md"
                    >
                        <p className="text-xs font-bold uppercase tracking-wider text-cyan-200">Our Mission</p>
                        <p className="mt-3 text-slate-100">
                            To empower individuals and communities through meaningful donations, fostering sustainable development, education and well-being for all.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 18 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-md"
                    >
                        <p className="text-xs font-bold uppercase tracking-wider text-cyan-200">Our Vision</p>
                        <p className="mt-3 text-slate-100">
                            We envision a world where every person has access to the resources they need to thrive. Through strategic donations, we aim to create positive and lasting impacts for generations.
                        </p>
                    </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 py-16 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="mx-auto max-w-7xl rounded-3xl border border-cyan-200 bg-gradient-to-r from-cyan-50 via-white to-indigo-50 p-8 shadow-lg"
                >
                    <h2 className="text-3xl font-black">About Initiative</h2>
                    <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-indigo-700">
                        Broad Summary: Inclusive support ecosystem for high-need learners.
                    </p>
                    <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
                        <p>
                            Our initiative is committed to uplifting economically disadvantaged students, orphans, children of farmers, military personnel, and individuals with disabilities by providing opportunities for education and support they may not otherwise access.
                        </p>
                        <p>
                            We believe education is a fundamental right. Our team works to remove barriers so that each child can thrive academically and personally, regardless of financial, social, or physical limitations.
                        </p>
                        <p>
                            Financial support covers tuition, educational materials, and essential expenses. We also provide mentorship and guidance for students who need structured emotional and academic support.
                        </p>
                        <p>
                            Overall, this initiative is driven by equity and social justice so that every learner can pursue educational dreams and build a brighter future.
                        </p>
                    </div>
                </motion.div>
            </section>

            <section className="px-6 py-16 md:px-12">
                <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
                    <div className="rounded-3xl border border-indigo-300 bg-gradient-to-b from-white to-indigo-50 p-8 shadow-md">
                        <h3 className="text-2xl font-black">Educational Aid Recipients</h3>
                        <ul className="mt-5 grid gap-3 text-slate-700">
                            {recipients.map((item, idx) => (
                                <motion.li
                                    key={item.title}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="group relative flex items-center gap-3 overflow-visible rounded-xl border border-indigo-100 bg-white p-2 shadow-sm"
                                >
                                    <img src={item.image} alt={item.title} className="h-16 w-20 rounded-lg object-cover" />
                                    <div className="flex items-start gap-2 text-sm">
                                        <Users size={14} className="mt-1 text-indigo-600" />
                                        <span className="font-medium">{item.title}</span>
                                    </div>
                                    <div className="pointer-events-none absolute -top-2 left-24 z-20 hidden w-64 -translate-y-full rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 shadow-xl group-hover:block">
                                        <p className="font-semibold text-slate-900">{item.title}</p>
                                        <p className="mt-1">{item.info}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-3xl border border-cyan-300 bg-gradient-to-b from-white to-cyan-50 p-8 shadow-md">
                        <h3 className="text-2xl font-black">Educational Expenses Covered</h3>
                        <ul className="mt-5 grid gap-3 text-slate-700">
                            {expenses.map((item, idx) => (
                                <motion.li
                                    key={item.title}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ delay: idx * 0.04 }}
                                    className="group relative flex items-center gap-3 overflow-visible rounded-xl border border-cyan-100 bg-white p-2 shadow-sm"
                                >
                                    <img src={item.image} alt={item.title} className="h-14 w-20 rounded-lg object-cover" />
                                    <p className="text-sm font-medium">{item.title}</p>
                                    <div className="pointer-events-none absolute -top-2 left-24 z-20 hidden w-64 -translate-y-full rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 shadow-xl group-hover:block">
                                        <p className="font-semibold text-slate-900">{item.title}</p>
                                        <p className="mt-1">{item.info}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="px-6 py-16 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="mx-auto grid max-w-7xl gap-6 rounded-3xl border border-indigo-300 bg-gradient-to-r from-indigo-100 via-white to-cyan-100 p-8 shadow-lg md:grid-cols-[280px_1fr]"
                >
                    <img
                        src={CLEO}
                        alt="Mrs. Archana Tidke"
                        className="h-80 w-full rounded-2xl object-cover ring-4 ring-white"
                    />
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">Head of Shikshan Sahayya Manch</p>
                        <h3 className="mt-2 text-3xl font-black">Mrs. Archana Tidke</h3>
                        <p className="mt-1 text-sm font-semibold text-slate-700">BA (Gen) | MA (Social Work)</p>
                        <p className="mt-4 max-w-5xl text-slate-700">
                            Mrs. Archana Tidke Mam is the driving force behind Shikshan Sahayya Manch at Ganitwala. With strong social-work leadership and a passion for educational equity, she has designed and implemented initiatives that reduce financial burden for students and build pathways to academic excellence.
                        </p>
                    </div>
                </motion.div>
            </section>

            <section className="px-6 py-16 md:px-12">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.3fr]">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                    >
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                            <QrCode size={14} /> Scan QR for Donation
                        </div>
                        <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50">
                            <span className="text-center text-sm text-slate-500">
                                <img src={QRCode} alt="Img not found" ></img>
                            </span>
                        </div>
                        <p className="mt-5 text-sm text-slate-700">
                            You will get receipt within 24 hours on your WhatsApp (if provided).
                        </p>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        onSubmit={handleSubmit}
                        className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                    >
                        <h3 className="text-2xl font-black">Donation Giver Details</h3>
                        <p className="mt-1 text-sm text-slate-600">Submit your details to help us process your contribution and share acknowledgment.</p>

                        {error && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
                        {success && <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}

                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" placeholder="Full Name*" value={form.full_name} onChange={(e) => onChange('full_name', e.target.value)} required />
                            <div>
                                <input
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                                    placeholder="Phone Number* (e.g. +919876543210)"
                                    value={form.phone_number}
                                    onChange={(e) => onChange('phone_number', e.target.value)}
                                    pattern="^\+?[1-9]\d{7,14}$"
                                    title="Include country code, e.g. +919876543210"
                                    required
                                />
                                <p className="mt-1 text-[11px] text-slate-500">Include country code (e.g. +91...)</p>
                            </div>
                            <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" placeholder="Email" value={form.email} onChange={(e) => onChange('email', e.target.value)} />
                            <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" placeholder="City" value={form.city} onChange={(e) => onChange('city', e.target.value)} />
                            <select className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" value={form.donor_type} onChange={(e) => onChange('donor_type', e.target.value)}>
                                <option value="INDIVIDUAL">Individual</option>
                                <option value="ORGANIZATION">Organization</option>
                                <option value="ALUMNI">Alumni</option>
                                <option value="PARENT">Parent</option>
                                <option value="OTHER">Other</option>
                            </select>
                            <input type="number" min="0" className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" placeholder="Donation Amount (INR)" value={form.donation_amount} onChange={(e) => onChange('donation_amount', e.target.value)} />
                            <select className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" value={form.payment_mode} onChange={(e) => onChange('payment_mode', e.target.value)}>
                                <option value="UPI">UPI</option>
                                <option value="BANK_TRANSFER">Bank Transfer</option>
                                <option value="CASH">Cash</option>
                                <option value="CHEQUE">Cheque</option>
                                <option value="OTHER">Other</option>
                            </select>
                            <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" placeholder="Transaction Reference" value={form.transaction_reference} onChange={(e) => onChange('transaction_reference', e.target.value)} />
                        </div>

                        <input className="mt-4 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" placeholder="Donation Purpose (optional)" value={form.donation_purpose} onChange={(e) => onChange('donation_purpose', e.target.value)} />
                        <textarea rows={4} className="mt-4 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500" placeholder="Message (optional)" value={form.message} onChange={(e) => onChange('message', e.target.value)} />

                        <div className="mt-4 flex items-center gap-3">
                            <input id="wa" type="checkbox" checked={form.whatsapp_for_receipt} onChange={(e) => onChange('whatsapp_for_receipt', e.target.checked)} />
                            <label htmlFor="wa" className="text-sm text-slate-700">Send receipt on WhatsApp within 24 hours</label>
                        </div>

                        {form.whatsapp_for_receipt && (
                            <div>
                                <input
                                    className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                                    placeholder="WhatsApp Number (e.g. +919876543210)"
                                    value={form.whatsapp_number}
                                    onChange={(e) => onChange('whatsapp_number', e.target.value)}
                                    pattern="^\+?[1-9]\d{7,14}$"
                                    title="Include country code, e.g. +919876543210"
                                    required
                                />
                                <p className="mt-1 text-[11px] text-slate-500">Include country code (e.g. +91...)</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={submitting}
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-6 py-3 font-semibold text-white hover:bg-indigo-800 disabled:opacity-70"
                        >
                            <IndianRupee size={16} />
                            {submitting ? 'Submitting...' : 'Submit Donation Details'}
                        </button>

                        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                            <ShieldCheck size={14} />
                            Your submitted details are securely stored for acknowledgment and receipt processing.
                        </div>
                    </motion.form>
                </div>
            </section>

            <section className="bg-slate-900 px-6 py-16 text-white md:px-12">
                <div className="mx-auto max-w-7xl text-center">
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Core Commitment</p>
                    <h3 className="mt-2 text-3xl font-black">Education with Equity and Dignity</h3>
                    <p className="mx-auto mt-4 max-w-4xl text-slate-300">
                        This initiative stands for social justice, equal opportunity, and inclusive education so every learner can build a brighter future.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm"><Target size={14} className="mr-2 inline" /> Sustainable Development</span>
                        <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm"><Users size={14} className="mr-2 inline" /> Community Support</span>
                        <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm"><HeartHandshake size={14} className="mr-2 inline" /> Human-Centered Impact</span>
                    </div>
                </div>
            </section>

            <section className="px-6 py-16 md:px-12">
                <div className="mx-auto max-w-7xl rounded-3xl border border-amber-200 bg-gradient-to-b from-amber-50 to-white p-8 shadow-md">
                    <h3 className="text-3xl font-black text-slate-900">Wall of Gratitude</h3>
                    <p className="mt-1 text-lg font-semibold text-amber-700">Our Donation Givers</p>
                    <p className="mt-2 text-sm text-slate-600">
                        We sincerely thank all contributors who support this initiative.
                    </p>

                    <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                        <table className="min-w-full text-left text-sm">
                            <thead className="bg-slate-100 text-xs uppercase tracking-wider text-slate-600">
                                <tr>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">City</th>
                                    <th className="px-4 py-3">Contribution</th>
                                    <th className="px-4 py-3">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {donationGivers.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-5 text-center text-slate-500">
                                            Donation givers will appear here.
                                        </td>
                                    </tr>
                                ) : (
                                    donationGivers.map((giver) => (
                                        <tr key={giver.id} className="border-t border-slate-100">
                                            <td className="px-4 py-3 font-medium text-slate-900">{giver.full_name}</td>
                                            <td className="px-4 py-3 text-slate-700">{giver.city || '-'}</td>
                                            <td className="px-4 py-3 text-slate-700">
                                                {giver.donation_amount !== null && giver.donation_amount !== undefined
                                                    ? `INR ${Number(giver.donation_amount).toLocaleString('en-IN')}`
                                                    : '-'}
                                            </td>
                                            <td className="px-4 py-3 text-slate-700">
                                                {giver.created_at ? new Date(giver.created_at).toLocaleDateString('en-IN') : '-'}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ShikshanSahayyaManch;
