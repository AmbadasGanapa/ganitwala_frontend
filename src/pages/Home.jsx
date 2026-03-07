import { useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Video, TrendingUp, Users, ChevronRight, Star, CheckCircle, GraduationCap, Layout as LayoutIcon, Atom, Award, Clock, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowRight, PlusCircle, LinkIcon, Linkedin, Globe, Globe2Icon, PlaySquare, LucideLinkedin, LineChart, Link2OffIcon, Link2, Twitch, LucideTwitter } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 scroll-smooth">
            {/* 1. Hero Section */}
            <div className="relative bg-[#1a1b41] text-white py-20 px-6 overflow-hidden">
                {/* Abstract Background Elements */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 100 Q 50 50 100 100" stroke="white" strokeWidth="0.5" fill="none" />
                        <path d="M0 0 Q 50 50 100 0" stroke="white" strokeWidth="0.5" fill="none" />
                        <circle cx="80" cy="20" r="10" stroke="white" strokeWidth="0.5" fill="none" />
                        <rect x="10" y="50" width="10" height="10" stroke="white" strokeWidth="0.5" fill="none" transform="rotate(45 15 55)" />
                    </svg>
                </div>

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block bg-orange-500/10 text-orange-400 border border-orange-500/20 px-4 py-1 rounded-full text-xs font-bold mb-6 flex items-center gap-2 w-fit">
                            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse animate-duration-2000"></span>
                            Admissions Open for 2024-25
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                            Master Mathematics <br /> with <span className="text-orange-400">Ganitwala</span>
                        </h1>
                        <p className="text-gray-300 text-lg mb-8 max-w-xl leading-relaxed">
                            Pune's premier coaching institute for JEE, NEET, and competitive exams.
                            Experience personalized learning, expert guidance, and proven results.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/register')}
                                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-lg font-bold text-lg shadow-lg shadow-orange-900/20 transition-all flex items-center gap-2"
                            >
                                Start Your Journey <ChevronRight size={20} />
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-transparent border border-gray-600 hover:border-white text-white px-8 py-3.5 rounded-lg font-bold text-lg transition-all flex items-center gap-2"
                            >
                                <LayoutIcon size={20} /> Explore Courses
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Geometric Hero Image/Illustration Placement */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden md:block"
                    >
                        {/* Simulated 3D Shapes based on screenshot */}
                        <div className="relative w-full h-[400px]">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/30 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-10 left-10 w-40 h-40 bg-blue-600/30 rounded-full blur-3xl"></div>
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/3771/3771278.png"
                                alt="Math Geometry"
                                className="absolute right-10 top-10 w-24 opacity-80 animate-bounce"
                                style={{ animationDuration: '3s' }}
                            />
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/2641/2641457.png"
                                alt="Pyramid"
                                className="absolute left-20 bottom-20 w-32 opacity-80"
                            />
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white/5 text-9xl font-black select-none">
                                ∫dx
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* 3. Benefits & Stats Section */}
            <div className="py-24 px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left: Text Content */}
                    <div className="lg:w-1/2">
                        <div className="inline-block bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-bold mb-4">
                            Why Ganitwala?
                        </div>
                        <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
                            Where Mathematics Meets <span className="text-teal-600">Excellence</span>
                        </h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            At Ganitwala, we don't just teach—we inspire. Our unique approach combines rigorous academics with personalized mentoring to bring out the best in every student.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: <Atom size={20} />, title: 'Result-Oriented Teaching', desc: 'Our proven methodology focuses on conceptual clarity and exam-oriented preparation.' },
                                { icon: <Users size={20} />, title: 'Personalized Learning', desc: 'Small batch sizes ensure individual attention and customized learning paths.' },
                                { icon: <Award size={20} />, title: 'Expert Faculty', desc: 'Learn from IIT/NIT alumni and experienced educators with decades of expertise.' }
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex shrink-0 items-center justify-center">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-900 mb-1">{item.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Blue Stats Card */}
                    <div className="lg:w-1/2 w-full">
                        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>

                            <h3 className="text-2xl font-bold mb-8 relative z-10">Our Track Record Speaks</h3>

                            <div className="grid grid-cols-2 gap-6 relative z-10">
                                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
                                    <div className="text-4xl font-black mb-1">15+</div>
                                    <div className="text-indigo-200 text-sm">Years of Excellence</div>
                                </div>
                                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
                                    <div className="text-4xl font-black mb-1">500+</div>
                                    <div className="text-indigo-200 text-sm">IIT Selections</div>
                                </div>
                                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
                                    <div className="text-4xl font-black mb-1">98%</div>
                                    <div className="text-indigo-200 text-sm">Pass Rate</div>
                                </div>
                                <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
                                    <div className="text-4xl font-black mb-1">50+</div>
                                    <div className="text-indigo-200 text-sm">Top 100 Rankers</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Courses Section (Slideshow) */}
            <div id="courses" className="py-24 px-6 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                            Our Programs
                        </div>
                        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                            Courses Designed for <span className="text-indigo-600">Your Success</span>
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            Explore our top-rated courses.
                        </p>
                    </div>

                    <CourseSlideshow />

                    <div className="text-center mt-12">
                        <button
                            onClick={() => navigate('/courses')}
                            className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                        >
                            View All Courses →
                        </button>
                    </div>
                </div>
            </div>

            {/* 5. Testimonials Section */}
            <div className="py-24 px-6 bg-indigo-50/50">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                        Success Stories
                    </div>
                    <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
                        What Our <span className="text-indigo-600">Students Say</span>
                    </h2>

                    <div className="bg-white p-12 rounded-3xl shadow-xl relative">
                        <div className="absolute top-8 left-8 text-indigo-100">
                            <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14.017 21L14.017 18C14.017 16.896 14.914 16 16.017 16H19.017C19.569 16 20.017 15.552 20.017 15V9C20.017 8.448 19.569 8 19.017 8H15.017C14.465 8 14.017 8.448 14.017 9H11.017C11.017 7.343 12.36 6 14.017 6H19.017C19.569 6 20.017 5.552 20.017 5V3H14.017C10.703 3 8.017 5.686 8.017 9V19C8.017 20.105 8.914 21 10.017 21H14.017ZM5.017 21L5.017 18C5.017 16.896 5.914 16 7.017 16H10.017C10.569 16 11.017 15.552 11.017 15V9C11.017 8.448 10.569 8 10.017 8H6.017C5.465 8 5.017 8.448 5.017 9H2.017C2.017 7.343 3.36 6 5.017 6H10.017C10.569 6 11.017 5.552 11.017 5V3H5.017C1.703 3 -0.983 5.686 -0.983 9V19C-0.983 20.105 -0.086 21 1.017 21H5.017Z" />
                            </svg>
                        </div>

                        <div className="flex flex-col items-center">
                            <img
                                src="https://randomuser.me/api/portraits/women/44.jpg"
                                alt="Student"
                                className="w-20 h-20 rounded-full border-4 border-white shadow-lg mb-6"
                            />
                            <div className="flex gap-1 text-yellow-400 mb-6">
                                <Star fill="currentColor" size={20} />
                                <Star fill="currentColor" size={20} />
                                <Star fill="currentColor" size={20} />
                                <Star fill="currentColor" size={20} />
                                <Star fill="currentColor" size={20} />
                            </div>
                            <p className="text-xl text-gray-700 italic mb-8 relative z-10">
                                "Ganitwala transformed my approach to problem-solving. The faculty's dedication and the structured curriculum helped me crack JEE Advanced with an excellent rank. Forever grateful!"
                            </p>
                            <div className="text-center">
                                <h4 className="font-bold text-lg text-gray-900">Priya Sharma</h4>
                                <p className="text-indigo-600 font-medium text-sm">JEE Advanced 2023 - AIR 234</p>
                                <p className="text-gray-400 text-xs mt-1">Student of 2-Year Classroom Program</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 6. CTA Section - Ready to Begin */}
            <div className="py-24 px-6 bg-blue-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-600">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10"
                        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto text-center relative z-10 text-white">
                    <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
                        🗓️ Limited Seats Available
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                        Ready to Begin Your <span className="text-orange-400">Success Journey?</span>
                    </h2>

                    <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
                        Take the first step towards your dream college. Book a free counseling session with our experts and discover the perfect learning path for you.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/register')}
                            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-orange-900/20 w-full sm:w-auto flex justify-center items-center gap-2"
                        >
                            Enroll Now <ArrowRight size={20} />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg w-full sm:w-auto flex justify-center items-center gap-2 backdrop-blur-sm"
                        >
                            <Phone size={20} /> Book Free Counseling
                        </motion.button>
                    </div>

                    <div className="text-blue-200 text-sm font-medium">
                        Join 5000+ students who trusted Ganitwala for their success
                    </div>
                </div>
            </div>

        </div>
    );
};

const CourseSlideshow = () => {
    const [courses, setCourses] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await axios.get('http://127.0.0.1:8000/api/courses/');
                setCourses(response.data);
            } catch (error) {
                console.error("Failed to fetch courses", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    // Auto-play
    useEffect(() => {
        if (courses.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % courses.length);
        }, 4000); // Change every 4 seconds
        return () => clearInterval(interval);
    }, [courses.length]);

    if (loading) return <div className="text-center py-10">Loading recommended courses...</div>;
    if (courses.length === 0) return <div className="text-center py-10 text-gray-500">No courses available at the moment.</div>;

    // Use a subset for the carousel (or all if few)
    // We will show 1 main card or a row depending on design.
    // For a simple "Slideshow", showing one prominent card or a visible grid that slides is good.
    // Let's do a responsive slideshow: 3 items visible on desktop, 1 on mobile.

    // Actually, user asked for "Slideshow form". Let's do a 3-card carousel loop.
    const visibleCount = 3;
    // Logic to get circular slice
    const getVisibleCourses = () => {
        if (courses.length <= visibleCount) return courses;
        let visible = [];
        for (let i = 0; i < visibleCount; i++) {
            visible.push(courses[(currentIndex + i) % courses.length]);
        }
        return visible;
    };

    const visibleCourses = getVisibleCourses();

    return (
        <div className="relative">
            <div className="grid md:grid-cols-3 gap-8">
                {visibleCourses.map((course, idx) => (
                    <motion.div
                        key={`${course.id}-${currentIndex}-${idx}`} // Unique key to trigger animation on change
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group cursor-pointer h-full flex flex-col"
                        onClick={() => navigate(`/courses/${course.id}`)}
                    >
                        <div className="h-48 bg-gray-100 relative overflow-hidden">
                            {course.thumbnail ? (
                                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-indigo-50 text-indigo-300 font-black text-4xl">
                                    {(Array.isArray(course.category) ? course.category[0] : course.category)?.[0] || 'C'}
                                </div>
                            )}
                            <div className="absolute top-4 right-4 flex gap-1 flex-wrap justify-end">
                                {(Array.isArray(course.category) ? course.category.slice(0, 2) : [course.category]).map((cat, i) => (
                                    <span key={i} className="bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded shadow-sm">
                                        {cat}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{course.title}</h3>
                            <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.description}</p>

                            <div className="mt-auto flex justify-between items-center border-t border-gray-100 pt-4">
                                <span className="text-lg font-bold text-indigo-600">₹{course.price}</span>
                                <span className="text-xs text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded">{course.duration}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
                {courses.length > visibleCount && courses.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-indigo-600 w-6' : 'bg-gray-300'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

// Deprecated CourseCard removed or kept for reference? I replaced the usage above.
// I will remove CourseCard function definition as it is no longer used in the main view.


export default Home;
