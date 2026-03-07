import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { BookOpen, ExternalLink, FileText, Globe, Layers, Newspaper, Pencil, Plus, Rss, Search, Trash2, Upload, X } from 'lucide-react';

const API_BASE = 'http://127.0.0.1:8000/api';

const SECTION_CONFIG = {
    BOOKS: {
        label: 'Books',
        icon: BookOpen,
        tone: {
            chip: 'bg-slate-100 text-slate-700',
            soft: 'bg-white/85',
            ring: 'border-slate-200',
            button: 'bg-slate-800 text-white border-slate-800',
            icon: 'text-slate-700',
        },
    },
    BLOGS: {
        label: 'Blogs',
        icon: Rss,
        tone: {
            chip: 'bg-slate-100 text-slate-700',
            soft: 'bg-white/85',
            ring: 'border-slate-200',
            button: 'bg-slate-800 text-white border-slate-800',
            icon: 'text-slate-700',
        },
    },
    ARTICLES: {
        label: 'Articles',
        icon: FileText,
        tone: {
            chip: 'bg-slate-100 text-slate-700',
            soft: 'bg-white/85',
            ring: 'border-slate-200',
            button: 'bg-slate-800 text-white border-slate-800',
            icon: 'text-slate-700',
        },
    },
    NEWSPAPERS: {
        label: 'Newspapers',
        icon: Newspaper,
        tone: {
            chip: 'bg-slate-100 text-slate-700',
            soft: 'bg-white/85',
            ring: 'border-slate-200',
            button: 'bg-slate-800 text-white border-slate-800',
            icon: 'text-slate-700',
        },
    },
    OTHER: {
        label: 'Other',
        icon: Layers,
        tone: {
            chip: 'bg-slate-100 text-slate-700',
            soft: 'bg-white/85',
            ring: 'border-slate-200',
            button: 'bg-slate-800 text-white border-slate-800',
            icon: 'text-slate-700',
        },
    },
};

const SECTION_ORDER = ['BOOKS', 'BLOGS', 'ARTICLES', 'NEWSPAPERS', 'OTHER'];
const SECTION_KEYS = Object.keys(SECTION_CONFIG);

const FreeMaterial = () => {
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [activeSection, setActiveSection] = useState('ALL');
    const [query, setQuery] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [editingMaterialId, setEditingMaterialId] = useState(null);
    const [form, setForm] = useState({
        title: '',
        description: '',
        section: 'BOOKS',
        external_link: '',
        file: null,
    });

    const token = localStorage.getItem('access_token');

    useEffect(() => {
        const fetchPageData = async () => {
            try {
                const materialsRes = await axios.get(`${API_BASE}/free-materials/`);
                setMaterials(materialsRes.data || []);

                if (token) {
                    try {
                        const profileRes = await axios.get(`${API_BASE}/profile/`, {
                            headers: { Authorization: `Bearer ${token}` },
                        });
                        setIsAdmin(profileRes?.data?.role === 'ADMIN');
                    } catch (profileError) {
                        console.warn('Profile check failed. Showing public materials only.', profileError);
                        setIsAdmin(false);
                    }
                } else {
                    setIsAdmin(false);
                }
            } catch (error) {
                console.error('Error loading free materials:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPageData();
    }, [token]);

    const groupedMaterials = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();
        const matchesQuery = (item) => {
            if (!normalizedQuery) return true;
            const title = item.title?.toLowerCase() || '';
            const description = item.description?.toLowerCase() || '';
            const sectionLabel = SECTION_CONFIG[item.section]?.label?.toLowerCase() || '';
            return (
                title.includes(normalizedQuery)
                || description.includes(normalizedQuery)
                || sectionLabel.includes(normalizedQuery)
            );
        };

        return SECTION_KEYS.reduce((acc, key) => {
            acc[key] = materials.filter((item) => item.section === key && matchesQuery(item));
            return acc;
        }, {});
    }, [materials, query]);

    const hasQuery = query.trim().length > 0;
    const visibleSectionKeys = SECTION_ORDER
        .filter((key) => activeSection === 'ALL' || activeSection === key)
        .filter((key) => !hasQuery || (groupedMaterials[key] || []).length > 0);
    const totalMatches = SECTION_KEYS.reduce((sum, key) => sum + (groupedMaterials[key]?.length || 0), 0);

    const onFieldChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const onFileChange = (event) => {
        const file = event.target.files?.[0] || null;
        setForm((prev) => ({ ...prev, file }));
    };

    const resetForm = () => {
        setForm({
            title: '',
            description: '',
            section: 'BOOKS',
            external_link: '',
            file: null,
        });
        setEditingMaterialId(null);
    };

    const handleStartEdit = (material) => {
        setEditingMaterialId(material.id);
        setForm({
            title: material.title || '',
            description: material.description || '',
            section: material.section || 'BOOKS',
            external_link: material.external_link || '',
            file: null,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!isAdmin) return;
        const materialBeingEdited = materials.find((item) => item.id === editingMaterialId);
        if (!form.file && !form.external_link.trim() && !materialBeingEdited?.file) {
            alert('Please upload a file or provide a Google Drive link.');
            return;
        }

        try {
            setSubmitting(true);
            const payload = new FormData();
            payload.append('title', form.title);
            payload.append('description', form.description);
            payload.append('section', form.section);
            if (form.external_link.trim()) payload.append('external_link', form.external_link.trim());
            if (form.file) payload.append('file', form.file);

            const headers = {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data',
            };

            if (editingMaterialId) {
                const response = await axios.patch(`${API_BASE}/free-materials/${editingMaterialId}/`, payload, { headers });
                setMaterials((prev) => prev.map((item) => (item.id === editingMaterialId ? response.data : item)));
            } else {
                const response = await axios.post(`${API_BASE}/free-materials/`, payload, { headers });
                setMaterials((prev) => [response.data, ...prev]);
            }
            resetForm();
        } catch (error) {
            console.error('Error saving material:', error);
            alert('Could not save material. Please verify the file or link and try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!isAdmin) return;
        if (!window.confirm('Delete this material?')) return;

        try {
            await axios.delete(`${API_BASE}/free-materials/${id}/`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setMaterials((prev) => prev.filter((item) => item.id !== id));
        } catch (error) {
            console.error('Error deleting material:', error);
            alert('Could not delete this material.');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
            </div>
        );
    }

    return (
        <section className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_15%_20%,#dbeafe_0%,#f0f9ff_35%,#eef2ff_70%,#f8fafc_100%)] px-6 py-10 md:px-12">
            <div className="pointer-events-none absolute inset-0 opacity-45" style={{
                backgroundImage:
                    'linear-gradient(rgba(71,85,105,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(71,85,105,0.08) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
            }} />
            <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-300/35 blur-3xl internship-orbit-slow" />
            <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-indigo-300/30 blur-3xl internship-orbit-reverse" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-sky-200/35 blur-3xl internship-orbit-slow" />
            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes auroraFlow {
                    0% { transform: translateX(0) scale(1); opacity: 0.45; }
                    50% { transform: translateX(18px) scale(1.04); opacity: 0.6; }
                    100% { transform: translateX(0) scale(1); opacity: 0.45; }
                }
                .aurora-wash {
                    animation: auroraFlow 11s ease-in-out infinite;
                }
            `}</style>
            <div className="mx-auto max-w-7xl relative">
                <div className="aurora-wash pointer-events-none absolute -right-10 -top-8 h-44 w-44 rounded-full bg-gradient-to-br from-fuchsia-200/50 to-indigo-200/40 blur-2xl" />
                <div className="mb-10 rounded-3xl border border-indigo-200/70 bg-white/75 p-8 shadow-[0_24px_45px_rgba(30,64,175,0.15)] backdrop-blur-md md:p-10">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Free Learning Library</p>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">Books, Blogs, Articles and More</h1>
                    <p className="mt-3 max-w-3xl text-slate-600">
                        Browse quality resources across books, blogs, articles, newspapers, and other study material. Open links directly or download uploaded files.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <div className="flex flex-1 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm transition focus-within:border-indigo-300 focus-within:bg-white">
                            <Search size={16} className="text-slate-400" />
                            <input
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Search books, blogs, articles..."
                                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                            />
                        </div>
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery('')}
                                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                            >
                                Clear Search
                            </button>
                        )}
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-3 text-xs font-semibold text-slate-600 sm:grid-cols-5">
                        {SECTION_ORDER.map((key) => (
                            <div key={key} className="rounded-2xl border border-slate-200/80 bg-white/85 px-3 py-2 text-center shadow-sm backdrop-blur">
                                <div className="text-[10px] uppercase tracking-wide text-slate-400">
                                    {SECTION_CONFIG[key].label}
                                </div>
                                <div className="mt-1 text-base font-black text-slate-900">
                                    {groupedMaterials[key]?.length || 0}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {isAdmin && (
                    <div className="mb-10 rounded-3xl border border-slate-200/90 bg-white/80 p-6 shadow-[0_16px_30px_rgba(15,23,42,0.1)] backdrop-blur md:p-8">
                        <div className="mb-5 flex items-center gap-2">
                            <Plus size={18} className="text-indigo-600" />
                            <h2 className="text-xl font-bold text-slate-900">
                                {editingMaterialId ? 'Edit Material' : 'Admin Material Upload'}
                            </h2>
                        </div>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <input
                                name="title"
                                value={form.title}
                                onChange={onFieldChange}
                                placeholder="Material title"
                                required
                                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:bg-white"
                            />
                            <select
                                name="section"
                                value={form.section}
                                onChange={onFieldChange}
                                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:bg-white"
                            >
                                {SECTION_KEYS.map((key) => (
                                    <option key={key} value={key}>
                                        {SECTION_CONFIG[key].label}
                                    </option>
                                ))}
                            </select>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={onFieldChange}
                                rows="3"
                                placeholder="Short description"
                                className="md:col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:bg-white"
                            />
                            <input
                                name="external_link"
                                value={form.external_link}
                                onChange={onFieldChange}
                                placeholder="Google Drive or external URL"
                                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:bg-white"
                            />
                            <label className="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                                <Upload size={16} />
                                <span className="truncate">{form.file ? form.file.name : editingMaterialId ? 'Upload new file (optional)' : 'Upload file (PDF, DOC, etc.)'}</span>
                                <input type="file" className="hidden" onChange={onFileChange} />
                            </label>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="md:col-span-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {submitting ? (editingMaterialId ? 'Updating...' : 'Adding...') : (editingMaterialId ? 'Update Material' : 'Add Material')}
                            </button>
                            {editingMaterialId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                                >
                                    <X size={14} /> Cancel Edit
                                </button>
                            )}
                        </form>
                    </div>
                )}

                <div className="mb-8 flex flex-wrap gap-2">
                    <button
                        onClick={() => setActiveSection('ALL')}
                        className={`rounded-full px-4 py-2 text-sm font-bold transition ${activeSection === 'ALL' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                    >
                        All Sections
                    </button>
                    {SECTION_ORDER.map((key) => {
                        const Icon = SECTION_CONFIG[key].icon;
                        return (
                            <button
                                key={key}
                                onClick={() => setActiveSection(key)}
                                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                                    activeSection === key
                                        ? SECTION_CONFIG[key].tone.button
                                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                                }`}
                            >
                                <Icon size={14} />
                                {SECTION_CONFIG[key].label}
                            </button>
                        );
                    })}
                </div>

                {hasQuery && (
                    <div className="mb-6 text-sm text-slate-600">
                        {totalMatches > 0 ? `${totalMatches} result${totalMatches === 1 ? '' : 's'} found` : 'No results found'}
                    </div>
                )}

                <div
                    className={`gap-8 ${activeSection === 'ALL' ? 'grid grid-cols-1 lg:grid-cols-2' : 'space-y-8'}`}
                >
                    {visibleSectionKeys.map((key, index) => {
                        const sectionItems = groupedMaterials[key] || [];
                        const Icon = SECTION_CONFIG[key].icon;
                        return (
                            <div
                                key={key}
                                className={`rounded-3xl border ${SECTION_CONFIG[key].tone.soft} p-6 shadow-[0_18px_35px_rgba(30,41,59,0.09)] backdrop-blur ${SECTION_CONFIG[key].tone.ring}`}
                                style={{ animation: 'fadeUp 0.5s ease both', animationDelay: `${index * 80}ms` }}
                            >
                                <div className="mb-4 flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <Icon size={20} className={SECTION_CONFIG[key].tone.icon} />
                                        <h3 className="text-2xl font-black text-slate-900">{SECTION_CONFIG[key].label}</h3>
                                    </div>
                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${SECTION_CONFIG[key].tone.chip}`}>
                                        {sectionItems.length} items
                                    </span>
                                </div>
                                {sectionItems.length === 0 ? (
                                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
                                        No materials available in this section yet.
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        {sectionItems.map((item) => (
                                            <article
                                                key={item.id}
                                                className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-indigo-50/35 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                                            >
                                                <h4 className="line-clamp-2 text-lg font-bold text-slate-900">{item.title}</h4>
                                                <p className="mt-2 line-clamp-3 text-sm text-slate-600">{item.description || 'No description provided.'}</p>
                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {item.file && (
                                                        <a
                                                            href={item.file}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                                                        >
                                                            <FileText size={14} /> Open File
                                                        </a>
                                                    )}
                                                    {item.external_link && (
                                                        <a
                                                            href={item.external_link}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                                                        >
                                                            <Globe size={14} /> Open Link <ExternalLink size={12} />
                                                        </a>
                                                    )}
                                                    {isAdmin && (
                                                        <button
                                                            onClick={() => handleStartEdit(item)}
                                                            className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-100"
                                                        >
                                                            <Pencil size={14} /> Edit
                                                        </button>
                                                    )}
                                                    {isAdmin && (
                                                        <button
                                                            onClick={() => handleDelete(item.id)}
                                                            className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                                                        >
                                                            <Trash2 size={14} /> Delete
                                                        </button>
                                                    )}
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FreeMaterial;
