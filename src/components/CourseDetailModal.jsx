import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Clock, Users, Star, CheckCircle } from 'lucide-react';

const CourseDetailModal = ({ course, onClose }) => {
    if (!course) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden relative"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/40 backdrop-blur rounded-full text-white transition-all"
                    >
                        <X size={24} />
                    </button>

                    {/* Header Image */}
                    <div className="h-48 bg-indigo-600 relative">
                        {course.thumbnail ? (
                            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover opacity-80" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-white/20">
                                <BookOpen size={64} />
                            </div>
                        )}
                        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <div className="flex gap-2 mb-2">
                                {Array.isArray(course.category) ? (
                                    course.category.map(cat => (
                                        <span key={cat} className="bg-indigo-500 text-white text-xs font-bold px-2 py-1 rounded">
                                            {cat}
                                        </span>
                                    ))
                                ) : (
                                    <span className="bg-indigo-500 text-white text-xs font-bold px-2 py-1 rounded">
                                        {course.category}
                                    </span>
                                )}
                            </div>
                            <h2 className="text-3xl font-bold text-white shadow-sm">{course.title}</h2>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
                        <div className="flex gap-4 text-sm text-gray-500 mb-6 border-b border-gray-100 pb-4">
                            <div className="flex items-center gap-1"><Clock size={16} className="text-indigo-600" /> {course.duration}</div>
                            <div className="flex items-center gap-1"><Users size={16} className="text-indigo-600" /> 120+ Enrolled</div>
                            <div className="flex items-center gap-1"><Star size={16} className="text-yellow-400 fill-current" /> 4.8 Rating</div>
                        </div>

                        <div className="mb-6">
                            <h3 className="font-bold text-gray-900 mb-2">Description</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {course.description}
                            </p>
                        </div>

                        {course.syllabus && (
                            <div className="mb-6">
                                <h3 className="font-bold text-gray-900 mb-2">Syllabus Highlights</h3>
                                <ul className="space-y-2">
                                    {course.syllabus.split('\n').slice(0, 5).map((line, i) => (
                                        <li key={i} className="flex gap-2 text-gray-600 text-sm">
                                            <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                                            {line}
                                        </li>
                                    ))}
                                    {course.syllabus.split('\n').length > 5 && (
                                        <li className="text-indigo-600 text-sm font-medium pt-1">
                                            + {course.syllabus.split('\n').length - 5} more topics...
                                        </li>
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                        <div className="text-2xl font-bold text-indigo-600">
                            {course.price > 0 ? `₹${course.price}` : 'Free'}
                        </div>
                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200">
                            Enroll Now
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default CourseDetailModal;
