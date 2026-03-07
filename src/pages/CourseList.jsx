import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Star, Clock, ChevronRight } from 'lucide-react';


const CourseList = () => {
    const [courses, setCourses] = useState([]);
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('ALL');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('access_token');
                const headers = { Authorization: `Bearer ${token}` };

                // Fetch Profile and Courses in parallel
                const [profileRes, coursesRes] = await Promise.all([
                    token
                        ? axios.get('http://127.0.0.1:8000/api/profile/', { headers }).catch(() => ({ data: null }))
                        : Promise.resolve({ data: null }),
                    axios.get('http://127.0.0.1:8000/api/courses/')
                ]);

                setUserProfile(profileRes.data);
                setCourses(coursesRes.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    );

    // Recommendation Logic
    const userQualification = userProfile?.education_qualification;
    const recommendedCourses = userQualification
        ? courses.filter(course => course.category === userQualification)
        : [];

    // Filter Logic for "Explore All"
    const filteredCourses = selectedCategory === 'ALL'
        ? courses
        : courses.filter(course => course.category === selectedCategory);

    const categories = ['ALL', 'BCA', 'BBA', 'MCA', 'MBA', 'BE', 'OTHER'];

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        {userProfile?.first_name ? (
                            <h1 className="text-4xl font-black text-gray-900 mb-2">
                                Welcome back, <span className="text-indigo-600">{userProfile.first_name}</span>!
                            </h1>
                        ) : (
                            <h1 className="text-4xl font-black text-gray-900 mb-2">Explore Our Courses</h1>
                        )}
                        <p className="text-gray-500">
                            Browse all available courses and choose the path that matches your goals.
                        </p>
                    </div>
                </div>

                {/* Recommended Section */}
                {recommendedCourses.length > 0 && (
                    <div className="mb-16">
                        <div className="flex items-center gap-2 mb-6">
                            <Star className="text-yellow-500 fill-yellow-500" />
                            <h2 className="text-2xl font-bold text-gray-800">
                                Recommended for <span className="text-indigo-600">{userQualification}</span> Students
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {recommendedCourses.map(course => (
                                <CourseCard key={course.id} course={course} recommended={true} />
                            ))}
                        </div>
                    </div>
                )}

                {/* All Courses Section */}
                <div>
                    <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                            <BookOpen className="text-gray-600" /> Explore All Courses
                        </h2>

                        {/* Category Filter */}
                        <div className="flex overflow-x-auto pb-2 gap-2 w-full md:w-auto scrollbar-hide">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${selectedCategory === cat
                                            ? 'bg-gray-900 text-white shadow-lg'
                                            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {filteredCourses.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                            <p className="text-gray-400 text-lg">No courses found in this category.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredCourses.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const CourseCard = ({ course, recommended }) => (
    <Link to={`/courses/${course.id}`} className="group block h-full">
        <motion.div
            whileHover={{ y: -5 }}
            className={`bg-white rounded-2xl overflow-hidden h-full border transition-all ${recommended
                    ? 'border-indigo-200 shadow-xl shadow-indigo-100 ring-1 ring-indigo-50'
                    : 'border-gray-100 shadow-md hover:shadow-xl'
                }`}
        >
            <div className={`h-48 relative overflow-hidden ${recommended ? 'bg-gradient-to-br from-indigo-600 to-violet-600' : 'bg-gray-200'}`}>
                {course.thumbnail ? (
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <span className={`text-4xl font-black ${recommended ? 'text-white/20' : 'text-gray-400'}`}>
                            {course.category || 'COURSE'}
                        </span>
                    </div>
                )}
                {recommended && (
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">
                        Recommended
                    </div>
                )}
                <div className="absolute bottom-4 left-4">
                    <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                        {course.category}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col h-[calc(100%-12rem)]">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                        {course.title}
                    </h3>
                </div>

                <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
                    {course.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-gray-400 mb-6 pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-1">
                        <Clock size={14} /> <span>12 Weeks</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <BookOpen size={14} /> <span>24 Lessons</span>
                    </div>
                </div>

                <div className="flex justify-between items-center mt-auto">
                    <div className="text-lg font-bold text-gray-900">
                        {course.price > 0 ? `₹${course.price}` : 'Free'}
                    </div>
                    <span className="text-indigo-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Details <ChevronRight size={16} />
                    </span>
                </div>
            </div>
        </motion.div>
    </Link>
);

export default CourseList;
