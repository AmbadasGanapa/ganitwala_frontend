import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Bell, BookOpen, CalendarClock, ClipboardList, GraduationCap, MessageSquare, ShieldCheck } from 'lucide-react';

const StatCard = ({ label, value, icon, tone = 'indigo' }) => {
    const toneClasses = {
        indigo: 'bg-indigo-50 text-indigo-700 border-indigo-100',
        emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
        cyan: 'bg-cyan-50 text-cyan-700 border-cyan-100',
        amber: 'bg-amber-50 text-amber-700 border-amber-100',
        rose: 'bg-rose-50 text-rose-700 border-rose-100',
    };

    return (
        <div className={`rounded-2xl border p-5 ${toneClasses[tone]}`}>
            <div className="mb-3 inline-flex rounded-lg bg-white p-2">
                {icon}
            </div>
            <p className="text-sm font-medium">{label}</p>
            <p className="mt-1 text-2xl font-black">{value}</p>
        </div>
    );
};

const Dashboard = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [dashboard, setDashboard] = useState({
        stats: {
            total_students: 0,
            total_courses: 0,
            total_enrollments: 0,
            pending_queries: 0,
            pending_internships: 0,
            pending_career_applications: 0,
            pending_wellness_requests: 0,
            pending_kids_admission_requests: 0,
        },
        monthly_enrollment: [],
        course_enrollment_distribution: [],
        recent_students: [],
        student_queries: [],
        internship_applications: [],
        career_applications: [],
    });
    const [donationGivers, setDonationGivers] = useState([]);
    const [wellnessRequests, setWellnessRequests] = useState([]);
    const [kidsAdmissionRequests, setKidsAdmissionRequests] = useState([]);
    const [careerInterviewDrafts, setCareerInterviewDrafts] = useState({});

    const token = localStorage.getItem('access_token');

    const fetchDashboard = useCallback(async () => {
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            setLoading(true);
            const response = await axios.get('http://127.0.0.1:8000/api/admin/dashboard/', {
                headers: { Authorization: `Bearer ${token}` },
            });
            setDashboard(response.data);
            setError('');
        } catch (err) {
            setError('Failed to load admin dashboard data.');
            if (err.response?.status === 401 || err.response?.status === 403) {
                navigate('/');
            }
        } finally {
            setLoading(false);
        }
    }, [navigate, token]);

    const fetchDonationGivers = useCallback(async () => {
        if (!token) return;
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/admin/donation-givers/', {
                headers: { Authorization: `Bearer ${token}` },
            });
            setDonationGivers(response.data || []);
        } catch {
            setError('Failed to load donation giver approvals.');
        }
    }, [token]);

    const fetchWellnessRequests = useCallback(async () => {
        if (!token) return;
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/admin/wellness-appointments/', {
                headers: { Authorization: `Bearer ${token}` },
            });
            setWellnessRequests(response.data || []);
        } catch {
            setError('Failed to load wellness requests.');
        }
    }, [token]);

    const fetchKidsAdmissionRequests = useCallback(async () => {
        if (!token) return;
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/admin/kids-admission-requests/', {
                headers: { Authorization: `Bearer ${token}` },
            });
            setKidsAdmissionRequests(response.data || []);
        } catch {
            setError('Failed to load kids school admission enquiries.');
        }
    }, [token]);

    useEffect(() => {
        fetchDashboard();
        fetchDonationGivers();
        fetchWellnessRequests();
        fetchKidsAdmissionRequests();
    }, [fetchDashboard, fetchDonationGivers, fetchWellnessRequests, fetchKidsAdmissionRequests]);

    const maxEnrollment = useMemo(() => {
        if (!dashboard.monthly_enrollment.length) return 1;
        return Math.max(...dashboard.monthly_enrollment.map((item) => item.value), 1);
    }, [dashboard.monthly_enrollment]);

    const maxCourse = useMemo(() => {
        if (!dashboard.course_enrollment_distribution.length) return 1;
        return Math.max(...dashboard.course_enrollment_distribution.map((item) => item.value), 1);
    }, [dashboard.course_enrollment_distribution]);

    const formatDateTime = (value) => {
        if (!value) return 'Not sent';
        const parsed = new Date(value);
        if (Number.isNaN(parsed.getTime())) return value;
        return parsed.toLocaleString();
    };

    const updateInternshipStatus = async (id, approvalStatus) => {
        try {
            await axios.patch(
                `http://127.0.0.1:8000/api/admin/internships/${id}/approval/`,
                { approval_status: approvalStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            await fetchDashboard();
        } catch {
            setError('Failed to update internship approval.');
        }
    };

    const sendInternshipLetter = async (id, type) => {
        try {
            const endpoint =
                type === 'offer'
                    ? `http://127.0.0.1:8000/api/admin/internships/${id}/send-offer-letter/`
                    : `http://127.0.0.1:8000/api/admin/internships/${id}/send-completion-letter/`;
            await axios.post(endpoint, {}, { headers: { Authorization: `Bearer ${token}` } });
            await fetchDashboard();
        } catch {
            setError('Failed to send internship letter.');
        }
    };

    const updateQueryStatus = async (id, status) => {
        try {
            await axios.patch(
                `http://127.0.0.1:8000/api/admin/queries/${id}/status/`,
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            await fetchDashboard();
        } catch {
            setError('Failed to update query status.');
        }
    };

    const updateDonationApproval = async (id, approvalStatus) => {
        try {
            await axios.patch(
                `http://127.0.0.1:8000/api/admin/donation-givers/${id}/approval/`,
                { approval_status: approvalStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            await fetchDonationGivers();
        } catch {
            setError('Failed to update donation approval.');
        }
    };

    const updateCareerStatus = async (id, statusValue) => {
        try {
            await axios.patch(
                `http://127.0.0.1:8000/api/admin/careers/${id}/status/`,
                { status: statusValue },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            await fetchDashboard();
        } catch {
            setError('Failed to update career application status.');
        }
    };

    const handleCareerInterviewDraftChange = (id, field, value) => {
        setCareerInterviewDrafts((prev) => ({
            ...prev,
            [id]: {
                ...prev[id],
                [field]: value,
            },
        }));
    };

    const scheduleCareerInterview = async (id) => {
        const draft = careerInterviewDrafts[id] || {};
        if (!draft.interview_date || !draft.interview_time || !draft.interview_mode || !draft.interviewer_name) {
            setError('Please fill interview date, time, mode, and interviewer name.');
            return;
        }
        if (draft.interview_mode.toUpperCase() === 'OFFLINE' && !draft.interview_location) {
            setError('Please enter interview location for OFFLINE mode.');
            return;
        }
        try {
            await axios.patch(
                `http://127.0.0.1:8000/api/admin/careers/${id}/status/`,
                {
                    status: 'INTERVIEW_SCHEDULED',
                    interview_date: draft.interview_date,
                    interview_time: draft.interview_time,
                    interview_mode: draft.interview_mode,
                    interview_location: draft.interview_location || '',
                    interview_link: draft.interview_link || '',
                    interviewer_name: draft.interviewer_name,
                    interviewer_email: draft.interviewer_email || '',
                    interview_notes: draft.interview_notes || '',
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            await fetchDashboard();
            setError('');
        } catch (err) {
            const detail = err.response?.data?.detail || 'Failed to schedule interview.';
            setError(detail);
        }
    };

    const downloadDonationExcel = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/admin/donation-givers/export/', {
                headers: { Authorization: `Bearer ${token}` },
                responseType: 'blob',
            });
            const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'donation_givers_report.csv');
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch {
            setError('Failed to download donation giver report.');
        }
    };

    const updateWellnessStatus = async (id, statusValue) => {
        try {
            await axios.patch(
                `http://127.0.0.1:8000/api/admin/wellness-appointments/${id}/status/`,
                { status: statusValue },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            await fetchWellnessRequests();
            await fetchDashboard();
        } catch {
            setError('Failed to update wellness request status.');
        }
    };

    const downloadWellnessExcel = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/admin/wellness-appointments/export/', {
                headers: { Authorization: `Bearer ${token}` },
                responseType: 'blob',
            });
            const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'wellness_requests_report.csv');
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch {
            setError('Failed to download wellness request report.');
        }
    };

    const updateKidsAdmissionStatus = async (id, statusValue) => {
        try {
            await axios.patch(
                `http://127.0.0.1:8000/api/admin/kids-admission-requests/${id}/status/`,
                { status: statusValue },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            await fetchKidsAdmissionRequests();
            await fetchDashboard();
        } catch {
            setError('Failed to update kids school admission request status.');
        }
    };

    const admissionNotificationCount = useMemo(
        () => kidsAdmissionRequests.filter((item) => item.status === 'PENDING').length,
        [kidsAdmissionRequests]
    );

    if (loading) {
        return <div className="flex min-h-[60vh] items-center justify-center">Loading admin dashboard...</div>;
    }

    return (
        <div className="bg-slate-50 px-6 py-10 md:px-12">
            <div className="mx-auto max-w-7xl space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-700">Admin Panel</p>
                        <h1 className="text-3xl font-black text-slate-900">Dashboard Analytics</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/admin/interview-done')}
                            className="rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-2.5 text-sm font-bold text-cyan-700 transition-colors hover:bg-cyan-100"
                        >
                            Interview Done
                        </button>
                        <div className="relative rounded-xl border border-indigo-200 bg-white px-3 py-2 text-indigo-700">
                            <Bell size={18} />
                            {admissionNotificationCount > 0 && (
                                <span className="absolute -right-2 -top-2 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
                                    {admissionNotificationCount}
                                </span>
                            )}
                        </div>
                        <button
                            onClick={() => navigate('/admin/courses')}
                            className="rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-indigo-800"
                        >
                            Manage Courses
                        </button>
                    </div>
                </div>

                {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

                <div className="grid gap-4 md:grid-cols-8">
                    <StatCard label="Registered Students" value={dashboard.stats.total_students} icon={<GraduationCap size={18} />} tone="indigo" />
                    <StatCard label="Total Courses" value={dashboard.stats.total_courses} icon={<BookOpen size={18} />} tone="cyan" />
                    <StatCard label="Enrolled Courses" value={dashboard.stats.total_enrollments} icon={<ClipboardList size={18} />} tone="emerald" />
                    <StatCard label="Pending Queries" value={dashboard.stats.pending_queries} icon={<MessageSquare size={18} />} tone="amber" />
                    <StatCard label="Pending Internships" value={dashboard.stats.pending_internships} icon={<ShieldCheck size={18} />} tone="rose" />
                    <StatCard label="Pending Careers" value={dashboard.stats.pending_career_applications} icon={<ClipboardList size={18} />} tone="cyan" />
                    <StatCard label="Wellness Requests" value={dashboard.stats.pending_wellness_requests} icon={<CalendarClock size={18} />} tone="indigo" />
                    <StatCard label="Kids Admissions" value={dashboard.stats.pending_kids_admission_requests} icon={<Bell size={18} />} tone="amber" />
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <div className="mb-5 flex items-center gap-2">
                            <BarChart3 size={18} className="text-indigo-700" />
                            <h2 className="text-lg font-bold text-slate-900">Monthly Enrollments</h2>
                        </div>
                        {dashboard.monthly_enrollment.length === 0 ? (
                            <p className="text-sm text-slate-500">No enrollment trend data available.</p>
                        ) : (
                            <div className="flex h-52 items-end gap-3">
                                {dashboard.monthly_enrollment.map((point) => (
                                    <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
                                        <div
                                            className="w-full rounded-t-md bg-indigo-600"
                                            style={{ height: `${Math.max(8, (point.value / maxEnrollment) * 170)}px` }}
                                            title={`${point.label}: ${point.value}`}
                                        />
                                        <span className="text-[11px] text-slate-600">{point.label}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <h2 className="mb-5 text-lg font-bold text-slate-900">Course Enrollment Distribution</h2>
                        {dashboard.course_enrollment_distribution.length === 0 ? (
                            <p className="text-sm text-slate-500">No course enrollment data available.</p>
                        ) : (
                            <div className="space-y-4">
                                {dashboard.course_enrollment_distribution.map((row) => (
                                    <div key={row.label}>
                                        <div className="mb-1 flex justify-between text-xs text-slate-600">
                                            <span className="line-clamp-1">{row.label}</span>
                                            <span>{row.value}</span>
                                        </div>
                                        <div className="h-2 rounded bg-slate-100">
                                            <div className="h-2 rounded bg-cyan-500" style={{ width: `${(row.value / maxCourse) * 100}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <h2 className="mb-4 text-lg font-bold text-slate-900">Student Queries</h2>
                        {dashboard.student_queries.length === 0 ? (
                            <p className="text-sm text-slate-500">No student queries available.</p>
                        ) : (
                            <div className="space-y-3">
                                {dashboard.student_queries.map((query) => (
                                    <div key={query.id} className="rounded-xl border border-slate-200 p-3">
                                        <div className="mb-1 flex items-center justify-between gap-2">
                                            <p className="text-sm font-semibold text-slate-900">{query.subject}</p>
                                            <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${query.status === 'OPEN' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                                {query.status}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-600">{query.student_name}</p>
                                        <p className="mt-2 text-sm text-slate-700">{query.message}</p>
                                        {query.status === 'OPEN' && (
                                            <button
                                                onClick={() => updateQueryStatus(query.id, 'RESOLVED')}
                                                className="mt-3 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                            >
                                                Mark Resolved
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <h2 className="mb-4 text-lg font-bold text-slate-900">Registered Students</h2>
                        {dashboard.recent_students.length === 0 ? (
                            <p className="text-sm text-slate-500">No registered students available.</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                                            <th className="pb-2 pr-3">Username</th>
                                            <th className="pb-2 pr-3">Email</th>
                                            <th className="pb-2">Phone</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dashboard.recent_students.map((student) => (
                                            <tr key={student.id} className="border-b border-slate-100">
                                                <td className="py-2 pr-3 font-medium text-slate-900">{student.username}</td>
                                                <td className="py-2 pr-3 text-slate-700">{student.email || '-'}</td>
                                                <td className="py-2 text-slate-700">{student.phone_number || '-'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-lg font-bold text-slate-900">Internship Approval Queue</h2>
                    {dashboard.internship_applications.length === 0 ? (
                        <p className="text-sm text-slate-500">No internship applications available.</p>
                    ) : (
                        <div className="space-y-3">
                            {dashboard.internship_applications.map((item) => (
                                <div key={item.id} className="rounded-xl border border-slate-200 p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">{item.student_name}</p>
                                            <p className="text-xs text-slate-600">
                                                {item.internship_number} | {item.internship_domain} | {item.duration}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-600">
                                                Start Date: {item.start_date || 'Not set'} | End Date: {item.end_date || 'Not set'}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-600">
                                                Applicant: {item.full_name || item.student_name} | {item.contact_number || '-'} | {item.email || item.student_email || 'N/A'} | Role: {item.role || '-'}
                                            </p>
                                        </div>
                                        <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                                            item.approval_status === 'APPROVED'
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : item.approval_status === 'REJECTED'
                                                    ? 'bg-rose-100 text-rose-700'
                                                    : 'bg-amber-100 text-amber-700'
                                        }`}>
                                            {item.approval_status}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-xs text-slate-600">Completion: {item.completion_status}</p>
                                    <div className="mt-2 grid gap-1 text-[11px] text-slate-500">
                                        <span>Offer Letter: {formatDateTime(item.offer_letter_sent_at)}</span>
                                        <span>Completion Letter: {formatDateTime(item.completion_letter_sent_at)}</span>
                                    </div>
                                    <div className="mt-3 flex gap-2">
                                        <button
                                            onClick={() => updateInternshipStatus(item.id, 'APPROVED')}
                                            className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => updateInternshipStatus(item.id, 'REJECTED')}
                                            className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                                        >
                                            Reject
                                        </button>
                                        <button
                                            onClick={() => sendInternshipLetter(item.id, 'offer')}
                                            className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                                        >
                                            Send Offer
                                        </button>
                                        <button
                                            onClick={() => sendInternshipLetter(item.id, 'completion')}
                                            className="rounded-md bg-slate-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                                        >
                                            Send Completion
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 text-lg font-bold text-slate-900">Career Applications</h2>
                    {dashboard.career_applications.length === 0 ? (
                        <p className="text-sm text-slate-500">No career applications available.</p>
                    ) : (
                        <div className="space-y-3">
                            {dashboard.career_applications.map((item) => {
                                const resumeUrl = item.resume
                                    ? (String(item.resume).startsWith('http') ? item.resume : `http://127.0.0.1:8000${item.resume}`)
                                    : '';
                                return (
                                    <div key={item.id} className="rounded-xl border border-slate-200 p-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">{item.full_name}</p>
                                                <p className="text-xs text-slate-600">
                                                    {item.applied_role || '-'} | {item.contact_number || '-'} | {item.email || '-'}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-600">
                                                    {item.city || '-'}, {item.state || '-'}, {item.country || '-'} | Education: {item.education || '-'}
                                                </p>
                                            </div>
                                            <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                                                item.status === 'HIRED'
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : item.status === 'REJECTED'
                                                        ? 'bg-rose-100 text-rose-700'
                                                        : item.status === 'CONTACTED'
                                                            ? 'bg-cyan-100 text-cyan-700'
                                                            : 'bg-amber-100 text-amber-700'
                                            }`}>
                                                {item.status}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-xs text-slate-600">
                                            Experience: {item.has_experience ? `Yes (${item.experience_years || '-'}) years` : 'No'} | Gender: {item.gender || '-'} | DOB: {item.dob || '-'}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-600">
                                            Interview: {item.interview_date || '-'} {item.interview_time || ''} | {item.interview_mode || '-'}
                                        </p>
                                        {item.summary && <p className="mt-2 text-sm text-slate-700">{item.summary}</p>}
                                        <div className="mt-2 flex flex-wrap gap-3 text-xs">
                                            {item.portfolio && (
                                                <a href={item.portfolio} target="_blank" rel="noreferrer" className="font-semibold text-indigo-700 hover:underline">
                                                    Portfolio
                                                </a>
                                            )}
                                            {resumeUrl && (
                                                <a href={resumeUrl} target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">
                                                    View Resume
                                                </a>
                                            )}
                                        </div>
                                        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                                            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600">Schedule Interview</p>
                                            <div className="grid gap-2 md:grid-cols-2">
                                                <input
                                                    type="date"
                                                    value={careerInterviewDrafts[item.id]?.interview_date || item.interview_date || ''}
                                                    onChange={(e) => handleCareerInterviewDraftChange(item.id, 'interview_date', e.target.value)}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                                                />
                                                <input
                                                    type="time"
                                                    value={careerInterviewDrafts[item.id]?.interview_time || item.interview_time || ''}
                                                    onChange={(e) => handleCareerInterviewDraftChange(item.id, 'interview_time', e.target.value)}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                                                />
                                                <select
                                                    value={careerInterviewDrafts[item.id]?.interview_mode || item.interview_mode || ''}
                                                    onChange={(e) => handleCareerInterviewDraftChange(item.id, 'interview_mode', e.target.value)}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                                                >
                                                    <option value="">Interview Mode</option>
                                                    <option value="ONLINE">ONLINE</option>
                                                    <option value="OFFLINE">OFFLINE</option>
                                                </select>
                                                <input
                                                    type="text"
                                                    placeholder="Interviewer Name"
                                                    value={careerInterviewDrafts[item.id]?.interviewer_name || item.interviewer_name || ''}
                                                    onChange={(e) => handleCareerInterviewDraftChange(item.id, 'interviewer_name', e.target.value)}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                                                />
                                                <input
                                                    type="email"
                                                    placeholder="Interviewer Email"
                                                    value={careerInterviewDrafts[item.id]?.interviewer_email || item.interviewer_email || ''}
                                                    onChange={(e) => handleCareerInterviewDraftChange(item.id, 'interviewer_email', e.target.value)}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Interview Link (for ONLINE, optional)"
                                                    value={careerInterviewDrafts[item.id]?.interview_link || item.interview_link || ''}
                                                    onChange={(e) => handleCareerInterviewDraftChange(item.id, 'interview_link', e.target.value)}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs"
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Interview Location (for OFFLINE)"
                                                    value={careerInterviewDrafts[item.id]?.interview_location || item.interview_location || ''}
                                                    onChange={(e) => handleCareerInterviewDraftChange(item.id, 'interview_location', e.target.value)}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs md:col-span-2"
                                                />
                                                <textarea
                                                    rows={2}
                                                    placeholder="Interview Notes"
                                                    value={careerInterviewDrafts[item.id]?.interview_notes || item.interview_notes || ''}
                                                    onChange={(e) => handleCareerInterviewDraftChange(item.id, 'interview_notes', e.target.value)}
                                                    className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs md:col-span-2"
                                                />
                                            </div>
                                        </div>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            <button
                                                onClick={() => scheduleCareerInterview(item.id)}
                                                className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                                            >
                                                Schedule Interview
                                            </button>
                                            <button
                                                onClick={() => updateCareerStatus(item.id, 'INTERVIEW_DONE')}
                                                className="rounded-md bg-cyan-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-cyan-700"
                                            >
                                                Mark Interview Done
                                            </button>
                                            <button
                                                onClick={() => updateCareerStatus(item.id, 'HIRED')}
                                                className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                            >
                                                Mark Hired
                                            </button>
                                            <button
                                                onClick={() => updateCareerStatus(item.id, 'REJECTED')}
                                                className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-bold text-slate-900">Donation Giver Approval Queue</h2>
                        <button
                            onClick={downloadDonationExcel}
                            className="rounded-md bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-800"
                        >
                            View Donation Giving in Excel
                        </button>
                    </div>
                    {donationGivers.length === 0 ? (
                        <p className="text-sm text-slate-500">No new donation records available.</p>
                    ) : (
                        <div className="space-y-3">
                            {donationGivers.map((giver) => (
                                <div key={giver.id} className="rounded-xl border border-slate-200 p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">{giver.full_name}</p>
                                            <p className="text-xs text-slate-600">
                                                {giver.city || '-'} | {giver.phone_number} | {giver.email || '-'}
                                            </p>
                                        </div>
                                        <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                                            giver.approval_status === 'APPROVED'
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : giver.approval_status === 'REJECTED'
                                                    ? 'bg-rose-100 text-rose-700'
                                                    : 'bg-amber-100 text-amber-700'
                                        }`}>
                                            {giver.approval_status}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-xs text-slate-600">
                                        Amount: {giver.donation_amount ? `INR ${Number(giver.donation_amount).toLocaleString('en-IN')}` : '-'} | Type: {giver.donor_type} | Payment: {giver.payment_mode}
                                    </p>
                                    {giver.transaction_reference && (
                                        <p className="mt-1 text-xs text-slate-600">Txn Ref: {giver.transaction_reference}</p>
                                    )}
                                    {giver.message && <p className="mt-2 text-sm text-slate-700">{giver.message}</p>}
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <button
                                            onClick={() => updateDonationApproval(giver.id, 'APPROVED')}
                                            className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => updateDonationApproval(giver.id, 'REJECTED')}
                                            className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                                        >
                                            Reject
                                        </button>
                                        <button
                                            onClick={() => updateDonationApproval(giver.id, 'PENDING')}
                                            className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-600"
                                        >
                                            Mark Pending
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-bold text-slate-900">Kids School Admission Enquiries</h2>
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                            Pending: {admissionNotificationCount}
                        </span>
                    </div>
                    {kidsAdmissionRequests.length === 0 ? (
                        <p className="text-sm text-slate-500">No kids school admission enquiries available.</p>
                    ) : (
                        <div className="space-y-3">
                            {kidsAdmissionRequests.map((item) => (
                                <div key={item.id} className="rounded-xl border border-slate-200 p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">
                                                {item.child_name} (Parent: {item.parent_name})
                                            </p>
                                            <p className="text-xs text-slate-600">
                                                {item.email} | {item.phone_number}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-600">
                                                Age: {item.child_age} | Class: {item.class_preference}
                                            </p>
                                        </div>
                                        <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                                            item.status === 'RESOLVED'
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : item.status === 'CONTACTED'
                                                    ? 'bg-cyan-100 text-cyan-700'
                                                    : 'bg-amber-100 text-amber-700'
                                        }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    {item.message && <p className="mt-2 text-sm text-slate-700">{item.message}</p>}
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <button
                                            onClick={() => updateKidsAdmissionStatus(item.id, 'CONTACTED')}
                                            className="rounded-md bg-cyan-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-cyan-700"
                                        >
                                            Mark Contacted
                                        </button>
                                        <button
                                            onClick={() => updateKidsAdmissionStatus(item.id, 'RESOLVED')}
                                            className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                        >
                                            Mark Resolved
                                        </button>
                                        <button
                                            onClick={() => updateKidsAdmissionStatus(item.id, 'PENDING')}
                                            className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-600"
                                        >
                                            Mark Pending
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-bold text-slate-900">Embrace Wellness Requests</h2>
                        <button
                            onClick={downloadWellnessExcel}
                            className="rounded-md bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-800"
                        >
                            View Wellness Requests in Excel
                        </button>
                    </div>
                    {wellnessRequests.length === 0 ? (
                        <p className="text-sm text-slate-500">No wellness requests available.</p>
                    ) : (
                        <div className="space-y-3">
                            {wellnessRequests.map((item) => (
                                <div key={item.id} className="rounded-xl border border-slate-200 p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">{item.full_name}</p>
                                            <p className="text-xs text-slate-600">
                                                {item.email} | {item.phone_number}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-600">
                                                Category: {item.service_type_display || item.service_type} | {item.appointment_date} {item.appointment_time}
                                            </p>
                                        </div>
                                        <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                                            item.status === 'CONFIRMED'
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : item.status === 'REJECTED'
                                                    ? 'bg-rose-100 text-rose-700'
                                                    : 'bg-amber-100 text-amber-700'
                                        }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    {item.concern && <p className="mt-2 text-sm text-slate-700">{item.concern}</p>}
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <button
                                            onClick={() => updateWellnessStatus(item.id, 'CONFIRMED')}
                                            className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => updateWellnessStatus(item.id, 'REJECTED')}
                                            className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                                        >
                                            Reject
                                        </button>
                                        <button
                                            onClick={() => updateWellnessStatus(item.id, 'PENDING')}
                                            className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-600"
                                        >
                                            Mark Pending
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
