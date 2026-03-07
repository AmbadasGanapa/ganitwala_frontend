import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { CalendarDays, CheckCircle2, FileText, GraduationCap, MailCheck, Rocket, Sparkles, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import welcomeKit from '../assets/Kit.jpg';
import heroBackdrop from '../assets/Photo1.jpg';

const offerCards = [
    {
        title: 'Ganitwala Internship Program',
        description: 'Real mentorship, structured milestones, and a portfolio-driven internship experience.',
        highlight: 'Mentor + Project',
        icon: <Sparkles size={20} />,
    },
    {
        title: 'Skill-Based Tracks',
        description: 'Choose your internship domain, role, and timeline built around real deliverables.',
        highlight: 'Role Focused',
        icon: <GraduationCap size={20} />,
    },
    {
        title: 'Guaranteed Feedback',
        description: 'Weekly reviews and measurable growth with completion certification.',
        highlight: 'Weekly Review',
        icon: <CheckCircle2 size={20} />,
    },
];

const pathwaySteps = [
    { title: 'Apply', description: 'Submit your internship form and preferred start date.' },
    { title: 'Admin Review', description: 'Our team verifies eligibility and approves.' },
    { title: 'Offer Letter', description: 'Receive official offer letter by email.' },
    { title: 'Internship Starts', description: 'Begin on your chosen date with a mentor.' },
    { title: 'Completion Letter', description: 'Receive completion letter anytime after internship.' },
];

const durationOptions = ['1 Month', '2 Months', '3 Months', '6 Months'];
const genderOptions = ['Female', 'Male', 'Other', 'Prefer not to say'];
const inputClass = 'internship-input';
const getInitialFormData = () => ({
    full_name: '',
    contact_number: '',
    email: '',
    dob: '',
    address: '',
    gender: genderOptions[0],
    parent_name: '',
    parent_mobile_number: '',
    education: '',
    college_university: '',
    role: '',
    internship_domain: '',
    duration: durationOptions[2],
    start_date: '',
    end_date: '',
    purpose: '',
    skills: '',
});

const Internship = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({ first_name: '', last_name: '', email: '', phone_number: '' });
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState(getInitialFormData());

    const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);
    const heroBackgroundStyle = useMemo(
        () => ({
            backgroundImage: `linear-gradient(122deg, rgba(2, 6, 23, 0.9), rgba(15, 23, 42, 0.84) 40%, rgba(3, 105, 161, 0.72)), url(${heroBackdrop})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }),
        [],
    );

    const refreshAccessToken = async () => {
        const refreshToken = localStorage.getItem('refresh_token');
        if (!refreshToken) return null;
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/token/refresh/', { refresh: refreshToken });
            const nextAccess = response.data?.access || '';
            if (nextAccess) {
                localStorage.setItem('access_token', nextAccess);
                return nextAccess;
            }
        } catch {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
        }
        return null;
    };

    useEffect(() => {
        const fetchProfile = async () => {
            let token = localStorage.getItem('access_token');
            if (!token) return;
            try {
                const response = await axios.get('http://127.0.0.1:8000/api/profile/', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const profilePayload = {
                    first_name: response.data.first_name || '',
                    last_name: response.data.last_name || '',
                    email: response.data.email || '',
                    phone_number: response.data.phone_number || '',
                };
                setProfile(profilePayload);
                const derivedName = `${profilePayload.first_name} ${profilePayload.last_name}`.trim();
                setFormData((prev) => ({
                    ...prev,
                    full_name: derivedName || prev.full_name,
                    email: profilePayload.email || prev.email,
                    contact_number: profilePayload.phone_number || prev.contact_number,
                }));
            } catch (err) {
                if (err.response?.status === 401) {
                    token = await refreshAccessToken();
                    if (!token) return;
                    try {
                        const retry = await axios.get('http://127.0.0.1:8000/api/profile/', {
                            headers: { Authorization: `Bearer ${token}` },
                        });
                        const profilePayload = {
                            first_name: retry.data.first_name || '',
                            last_name: retry.data.last_name || '',
                            email: retry.data.email || '',
                            phone_number: retry.data.phone_number || '',
                        };
                        setProfile(profilePayload);
                        const derivedName = `${profilePayload.first_name} ${profilePayload.last_name}`.trim();
                        setFormData((prev) => ({
                            ...prev,
                            full_name: derivedName || prev.full_name,
                            email: profilePayload.email || prev.email,
                            contact_number: profilePayload.phone_number || prev.contact_number,
                        }));
                    } catch {
                        // Keep page open for visitors even when session is invalid.
                    }
                }
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        if (!formData.full_name || !formData.contact_number || !formData.email) {
            setError('Please fill full name, contact number, and email.');
            return;
        }
        if (!formData.role) {
            setError('Please enter the internship role you want on the offer letter.');
            return;
        }
        if (!formData.internship_domain || !formData.duration || !formData.start_date || !formData.end_date) {
            setError('Please select domain, duration, start date, and end date.');
            return;
        }
        if (formData.start_date && formData.end_date && formData.end_date < formData.start_date) {
            setError('End date cannot be before start date.');
            return;
        }

        let token = localStorage.getItem('access_token');
        if (!token) {
            navigate('/login', { state: { from: '/internship' } });
            return;
        }

        const payload = {
            full_name: formData.full_name,
            contact_number: formData.contact_number,
            email: formData.email,
            dob: formData.dob || null,
            address: formData.address,
            gender: formData.gender,
            parent_name: formData.parent_name,
            parent_mobile_number: formData.parent_mobile_number,
            education: formData.education,
            college_university: formData.college_university,
            role: formData.role,
            internship_domain: formData.internship_domain,
            duration: formData.duration,
            start_date: formData.start_date,
            end_date: formData.end_date,
            purpose: formData.purpose,
            skills: formData.skills,
        };

        try {
            setSubmitting(true);
            try {
                await axios.post('http://127.0.0.1:8000/api/internships/apply/', payload, {
                    headers: { Authorization: `Bearer ${token}` },
                });
            } catch (err) {
                if (err.response?.status === 401) {
                    token = await refreshAccessToken();
                    if (!token) {
                        navigate('/login', { state: { from: '/internship' } });
                        return;
                    }
                    await axios.post('http://127.0.0.1:8000/api/internships/apply/', payload, {
                        headers: { Authorization: `Bearer ${token}` },
                    });
                } else {
                    throw err;
                }
            }
            setMessage('Application submitted successfully. Thank you for applying.');
            setShowSuccessPopup(true);
            setFormData(getInitialFormData());
        } catch (err) {
            if (err.response?.data?.internship_number?.length) {
                setError(err.response.data.internship_number[0]);
            } else {
                setError('Unable to submit application. Please try again.');
            }
        } finally {
            setSubmitting(false);
        }
    };

    const displayName = `${profile.first_name} ${profile.last_name}`.trim() || 'Student';

    return (
        <section className="relative overflow-hidden bg-slate-950" style={heroBackgroundStyle}>
            <div className="internship-grid-overlay pointer-events-none absolute inset-0 opacity-45" />
            <div className="pointer-events-none absolute inset-0 bg-slate-950/45" />
            <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl internship-orbit-slow" />
            <div className="pointer-events-none absolute right-6 top-24 h-64 w-64 rounded-full bg-sky-300/25 blur-3xl internship-orbit-reverse" />
            <div className="pointer-events-none absolute bottom-16 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl internship-orbit-slow" />

            <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-16 lg:flex-row lg:items-center">
                <div className="relative flex-1 space-y-6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/35 bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-100 pulse-soft backdrop-blur">
                        <Rocket size={14} /> Internship Applications Open
                    </div>
                    <h1 className="text-4xl font-black text-white md:text-5xl">
                        Launch your internship journey with Ganitwala Academy
                    </h1>
                    <p className="text-lg text-slate-100/90">
                        Hands-on projects, real mentorship, and official offer & completion letters. Apply once, get reviewed,
                        and start on your preferred date.
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-100">
                        <div className="float-slow flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 shadow-sm ring-1 ring-white/10 backdrop-blur-md">
                            <Users size={16} className="text-cyan-200" />
                            1:1 Mentor Support
                        </div>
                        <div className="float-slower flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 shadow-sm ring-1 ring-white/10 backdrop-blur-md">
                            <FileText size={16} className="text-emerald-300" />
                            Offer + Completion Letters
                        </div>
                        <div className="float-slow flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 shadow-sm ring-1 ring-white/10 backdrop-blur-md">
                            <MailCheck size={16} className="text-amber-300" />
                            Email Updates
                        </div>
                    </div>
                </div>

                <div className="relative flex-1">
                    <div className="absolute -left-6 -top-8 h-28 w-28 rounded-3xl bg-cyan-300/20 blur-2xl" />
                    <div className="absolute -bottom-10 right-4 h-32 w-32 rounded-full bg-emerald-300/20 blur-2xl" />
                    <div className="internship-panel tilt-card reveal-up rounded-3xl p-6">
                        <h2 className="text-xl font-bold text-white">Internship Highlights</h2>
                        <div className="mt-5 grid gap-4">
                            {offerCards.map((card) => (
                                <div key={card.title} className="internship-card-pop flex items-start gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 transition-shadow hover:shadow-lg">
                                    <div className="rounded-xl bg-white/90 p-2 text-indigo-700 shadow-sm">{card.icon}</div>
                                    <div>
                                        <p className="text-sm font-bold text-white">{card.title}</p>
                                        <p className="text-xs text-slate-200">{card.description}</p>
                                        <span className="mt-2 inline-flex rounded-full bg-cyan-100 px-2 py-1 text-[10px] font-bold text-cyan-900">
                                            {card.highlight}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-12 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="internship-panel reveal-up rounded-3xl p-8">
                    <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-cyan-200">
                        <CalendarDays size={16} /> Internship Application
                    </div>
                    <h2 className="mt-3 text-2xl font-black text-white">Apply as {displayName}</h2>
                    <p className="mt-2 text-sm text-slate-200">
                        Fill in your details and preferred start date. The admin team will approve and send the offer letter by email.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">Personal Information</p>
                        <div className="grid gap-4 md:grid-cols-2">
                            <input
                                type="text"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                placeholder="Full Name"
                                className={inputClass}
                                required
                            />
                            <input
                                type="text"
                                name="contact_number"
                                value={formData.contact_number}
                                onChange={handleChange}
                                placeholder="Contact Number"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email"
                                className={inputClass}
                                required
                            />
                            <input
                                type="date"
                                name="dob"
                                value={formData.dob}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </div>

                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Address"
                            className={inputClass}
                        />

                        <div className="grid gap-4 md:grid-cols-2">
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                {genderOptions.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                            <input
                                type="text"
                                name="parent_name"
                                value={formData.parent_name}
                                onChange={handleChange}
                                placeholder="Parent Name"
                                className={inputClass}
                            />
                        </div>

                        <p className="pt-2 text-xs font-semibold uppercase tracking-wider text-cyan-200">Academic Information</p>
                        <div className="grid gap-4 md:grid-cols-2">
                            <input
                                type="text"
                                name="parent_mobile_number"
                                value={formData.parent_mobile_number}
                                onChange={handleChange}
                                placeholder="Parent Mobile Number"
                                className={inputClass}
                            />
                            <input
                                type="text"
                                name="education"
                                value={formData.education}
                                onChange={handleChange}
                                placeholder="Education"
                                className={inputClass}
                            />
                        </div>

                        <input
                            type="text"
                            name="college_university"
                            value={formData.college_university}
                            onChange={handleChange}
                            placeholder="College / University Name"
                            className={inputClass}
                        />

                        <p className="pt-2 text-xs font-semibold uppercase tracking-wider text-cyan-200">Internship Preferences</p>
                        <div className="grid gap-4 md:grid-cols-2">
                            <input
                                type="text"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                placeholder="Role (e.g. Software Developer Intern)"
                                className={inputClass}
                                required
                            />
                            <input
                                type="text"
                                name="internship_domain"
                                value={formData.internship_domain}
                                onChange={handleChange}
                                placeholder="Internship Domain"
                                className={inputClass}
                                required
                            />
                            <select
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                {durationOptions.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <input
                                type="date"
                                name="start_date"
                                min={minDate}
                                value={formData.start_date}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                            <input
                                type="date"
                                name="end_date"
                                min={formData.start_date || minDate}
                                value={formData.end_date}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>

                        <textarea
                            name="purpose"
                            value={formData.purpose}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Purpose (describe your internship goals)"
                            className={inputClass}
                        />

                        <textarea
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            rows={2}
                            placeholder="Skills (e.g. MS Office, Teaching, Python)"
                            className={inputClass}
                        />

                        {error && <p className="rounded-xl border border-rose-300/40 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">{error}</p>}
                        <button
                            type="submit"
                            disabled={submitting}
                            className="internship-btn inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-bold text-white transition-all"
                        >
                            {submitting ? 'Submitting...' : 'Submit Application'}
                        </button>
                    </form>
                </div>

                <div className="space-y-6">
                    <div className="internship-panel rounded-3xl p-6">
                        <h3 className="text-lg font-bold text-white">How it Works</h3>
                        <div className="mt-4 space-y-4">
                            {pathwaySteps.map((step, index) => (
                                <div key={step.title} className="internship-card-pop flex gap-3 rounded-2xl border border-white/15 bg-white/10 p-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-100 text-sm font-bold text-cyan-900">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">{step.title}</p>
                                        <p className="text-xs text-slate-200">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="internship-panel rounded-3xl p-6">
                        <h3 className="text-lg font-bold text-white">Welcome Kit for Interns</h3>
                        <p className="mt-2 text-sm text-slate-200">
                            Every selected intern receives a welcome kit with essentials to kickstart the journey.
                        </p>
                        <div className="mt-4 flex justify-center overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-3">
                            <img
                                src={welcomeKit}
                                alt="Ganitwala internship welcome kit"
                                className="image-float h-56 w-full max-w-sm rounded-xl object-cover object-center"
                            />
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-white">
                            <span className="rounded-full bg-indigo-500/25 px-3 py-1 text-indigo-100">Notebook</span>
                            <span className="rounded-full bg-emerald-500/25 px-3 py-1 text-emerald-100">Pen Set</span>
                            <span className="rounded-full bg-amber-500/25 px-3 py-1 text-amber-100">Drinkware</span>
                            <span className="rounded-full bg-slate-500/30 px-3 py-1 text-slate-100">Essentials</span>
                        </div>
                    </div>

                    <div className="internship-panel rounded-3xl p-6 text-white">
                        <h3 className="text-lg font-bold">Need help?</h3>
                        <p className="mt-2 text-sm text-slate-200">
                            Contact the internship coordinator for guidance on track selection, scheduling, or letters.
                        </p>
                        <button
                            onClick={() => navigate('/contact')}
                            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                        >
                            Contact Support
                        </button>
                    </div>
                </div>
            </div>

            {showSuccessPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4">
                    <div className="internship-panel w-full max-w-md rounded-2xl p-6 text-center">
                        <p className="text-lg font-bold text-white">Application Submitted</p>
                        <p className="mt-2 text-sm text-slate-200">
                            {message}
                        </p>
                        <p className="mt-2 text-xs text-cyan-200">
                            A confirmation email has been sent to your registered email.
                        </p>
                        <button
                            type="button"
                            onClick={() => setShowSuccessPopup(false)}
                            className="internship-btn mt-5 rounded-xl px-5 py-2 text-sm font-semibold text-white"
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Internship;
