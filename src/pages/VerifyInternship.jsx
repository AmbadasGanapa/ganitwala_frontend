import { useState } from 'react';
import axios from 'axios';
import { BadgeCheck, Search, ShieldAlert, ShieldQuestion } from 'lucide-react';
import heroBackdrop from '../assets/Photo2.jpg';
import whatsappLogo from '../assets/whatsapp-logo.svg';
import callLogo from '../assets/call-logo.svg';

const VerifyInternship = () => {
    const [internshipNumber, setInternshipNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const [lookupDone, setLookupDone] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setLookupDone(false);
        setResult(null);
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/internships/verify/', {
                params: { internship_number: internshipNumber.trim() },
            });
            if (response.data?.internship_number) {
                setResult(response.data);
            } else {
                setResult(false);
            }
        } catch {
            setResult(false);
        } finally {
            setLookupDone(true);
            setLoading(false);
        }
    };

    return (
        <section
            className="relative overflow-hidden bg-slate-950 px-6 py-16 md:px-12"
            style={{
                backgroundImage: `linear-gradient(122deg, rgba(2, 6, 23, 0.9), rgba(15, 23, 42, 0.86) 42%, rgba(3, 105, 161, 0.72)), url(${heroBackdrop})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <div className="internship-grid-overlay pointer-events-none absolute inset-0 opacity-45" />
            <div className="pointer-events-none absolute inset-0 bg-slate-950/45" />
            <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl internship-orbit-slow" />
            <div className="pointer-events-none absolute right-4 top-24 h-64 w-64 rounded-full bg-indigo-300/25 blur-3xl internship-orbit-reverse" />

            <div className="relative z-10 mx-auto max-w-4xl">
                <div className="internship-panel rounded-3xl p-8 md:p-12">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-200">Recruiter Verification Portal</p>
                    <h1 className="mb-3 text-3xl font-black text-white md:text-4xl">Internship Validator</h1>
                    <p className="mb-8 text-slate-200">
                        Enter the certificate ID in the format <span className="font-semibold text-cyan-200">GW/INTOFF/XXXXXXXXXX</span> to validate internship records.
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                            <input
                                type="text"
                                value={internshipNumber}
                                onChange={(e) => setInternshipNumber(e.target.value.toUpperCase())}
                                placeholder="e.g. GW/INTOFF/2026030405"
                                className="internship-input w-full py-3 pl-10 pr-4"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="internship-btn rounded-xl px-6 py-3 text-sm font-bold text-white"
                        >
                            {loading ? 'Verifying...' : 'Verify'}
                        </button>
                    </form>

                    {lookupDone && result && result.verified && (
                        <div className="mt-8 rounded-2xl border border-emerald-300/45 bg-emerald-400/10 p-6">
                            <div className="mb-4 flex items-center gap-2 text-emerald-100">
                                <BadgeCheck size={20} />
                                <span className="text-sm font-bold uppercase tracking-wide">Verified Internship</span>
                            </div>
                            <div className="overflow-hidden rounded-xl border border-emerald-200/35">
                                <table className="w-full text-left text-sm text-slate-100">
                                    <tbody>
                                        <tr className="border-b border-emerald-200/25"><td className="w-1/3 bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">ID</td><td className="px-4 py-2">{result.id}</td></tr>
                                        <tr className="border-b border-emerald-200/25"><td className="bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">Name</td><td className="px-4 py-2">{result.name}</td></tr>
                                        <tr className="border-b border-emerald-200/25"><td className="bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">Mobile Number</td><td className="px-4 py-2">{result.mobile_number || '-'}</td></tr>
                                        <tr className="border-b border-emerald-200/25"><td className="bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">Education Details</td><td className="px-4 py-2">{result.education_details || '-'}</td></tr>
                                        <tr className="border-b border-emerald-200/25"><td className="bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">Role</td><td className="px-4 py-2">{result.role || '-'}</td></tr>
                                        <tr className="border-b border-emerald-200/25"><td className="bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">Domain</td><td className="px-4 py-2">{result.domain || '-'}</td></tr>
                                        <tr className="border-b border-emerald-200/25"><td className="bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">Start Date</td><td className="px-4 py-2">{result.start_date || '-'}</td></tr>
                                        <tr className="border-b border-emerald-200/25"><td className="bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">End Date</td><td className="px-4 py-2">{result.end_date || '-'}</td></tr>
                                        <tr><td className="bg-emerald-300/10 px-4 py-2 font-semibold text-cyan-200">Completion Status</td><td className="px-4 py-2">{result.completion_status}</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-5 rounded-xl border border-cyan-200/30 bg-slate-900/35 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">Need Help?</p>
                                <p className="mt-1 text-sm text-slate-100">If you have doubt, contact Ganitwala staff:</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <a
                                        href="tel:+919172717667"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                                    >
                                        <img src={callLogo} alt="Call" className="h-4 w-4 rounded-full" />
                                        Call
                                    </a>
                                    <a
                                        href="https://wa.me/919172717667"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/35 bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-100 hover:bg-emerald-500/30"
                                    >
                                        <img src={whatsappLogo} alt="WhatsApp" className="h-4 w-4 rounded-full" />
                                        WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}

                    {lookupDone && result && result.verified === false && (
                        <div className="mt-8 rounded-2xl border border-amber-300/45 bg-amber-400/10 p-6">
                            <div className="mb-4 flex items-center gap-2 text-amber-100">
                                <ShieldQuestion size={20} />
                                <span className="text-sm font-bold uppercase tracking-wide">Record Found - Completion Pending</span>
                            </div>
                            <div className="overflow-hidden rounded-xl border border-amber-200/35">
                                <table className="w-full text-left text-sm text-slate-100">
                                    <tbody>
                                        <tr className="border-b border-amber-200/25"><td className="w-1/3 bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">ID</td><td className="px-4 py-2">{result.id}</td></tr>
                                        <tr className="border-b border-amber-200/25"><td className="bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">Name</td><td className="px-4 py-2">{result.name}</td></tr>
                                        <tr className="border-b border-amber-200/25"><td className="bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">Mobile Number</td><td className="px-4 py-2">{result.mobile_number || '-'}</td></tr>
                                        <tr className="border-b border-amber-200/25"><td className="bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">Education Details</td><td className="px-4 py-2">{result.education_details || '-'}</td></tr>
                                        <tr className="border-b border-amber-200/25"><td className="bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">Role</td><td className="px-4 py-2">{result.role || '-'}</td></tr>
                                        <tr className="border-b border-amber-200/25"><td className="bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">Domain</td><td className="px-4 py-2">{result.domain || '-'}</td></tr>
                                        <tr className="border-b border-amber-200/25"><td className="bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">Start Date</td><td className="px-4 py-2">{result.start_date || '-'}</td></tr>
                                        <tr className="border-b border-amber-200/25"><td className="bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">End Date</td><td className="px-4 py-2">{result.end_date || '-'}</td></tr>
                                        <tr><td className="bg-amber-300/10 px-4 py-2 font-semibold text-cyan-200">Completion Status</td><td className="px-4 py-2">{result.completion_status}</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-5 rounded-xl border border-cyan-200/30 bg-slate-900/35 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">Need Help?</p>
                                <p className="mt-1 text-sm text-slate-100">If you have doubt, contact Ganitwala staff:</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <a
                                        href="tel:+919172717667"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                                    >
                                        <img src={callLogo} alt="Call" className="h-4 w-4 rounded-full" />
                                        Call
                                    </a>
                                    <a
                                        href="https://wa.me/919172717667"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/35 bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-100 hover:bg-emerald-500/30"
                                    >
                                        <img src={whatsappLogo} alt="WhatsApp" className="h-4 w-4 rounded-full" />
                                        WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}

                    {lookupDone && result === false && (
                        <div className="mt-8 rounded-2xl border border-rose-300/45 bg-rose-500/10 p-6">
                            <div className="mb-2 flex items-center gap-2 text-rose-100">
                                <ShieldAlert size={20} />
                                <span className="text-sm font-bold uppercase tracking-wide">Not Found</span>
                            </div>
                            <p className="text-sm text-rose-100/90">
                                No internship record found for this ID. Please check the number and try again.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default VerifyInternship;
