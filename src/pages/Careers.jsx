import { useState } from 'react';
import axios from 'axios';
import { ArrowRight, BriefcaseBusiness, CheckCircle2, MapPin, Send } from 'lucide-react';
import person1 from '../assets/HeadOfCareerCounselling.jpg';
import person2 from '../assets/HeadOfMaths.jpg';
import person3 from '../assets/productManager.jpg';
import person4 from '../assets/HeadOfSpokenEnglish.jpeg';
import person5 from '../assets/CFO.jpg';
import person6 from '../assets/HeadOfMBACounselling.jpg';
const initialFormData = {
    full_name: '',
    email: '',
    contact_number: '',
    address: '',
    city: '',
    state: '',
    country: '',
    gender: '',
    dob: '',
    education: '',
    has_experience: false,
    experience_years: '',
    applied_role: '',
    custom_role: '',
    certificate: '',
    portfolio: '',
    summary: '',
    resume: null,
    declaration_accepted: false,
    declaration_name: '',
};

const positionOptions = [
    'Mathematics Teacher',
    'Science Teacher',
    'Academic Counsellor',
    'Frontend Developer',
    'Backend Developer',
    'Graphic Designer',
    'Other',
];

const genderOptions = ['Female', 'Male', 'Other', 'Prefer not to say'];
const heroPeople = [
    { image: person1, className: 'top-8 left-8 md:top-10 md:left-16' },
    { image: person2, className: 'top-10 right-8 md:top-16 md:right-20' },
    { image: person3, className: 'top-1/2 left-3 -translate-y-1/2 md:left-50' },
    { image: person5, className: 'top-1/2 right-3 -translate-y-1/2 md:right-50' },
    { image: person6, className: 'bottom-8 left-1/4' },
    { image: person4, className: 'bottom-10 right-1/4' },
];

const recruitmentSteps = [
    'Application Submission',
    'Application Review by HR at Ganitwala',
    'If Requirement matches shortlists or schedules interview',
    'Interview',
    'Offer Letter',
    'Joining',
];

const Careers = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const selectedRole = formData.applied_role === 'Other' ? formData.custom_role.trim() : formData.applied_role;

    const handleChange = (e) => {
        const { name, type, value, checked, files } = e.target;
        if (type === 'checkbox') {
            setFormData((prev) => ({ ...prev, [name]: checked }));
            return;
        }
        if (type === 'file') {
            setFormData((prev) => ({ ...prev, [name]: files?.[0] || null }));
            return;
        }
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!formData.full_name || !formData.email || !formData.contact_number || !selectedRole || !formData.resume) {
            setError('Please fill required fields and upload resume.');
            return;
        }
        if (formData.has_experience && !formData.experience_years) {
            setError('Please enter experience years.');
            return;
        }
        if (!formData.declaration_accepted) {
            setError('Please accept declaration.');
            return;
        }
        if (!formData.declaration_name || !formData.declaration_name.trim()) {
            setError('Please enter full name in declaration sign.');
            return;
        }

        try {
            setSubmitting(true);
            const payload = new FormData();
            payload.append('full_name', formData.full_name);
            payload.append('email', formData.email);
            payload.append('contact_number', formData.contact_number);
            payload.append('address', formData.address);
            payload.append('city', formData.city);
            payload.append('state', formData.state);
            payload.append('country', formData.country);
            payload.append('gender', formData.gender);
            payload.append('dob', formData.dob || '');
            payload.append('education', formData.education);
            payload.append('has_experience', formData.has_experience ? 'true' : 'false');
            if (formData.has_experience) {
                payload.append('experience_years', String(formData.experience_years));
            }
            payload.append('applied_role', selectedRole);
            payload.append('certificate', formData.certificate);
            payload.append('portfolio', formData.portfolio);
            payload.append('summary', formData.summary);
            payload.append('resume', formData.resume);
            payload.append('declaration_accepted', formData.declaration_accepted ? 'true' : 'false');
            payload.append('declaration_name', formData.declaration_name);

            await axios.post('http://127.0.0.1:8000/api/careers/apply/', payload, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            setSuccess(`Application submitted successfully for ${selectedRole}. Confirmation email sent.`);
            setFormData(initialFormData);
        } catch (err) {
            const responseData = err.response?.data;
            let backendError = responseData?.detail;
            if (!backendError && responseData && typeof responseData === 'object') {
                const firstErrorKey = Object.keys(responseData)[0];
                const firstErrorValue = responseData[firstErrorKey];
                backendError = Array.isArray(firstErrorValue) ? firstErrorValue[0] : String(firstErrorValue);
            }
            if (!backendError && typeof responseData === 'string') {
                backendError = responseData;
            }
            if (!backendError && err.message) {
                backendError = err.message;
            }
            setError(backendError || 'Unable to submit application. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="bg-[#f3f7fd]">
            <div className="mx-auto max-w-[92rem] px-4 py-10 md:px-8 md:py-14">
                <div className="relative overflow-hidden rounded-[2.2rem] border border-[#dbe6f5] bg-[#eef4fb] px-5 py-12 shadow-[0_24px_60px_rgba(30,64,175,0.08)] md:px-10 md:py-16">
                    <div className="pointer-events-none absolute -left-20 top-16 h-56 w-56 rounded-full bg-[#bdd9ff]/80" />
                    <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-bl-[7rem] bg-[#c3d9f7]" />
                    <div className="pointer-events-none absolute bottom-4 left-1/3 h-36 w-36 rounded-full bg-[#d7e6ff]/70" />
                    {heroPeople.map((item, index) => (
                        <div
                            key={`${item.className}-${index}`}
                            className={`absolute ${item.className} hidden h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-white shadow-md md:flex`}
                        >
                            <img src={item.image} alt="Career team" className="h-full w-full rounded-full object-cover" />
                        </div>
                    ))}
                    <div className="relative mx-auto max-w-2xl text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#46658e]">Careers at Ganitwala</p>
                        <h1 className="mt-3 text-4xl font-black leading-tight text-[#0f172a] md:text-6xl">
                            Be a part of
                            <br />
                            something great
                        </h1>
                        
                        <a
                            href="#career-form"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1e293b]"
                        >
                            See open roles <ArrowRight size={15} />
                        </a>
                        
                    </div>
                    
                </div>

                <div id="career-form" className="relative mt-10 overflow-hidden rounded-3xl border border-[#d6e2f2] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] md:p-8 lg:p-10">
                    <div className="pointer-events-none absolute -left-16 top-20 h-56 w-56 rounded-full bg-[#d9ebff]/70 blur-2xl float-slow" />
                    <div className="pointer-events-none absolute right-0 top-8 h-52 w-52 rounded-full bg-[#d0def4]/80 blur-2xl float-slower" />
                    <div className="relative mb-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5677a3]">Job Application Form</p>
                    </div>
                    
                    <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                        <form onSubmit={handleSubmit} className="grid gap-4">
                            <div className="grid gap-4 md:grid-cols-3">
                                <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} placeholder="Name *" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" required />
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email *" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" required />
                                <input type="text" name="contact_number" value={formData.contact_number} onChange={handleChange} placeholder="Contact No. *" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" required />
                            </div>

                            <textarea name="address" value={formData.address} onChange={handleChange} rows={2} placeholder="Address" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" />

                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="relative">
                                    <MapPin className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6b83a5]" size={16} />
                                    <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" className="w-full rounded-xl border border-[#cfdbeb] bg-[#f8fbff] py-3 pl-9 pr-4 text-sm outline-none" />
                                </div>
                                <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" />
                                <input type="text" name="country" value={formData.country} onChange={handleChange} placeholder="Country" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" />
                            </div>

                            <div className="grid gap-4 md:grid-cols-3">
                                <select name="gender" value={formData.gender} onChange={handleChange} className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none">
                                    <option value="">Gender</option>
                                    {genderOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                                </select>
                                <div className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-3 py-2">
                                    <label className="block text-xs font-semibold text-[#5a7397]">Date of Birth</label>
                                    <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="mt-1 w-full bg-transparent px-1 py-1 text-sm outline-none" />
                                </div>
                                <input type="text" name="education" value={formData.education} onChange={handleChange} placeholder="Education" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" />
                            </div>

                            <div className="grid gap-4 md:grid-cols-3">
                                <select name="applied_role" value={formData.applied_role} onChange={handleChange} className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" required>
                                    <option value="">Applied Role *</option>
                                    {positionOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                                </select>
                                <select name="has_experience" value={formData.has_experience ? 'yes' : 'no'} onChange={(e) => setFormData((prev) => ({ ...prev, has_experience: e.target.value === 'yes' }))} className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none">
                                    <option value="no">Experience: No</option>
                                    <option value="yes">Experience: Yes</option>
                                </select>
                                {formData.has_experience && (
                                    <input type="number" min="1" name="experience_years" value={formData.experience_years} onChange={handleChange} placeholder="Experience years *" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" />
                                )}
                            </div>

                            {formData.applied_role === 'Other' && (
                                <input type="text" name="custom_role" value={formData.custom_role} onChange={handleChange} placeholder="Enter your custom role *" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" required />
                            )}

                            <div className="grid gap-4 md:grid-cols-2">
                                <input type="text" name="certificate" value={formData.certificate} onChange={handleChange} placeholder="Certificate" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" />
                                <input type="url" name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="Portfolio (if available)" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" />
                            </div>

                            <textarea name="summary" value={formData.summary} onChange={handleChange} rows={4} placeholder="Summary" className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] px-4 py-3 text-sm outline-none" />

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="rounded-xl border border-dashed border-[#9bb9de] bg-[#f8fbff] px-4 py-3">
                                    <label className="text-sm font-semibold text-[#355b88]">Resume *</label>
                                    <input type="file" name="resume" onChange={handleChange} accept=".pdf,.doc,.docx" className="mt-2 block w-full text-sm text-[#355b88]" required />
                                </div>
                            </div>

                            <div className="rounded-xl border border-[#cfdbeb] bg-[#f8fbff] p-4">
                                <label className="flex items-start gap-3 text-sm text-[#355b88]">
                                    <input type="checkbox" name="declaration_accepted" checked={formData.declaration_accepted} onChange={handleChange} className="mt-1 h-4 w-4" />
                                    <span>I declare that the information provided is true and correct.</span>
                                </label>
                                <input
                                    type="text"
                                    name="declaration_name"
                                    value={formData.declaration_name}
                                    onChange={handleChange}
                                    placeholder="Enter full name *"
                                    className="mt-3 w-full rounded-xl border border-[#cfdbeb] bg-white px-4 py-3 text-sm outline-none"
                                    required
                                />
                            </div>

                            {error && <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
                            {success && <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p>}

                            <button type="submit" disabled={submitting} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f5e9c] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b4f84] disabled:opacity-70">
                                {submitting ? 'Submitting...' : 'Submit Application'}
                                <Send size={15} />
                            </button>
                        </form>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-[#d7e3f2] bg-gradient-to-b from-[#f8fbff] to-[#f0f6ff] p-5">
                                <div className="flex items-center gap-2 text-sm font-semibold text-[#5a7397]">
                                    <BriefcaseBusiness size={16} />
                                    Application Preview
                                </div>
                                <div className="mt-4 space-y-3 text-sm">
                                    <div className="rounded-xl border border-[#dbe6f5] bg-white p-3">
                                        <p className="text-xs text-[#6f86a8]">Candidate</p>
                                        <p className="font-semibold text-[#0f172a]">{formData.full_name || 'Your name'}</p>
                                    </div>
                                    <div className="rounded-xl border border-[#dbe6f5] bg-white p-3">
                                        <p className="text-xs text-[#6f86a8]">Applied Role</p>
                                        <p className="font-semibold text-[#0f172a]">{selectedRole || 'Select role'}</p>
                                    </div>
                                    <div className="rounded-xl border border-[#dbe6f5] bg-white p-3">
                                        <p className="text-xs text-[#6f86a8]">Contact</p>
                                        <p className="font-semibold text-[#0f172a]">{formData.email || 'email@example.com'}</p>
                                        <p className="font-semibold text-[#0f172a]">{formData.contact_number || '+91XXXXXXXXXX'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-[#d7e3f2] bg-white p-5">
                                <div className="flex items-center gap-2 text-sm font-semibold text-[#355b88]">
                                    <CheckCircle2 size={16} />
                                    Recruitment Steps
                                </div>
                                <div className="mt-4 space-y-3">
                                    {recruitmentSteps.map((step, index) => (
                                        <div key={step} className="flex gap-3 rounded-xl border border-[#e1e9f5] bg-[#f8fbff] p-3">
                                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0f5e9c] text-xs font-bold text-white">
                                                {index + 1}
                                            </span>
                                            <p className="text-sm text-[#355b88]">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Careers;
