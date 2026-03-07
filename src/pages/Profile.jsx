import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Camera, Mail, Phone, Save, User } from 'lucide-react';

const extrasStorageKey = 'student_profile_extras';

const defaultExtras = {
    parent_name: '',
    parent_contact: '',
    parent_email: '',
    current_course: '',
    course_batch: '',
};

const Profile = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [photoPreview, setPhotoPreview] = useState('');

    const [profile, setProfile] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        education_qualification: '',
        address: '',
        profile_photo: null,
    });

    const [extras, setExtras] = useState(defaultExtras);

    const fetchProfile = useCallback(async () => {
        try {
            const token = localStorage.getItem('access_token');
            if (!token) {
                navigate('/login');
                return;
            }

            const response = await axios.get('http://127.0.0.1:8000/api/profile/', {
                headers: { Authorization: `Bearer ${token}` },
            });

            setProfile({
                first_name: response.data.first_name || '',
                last_name: response.data.last_name || '',
                email: response.data.email || '',
                phone_number: response.data.phone_number || '',
                education_qualification: response.data.education_qualification || '',
                address: response.data.address || '',
                profile_photo: response.data.profile_photo || null,
            });

            const rawExtras = localStorage.getItem(extrasStorageKey);
            if (rawExtras) {
                setExtras({ ...defaultExtras, ...JSON.parse(rawExtras) });
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleExtrasChange = (e) => {
        setExtras({ ...extras, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setProfile({ ...profile, profile_photo: file });
        setPhotoPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        const formData = new FormData();
        const allowedKeys = ['first_name', 'last_name', 'phone_number', 'education_qualification', 'address', 'profile_photo'];
        allowedKeys.forEach((key) => {
            const value = profile[key];
            if (value !== null && value !== undefined && value !== '') {
                formData.append(key, value);
            }
        });

        try {
            const token = localStorage.getItem('access_token');
            await axios.patch('http://127.0.0.1:8000/api/profile/', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            localStorage.setItem(extrasStorageKey, JSON.stringify(extras));
            setMessage('Profile updated successfully.');
            await fetchProfile();
        } catch {
            setMessage('Failed to update profile.');
        }
    };


    if (loading) {
        return <div className="flex min-h-screen items-center justify-center">Loading profile...</div>;
    }

    const avatarSrc =
        photoPreview ||
        (typeof profile.profile_photo === 'string' && profile.profile_photo ? profile.profile_photo : 'https://via.placeholder.com/150');

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl rounded-2xl bg-white shadow-xl">
                <div className="flex items-center justify-between bg-indigo-700 px-8 py-5 text-white">
                    <h1 className="text-2xl font-bold">Account Profile</h1>
                    <button onClick={() => navigate('/')} className="text-sm hover:text-indigo-100">
                        Back to Home
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8 p-8">
                    {message && (
                        <div className={`rounded-md p-3 text-sm ${message.includes('successfully') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            {message}
                        </div>
                    )}

                    <div className="flex flex-col items-center gap-3">
                        <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-lg">
                            <img src={avatarSrc} alt="Profile" className="h-full w-full object-cover" />
                            <label htmlFor="profile_photo" className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-indigo-700 p-2 text-white">
                                <Camera size={14} />
                            </label>
                        </div>
                        <input id="profile_photo" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                    </div>

                    <section>
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Personal & Contact</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                            <input name="first_name" value={profile.first_name} onChange={handleChange} placeholder="First Name" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                            <input name="last_name" value={profile.last_name} onChange={handleChange} placeholder="Last Name" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-600">
                                <Mail size={14} /> {profile.email || 'Email'}
                            </div>
                            <div className="flex items-center rounded-lg border border-slate-300 px-3">
                                <Phone size={14} className="text-slate-400" />
                                <input name="phone_number" value={profile.phone_number} onChange={handleChange} placeholder="Phone Number" className="w-full px-2 py-2.5 text-sm outline-none" />
                            </div>
                            <div className="flex items-center rounded-lg border border-slate-300 px-3 md:col-span-2">
                                <BookOpen size={14} className="text-slate-400" />
                                <select name="education_qualification" value={profile.education_qualification} onChange={handleChange} className="w-full bg-transparent px-2 py-2.5 text-sm outline-none">
                                    <option value="">Education Qualification</option>
                                    <option value="BCA">BCA</option>
                                    <option value="BBA">BBA</option>
                                    <option value="MCA">MCA</option>
                                    <option value="MBA">MBA</option>
                                    <option value="BE">BE</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>
                            <textarea name="address" value={profile.address} onChange={handleChange} rows="3" placeholder="Address" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 md:col-span-2" />
                        </div>
                    </section>

                    <section>
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Parent Details</h2>
                        <div className="grid gap-4 md:grid-cols-3">
                            <input name="parent_name" value={extras.parent_name} onChange={handleExtrasChange} placeholder="Parent Name" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                            <input name="parent_contact" value={extras.parent_contact} onChange={handleExtrasChange} placeholder="Parent Contact" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                            <input name="parent_email" value={extras.parent_email} onChange={handleExtrasChange} placeholder="Parent Email" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                        </div>
                    </section>

                    <section>
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Course Details</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                            <input name="current_course" value={extras.current_course} onChange={handleExtrasChange} placeholder="Current Course" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                            <input name="course_batch" value={extras.course_batch} onChange={handleExtrasChange} placeholder="Batch (e.g. Morning A)" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500" />
                        </div>
                    </section>

                    <section>
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Internship Applications</h2>
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                            <p className="text-sm text-slate-600">
                                Apply for internships from the dedicated internship page for offer letters, start dates, and role selection.
                            </p>
                            <button
                                type="button"
                                onClick={() => navigate('/internship')}
                                className="mt-3 inline-flex items-center rounded-lg bg-indigo-700 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-800"
                            >
                                Go to Internship Page
                            </button>
                        </div>
                    </section>

                    <div className="flex justify-end">
                        <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-800">
                            <Save size={16} /> Save Profile
                        </button>
                    </div>
                    <p className="text-xs text-slate-500">
                        Note: Parent, course, and internship details are saved in browser storage until backend fields are added.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Profile;
