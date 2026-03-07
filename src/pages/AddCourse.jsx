import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { Upload, BookOpen, DollarSign, Clock, Layout, ChevronLeft, CheckCircle } from 'lucide-react';

const AddCourse = () => {
    const navigate = useNavigate();
    const { id } = useParams(); // Get course ID if in Edit Mode
    const isEditMode = !!id;

    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true); // Defined pageLoading
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'OTHER', // Reverted to string
        duration: '12 Weeks',
        price: '',
        syllabus: '',
        thumbnail: null
    });
    const [previewUrl, setPreviewUrl] = useState(null);

    const categories = ['BCA', 'BBA', 'MCA', 'MBA', 'BE', 'OTHER'];

    useEffect(() => {
        const initializeProps = async () => {
            const token = localStorage.getItem('access_token');
            if (!token) {
                navigate('/login');
                return;
            }

            try {
                // 1. Check Admin Role
                const profileRes = await axios.get('http://127.0.0.1:8000/api/profile/', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (profileRes.data.role !== 'ADMIN') {
                    alert('Access Denied: Admins only.');
                    navigate('/');
                    return;
                }

                // 2. If Edit Mode, Fetch Course Data
                if (isEditMode) {
                    const courseRes = await axios.get(`http://127.0.0.1:8000/api/courses/${id}/`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    const course = courseRes.data;
                    setFormData({
                        title: course.title,
                        description: course.description,
                        category: course.category || 'OTHER',
                        duration: course.duration || '12 Weeks',
                        price: course.price,
                        syllabus: course.syllabus || '',
                        thumbnail: null
                    });
                    if (course.thumbnail) {
                        setPreviewUrl(course.thumbnail);
                    }
                }
            } catch (err) {
                console.error("Initialization error", err);
                // Don't block access on error, just log it? Or show error?
                // For now, allow proceed but maybe show alert if critical failure
            } finally {
                setPageLoading(false);
            }
        };

        initializeProps();
    }, [id, isEditMode, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, thumbnail: file }));
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('access_token');
            const data = new FormData();

            Object.keys(formData).forEach(key => {
                if (key === 'thumbnail') {
                    if (formData.thumbnail instanceof File) {
                        data.append('thumbnail', formData.thumbnail);
                    }
                } else if (key === 'price') {
                    // Ensure price is 0 if empty
                    data.append('price', formData.price || '0');
                } else {
                    data.append(key, formData[key]);
                }
            });

            const config = {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            };

            if (isEditMode) {
                await axios.put(`http://127.0.0.1:8000/api/courses/${id}/`, data, config);
            } else {
                await axios.post('http://127.0.0.1:8000/api/courses/', data, config);
            }

            navigate('/admin/courses');
        } catch (error) {
            console.error('Error saving course:', error);
            if (error.response) {
                if (error.response.status === 401) {
                    alert('Session expired. Please login again.');
                    localStorage.removeItem('access_token');
                    localStorage.removeItem('refresh_token');
                    navigate('/login');
                    return;
                }
                if (error.response.data) {
                    // Format validation errors
                    const errorMsg = Object.entries(error.response.data)
                        .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(', ') : msgs}`)
                        .join('\n');
                    alert(`Failed to save course:\n${errorMsg}`);
                } else {
                    alert('Failed to save course. Server error.');
                }
            } else {
                alert('Failed to save course. Please check connection.');
            }
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return (
            <div className="min-h-screen flex flex-col gap-4 items-center justify-center bg-gray-50 text-indigo-600">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
                <p className="font-bold text-lg animate-pulse">Verifying Access...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 md:p-12">
            <div className="bg-white w-full max-w-4xl rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                {/* Left Side - Visual/Info */}
                <div className="md:w-1/3 bg-indigo-600 p-8 text-white flex flex-col justify-between">
                    <div>
                        <button onClick={() => navigate('/admin/courses')} className="flex items-center gap-2 text-indigo-200 hover:text-white transition-colors mb-8">
                            <ChevronLeft size={20} /> Back to Panel
                        </button>
                        <h1 className="text-3xl font-bold mb-4">{isEditMode ? 'Edit Course' : 'Create Course'}</h1>
                        <p className="text-indigo-200">
                            {isEditMode ? 'Update course details and content.' : 'Add a new course to the catalog.'}
                        </p>
                    </div>

                    <div className="mt-12 space-y-4">
                        <div className="bg-indigo-500/30 p-4 rounded-xl backdrop-blur-sm">
                            <h3 className="font-bold flex items-center gap-2 mb-2"><BookOpen size={18} /> Structure</h3>
                            <p className="text-sm text-indigo-100">Organize content effectively.</p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="md:w-2/3 p-8 md:p-12">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Course Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                                    placeholder="e.g. Advanced Calculus"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none resize-none"
                                placeholder="Brief overview..."
                                required
                            ></textarea>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Duration</label>
                                <div className="relative">
                                    <Clock className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                                        placeholder="e.g. 12 Weeks"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Price (₹)</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                                        placeholder="0.00"
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Syllabus</label>
                            <textarea
                                name="syllabus"
                                value={formData.syllabus}
                                onChange={handleChange}
                                rows="4"
                                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none resize-none"
                                placeholder="Detailed curriculum..."
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Thumbnail</label>
                            <div className="flex items-center gap-4">
                                <label className="flex-1 cursor-pointer bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center hover:border-indigo-500 hover:bg-indigo-50 transition-all">
                                    <Upload className="text-gray-400 mb-2" size={24} />
                                    <span className="text-sm text-gray-500 font-medium">Click to upload image</span>
                                    <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                                </label>
                                {previewUrl && (
                                    <div className="w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
                                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                                ) : (
                                    <>
                                        {isEditMode ? 'Update Course' : 'Create Course'}
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddCourse;
