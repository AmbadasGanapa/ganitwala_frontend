import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Footer = () => {
    return (
        <footer className="border-t border-gray-800 bg-[#0f172a] px-6 pb-10 pt-20 text-gray-300">
            <div className="mx-auto mb-16 grid max-w-7xl gap-12 md:grid-cols-5">
                <div>
                    <div className="mb-6 flex items-center gap-2">
                        <div className="h-10 w-10 overflow-hidden rounded-lg">
                            <img src={logo} alt="Ganitwala logo" className="h-full w-full object-cover" />
                        </div>
                        <div className="flex flex-col leading-tight">
                            <span className="text-xl font-black tracking-tight text-white">Ganitwala</span>
                            <span className="text-xs font-medium text-gray-400">Coaching Institute, Pune</span>
                        </div>
                    </div>
                    <p className="mb-8 text-sm leading-relaxed text-gray-400">
                        Empowering students through quality education in Mathematics and Science. Your success is our mission.
                    </p>
                    <div className="space-y-4 text-sm">
                        <div className="flex items-start gap-3">
                            <MapPin size={20} className="mt-1 shrink-0 text-orange-500" />
                            <span>Pune, Maharashtra, India</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone size={20} className="shrink-0 text-orange-500" />
                            <span>+91 98765 43210</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail size={20} className="shrink-0 text-orange-500" />
                            <span>info@ganitwala.edu</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="mb-6 text-lg font-bold text-white">Quick Links</h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link to="/" className="transition-colors hover:text-orange-500">Home</Link></li>
                        <li><Link to="/courses" className="transition-colors hover:text-orange-500">Courses</Link></li>
                        <li><Link to="/about" className="transition-colors hover:text-orange-500">About Us</Link></li>
                        <li><Link to="/contact" className="transition-colors hover:text-orange-500">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-6 text-lg font-bold text-white">Our Courses</h4>
                    <ul className="space-y-3 text-sm">
                        <li><span className="transition-colors hover:text-orange-500">JEE Main and Advanced</span></li>
                        <li><span className="transition-colors hover:text-orange-500">NEET Preparation</span></li>
                        <li><span className="transition-colors hover:text-orange-500">MHT-CET</span></li>
                        <li><span className="transition-colors hover:text-orange-500">Foundation 8-10</span></li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-6 text-lg font-bold text-white">Important Links</h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link to="/verify" className="transition-colors hover:text-orange-500">Verify Internship</Link></li>
                        <li><Link to="/careers" className="transition-colors hover:text-orange-500">Careers</Link></li>
                        <li><Link to="/terms-and-conditions" className="transition-colors hover:text-orange-500">Terms and Conditions</Link></li>
                        <li><Link to="/refund-policy" className="transition-colors hover:text-orange-500">Refund Policy</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-6 text-lg font-bold text-white">Support</h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link to="/counselling/career" className="transition-colors hover:text-orange-500">Counseling</Link></li>
                        <li><Link to="/login" className="transition-colors hover:text-orange-500">Student Login</Link></li>
                        <li><Link to="/register" className="transition-colors hover:text-orange-500">Enroll Now</Link></li>
                        <li><span className="transition-colors hover:text-orange-500">FAQs</span></li>
                    </ul>
                </div>
            </div>

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 md:flex-row">
                <p className="text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Ganitwala Coaching Institute. All rights reserved.
                </p>
                <div className="flex gap-4">
                    <a href="https://www.facebook.com/ganitwalaacademy/" className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all hover:bg-orange-500 hover:text-white">
                        <Facebook size={18} />
                    </a>
                    <a href="https://x.com/ganitwalaiw" className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all hover:bg-orange-500 hover:text-white">
                        <Twitter size={18} />
                    </a>
                    <a href="https://www.instagram.com/ganitwala/?hl=en" className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all hover:bg-orange-500 hover:text-white">
                        <Instagram size={18} />
                    </a>
                    <a href="https://www.youtube.com/channel/UCyC5kvXdS9a-CE9ZBLZBfhg" className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all hover:bg-orange-500 hover:text-white">
                        <Youtube size={18} />
                    </a>
                    <a href="https://www.linkedin.com/company/ganitwala/" className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-gray-400 transition-all hover:bg-orange-500 hover:text-white">
                        <Linkedin size={18} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
