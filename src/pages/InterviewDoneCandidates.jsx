import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const InterviewDoneCandidates = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('access_token');
            if (!token) {
                navigate('/login');
                return;
            }
            try {
                setLoading(true);
                const response = await axios.get('http://127.0.0.1:8000/api/admin/careers/?status=INTERVIEW_DONE', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setItems(response.data || []);
                setError('');
            } catch {
                setError('Failed to load interview done candidates.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    if (loading) {
        return <div className="flex min-h-[60vh] items-center justify-center">Loading interview done candidates...</div>;
    }

    return (
        <div className="bg-slate-50 px-6 py-10 md:px-12">
            <div className="mx-auto max-w-6xl space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-700">Admin Panel</p>
                        <h1 className="text-3xl font-black text-slate-900">Interview Done Candidates</h1>
                    </div>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="rounded-xl bg-indigo-700 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-800"
                    >
                        Back to Dashboard
                    </button>
                </div>

                {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    {items.length === 0 ? (
                        <p className="text-sm text-slate-500">No interview done candidates yet.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                                        <th className="pb-2 pr-3">Name</th>
                                        <th className="pb-2 pr-3">Role</th>
                                        <th className="pb-2 pr-3">Email</th>
                                        <th className="pb-2 pr-3">Phone</th>
                                        <th className="pb-2 pr-3">Interview</th>
                                        <th className="pb-2 pr-3">Interviewer</th>
                                        <th className="pb-2 pr-3">Resume</th>
                                        <th className="pb-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((item) => {
                                        const resumeUrl = item.resume
                                            ? (String(item.resume).startsWith('http') ? item.resume : `http://127.0.0.1:8000${item.resume}`)
                                            : '';
                                        return (
                                        <tr key={item.id} className="border-b border-slate-100">
                                            <td className="py-2 pr-3 font-medium text-slate-900">{item.full_name}</td>
                                            <td className="py-2 pr-3 text-slate-700">{item.applied_role || '-'}</td>
                                            <td className="py-2 pr-3 text-slate-700">{item.email || '-'}</td>
                                            <td className="py-2 pr-3 text-slate-700">{item.contact_number || '-'}</td>
                                            <td className="py-2 pr-3 text-slate-700">{item.interview_date || '-'} {item.interview_time || ''}</td>
                                            <td className="py-2 pr-3 text-slate-700">{item.interviewer_name || '-'}</td>
                                            <td className="py-2 pr-3 text-slate-700">
                                                {resumeUrl ? (
                                                    <a href={resumeUrl} target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">
                                                        View Resume
                                                    </a>
                                                ) : '-'}
                                            </td>
                                            <td className="py-2">
                                                <span className="rounded-full bg-cyan-100 px-2 py-1 text-[10px] font-bold text-cyan-700">{item.status}</span>
                                            </td>
                                        </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InterviewDoneCandidates;
