import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronDown, Layout as LayoutIcon, LogOut, Menu, Moon, Settings, Sun, User, X } from 'lucide-react';
import logo from '../assets/logo.jpg';


const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showAdmin, setShowAdmin] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) return savedTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });
    const [profileSummary, setProfileSummary] = useState({
        first_name: '',
        last_name: '',
        profile_photo: '',
    });
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileExpandedSection, setMobileExpandedSection] = useState('');

    useEffect(() => {
        if (!theme) return;
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        const checkUserStatus = async () => {
            const token = localStorage.getItem('access_token');
            if (!token) {
                setShowAdmin(false);
                setIsLoggedIn(false);
                return;
            }

            try {
                const response = await axios.get('http://127.0.0.1:8000/api/profile/', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setShowAdmin(response.data.role === 'ADMIN');
                setIsLoggedIn(true);
                setProfileSummary({
                    first_name: response.data.first_name || '',
                    last_name: response.data.last_name || '',
                    profile_photo: response.data.profile_photo || '',
                });
            } catch {
                setShowAdmin(false);
                setIsLoggedIn(false);
            }
        };

        checkUserStatus();
    }, [location.pathname]);

    const currentPath = location.pathname;
    const active =
        currentPath === '/'
            ? 'home'
            : currentPath.startsWith('/kids-school')
                ? 'kids-school'
                : currentPath.startsWith('/coaching')
                    ? 'coaching'
            : currentPath.startsWith('/courses')
                ? 'courses'
                : currentPath.startsWith('/internship')
                    ? 'internship'
                : currentPath.startsWith('/embrace-wellness')
                    ? 'embrace-wellness'
                : currentPath.startsWith('/about')
                    ? 'about'
                    : currentPath.startsWith('/contact')
                        ? 'contact'
                        : currentPath.startsWith('/counselling')
                            ? 'counselling'
                                : currentPath.startsWith('/free-material')
                                    ? 'free-material'
                                    : currentPath.startsWith('/shikshan-sahayya-manch')
                                        ? 'shikshan-sahayya-manch'
                                        : '';

    const linkClass = (key) =>
        active === key
            ? 'inline-flex shrink-0 items-center rounded-full bg-gradient-to-r from-[#0f5e9c] to-[#3a86c8] px-3 py-2 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(15,94,156,0.28)] transition-all duration-200'
            : 'inline-flex shrink-0 items-center rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 hover:text-indigo-700';
    const childLinkClass = 'block rounded-lg px-3 py-2 text-gray-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 hover:text-indigo-700';

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
        setMobileExpandedSection('');
    };

    const toggleMobileSection = (section) => {
        setMobileExpandedSection((prev) => (prev === section ? '' : section));
    };

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setIsLoggedIn(false);
        setShowAdmin(false);
        navigate('/login');
    };

    const displayName = `${profileSummary.first_name} ${profileSummary.last_name}`.trim() || 'Profile';

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-4 px-4 py-4 sm:px-6 md:flex-nowrap lg:px-8">
                <button className="flex min-w-0 shrink-0 items-center gap-3" onClick={() => navigate('/')}>
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-[0_10px_24px_rgba(15,94,156,0.34)] transition-transform duration-200 hover:scale-105">
                        <img src={logo} alt="Ganitwala logo" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 text-left leading-tight">
                        <span className="block truncate text-lg font-black tracking-tight text-gray-900 sm:text-xl">Ganitwala</span>
                        <span className="block truncate text-xs font-medium text-gray-500"></span>
                    </div>
                </button>

                <div className="order-2 hidden min-w-0 flex-1 items-center gap-1 rounded-2xl bg-slate-50/90 px-2 py-1 ring-1 ring-slate-200/70 md:flex md:overflow-x-auto md:whitespace-nowrap md:text-[13px] xl:justify-center xl:overflow-visible lg:text-sm">
                <Link to="/" className={linkClass('home')}>Home</Link>
                <Link to="/kids-school" className={linkClass('kids-school')}>Kids School</Link>

                <div className="group relative shrink-0">
                    <Link to="/coaching" className={`inline-flex items-center gap-1 ${linkClass('coaching')}`}>
                        Coaching <ChevronDown size={14} />
                    </Link>
                    <div className="invisible absolute left-0 top-full z-20 mt-2 w-64 translate-y-1 rounded-xl border border-indigo-100 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        <Link to="/coaching?grade=5" className={childLinkClass}>
                            5th Grade Questions
                        </Link>
                        <Link to="/coaching?grade=10" className={childLinkClass}>
                            10th Grade Questions
                        </Link>
                        <Link to="/coaching?grade=12" className={childLinkClass}>
                            12th Grade Questions
                        </Link>
                    </div>
                </div>

                <div className="group relative shrink-0">
                    <Link to="/courses" className={`inline-flex items-center gap-1 ${linkClass('courses')}`}>
                        Courses <ChevronDown size={14} />
                    </Link>
                    <div className="invisible absolute left-0 top-full z-20 mt-2 w-64 translate-y-1 rounded-xl border border-indigo-100 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        <Link to="/foundational-mathematics" className={childLinkClass}>
                            Foundational Mathematics
                        </Link>
                        <Link to="/courses?category=spoken-english" className={childLinkClass}>
                            Spoken English
                        </Link>
                    </div>
                </div>

                <div className="group relative shrink-0">
                    <span className={`inline-flex cursor-default items-center gap-1 ${linkClass('counselling')}`}>
                        Counselling <ChevronDown size={14} />
                    </span>
                    <div className="invisible absolute left-0 top-full z-20 mt-2 w-56 translate-y-1 rounded-xl border border-indigo-100 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        <Link to="/counselling/career" className={childLinkClass}>
                            Career Counselling
                        </Link>
                        <Link to="/counselling/admission" className={childLinkClass}>
                            Admission Counselling
                        </Link>
                        <Link to="/exam-guide" className={childLinkClass}>
                            Exam Guide
                        </Link>
                    </div>
                </div>

                <Link to="/embrace-wellness" className={linkClass('embrace-wellness')}>Embrace Wellness</Link>
                <Link to="/internship" className={linkClass('internship')}>Internships</Link>
                <Link to="/free-material" className={linkClass('free-material')}>Free Material</Link>
                <Link to="/shikshan-sahayya-manch" className={linkClass('shikshan-sahayya-manch')}>Shikshan Sahayak Manch</Link>

                <Link to="/about" className={linkClass('about')}>About Us</Link>
                <Link to="/contact" className={linkClass('contact')}>Contact Us</Link>
            </div>

                <div className="order-3 ml-auto hidden shrink-0 items-center gap-4 md:flex">
                {isLoggedIn ? (
                    <div className="group relative">
                        <button className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700">
                            {profileSummary.profile_photo ? (
                                <img
                                    src={profileSummary.profile_photo}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User size={18} />
                            )}
                        </button>

                        <div className="invisible absolute right-0 top-full z-20 mt-2 w-64 rounded-xl border border-indigo-100 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
                            <div className="border-b border-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
                                {displayName}
                            </div>
                            <Link to="/profile" className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
                                Account
                            </Link>
                            <Link to="/my-courses" className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
                                My Courses
                            </Link>
                            <Link to="/certificates" className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
                                Certificates
                            </Link>
                                <div className="group/settings relative">
                                    <div className="flex cursor-default items-center justify-between rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
                                        <span className="inline-flex items-center gap-2"><Settings size={14} /> Settings</span>
                                        <ChevronDown size={14} />
                                    </div>
                                    <div className="invisible absolute right-full top-0 mr-2 w-48 rounded-xl border border-indigo-100 bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover/settings:visible group-hover/settings:opacity-100">
                                        <Link to="/settings/change-password" className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
                                            Change Password
                                        </Link>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                                >
                                    {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                                    {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                                </button>
                            <button
                                onClick={handleLogout}
                                className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-600 transition-colors hover:bg-rose-50"
                            >
                                <LogOut size={14} /> Logout
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <button
                            onClick={() => navigate('/login')}
                            className="brand-bg rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(15,94,156,0.25)] transition-transform duration-200 hover:scale-[1.03]"
                        >
                            Login
                        </button>
                    </>
                )}
                </div>

                <button
                    type="button"
                    onClick={() => {
                        if (mobileMenuOpen) {
                            closeMobileMenu();
                            return;
                        }
                        setMobileMenuOpen(true);
                    }}
                    className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-white text-gray-700 shadow-sm transition-colors hover:bg-indigo-50 md:hidden"
                    aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={mobileMenuOpen}
                >
                    {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {showAdmin && (
                <div className="hidden border-t border-slate-100 bg-white px-4 py-2 md:block sm:px-6 lg:px-8">
                    <div className="mx-auto flex max-w-[1600px] justify-end">
                        <Link
                            to="/dashboard"
                            className="brand-border inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold brand-text transition-all duration-200 hover:-translate-y-0.5 hover-brand-soft-bg"
                        >
                            <LayoutIcon size={14} /> Admin Panel
                        </Link>
                    </div>
                </div>
            )}

            {mobileMenuOpen && (
                <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-[0_12px_24px_rgba(0,0,0,0.06)] sm:px-6 md:hidden">
                    <div className="grid gap-2 text-sm font-medium">
                        <Link to="/" onClick={closeMobileMenu} className={linkClass('home')}>Home</Link>
                        <Link to="/kids-school" onClick={closeMobileMenu} className={linkClass('kids-school')}>Kids School</Link>

                        <button type="button" onClick={() => toggleMobileSection('coaching')} className="flex items-center justify-between rounded-lg px-3 py-2 text-left text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
                            <span>Coaching</span>
                            <ChevronDown size={16} className={`transition-transform ${mobileExpandedSection === 'coaching' ? 'rotate-180' : ''}`} />
                        </button>
                        {mobileExpandedSection === 'coaching' && (
                            <div className="grid gap-1 pl-4">
                                <Link to="/coaching?grade=5" onClick={closeMobileMenu} className={childLinkClass}>5th Grade Questions</Link>
                                <Link to="/coaching?grade=10" onClick={closeMobileMenu} className={childLinkClass}>10th Grade Questions</Link>
                                <Link to="/coaching?grade=12" onClick={closeMobileMenu} className={childLinkClass}>12th Grade Questions</Link>
                            </div>
                        )}

                        <button type="button" onClick={() => toggleMobileSection('courses')} className="flex items-center justify-between rounded-lg px-3 py-2 text-left text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
                            <span>Courses</span>
                            <ChevronDown size={16} className={`transition-transform ${mobileExpandedSection === 'courses' ? 'rotate-180' : ''}`} />
                        </button>
                        {mobileExpandedSection === 'courses' && (
                            <div className="grid gap-1 pl-4">
                                <Link to="/foundational-mathematics" onClick={closeMobileMenu} className={childLinkClass}>Foundational Mathematics</Link>
                                <Link to="/courses?category=spoken-english" onClick={closeMobileMenu} className={childLinkClass}>Spoken English</Link>
                            </div>
                        )}

                        <button type="button" onClick={() => toggleMobileSection('counselling')} className="flex items-center justify-between rounded-lg px-3 py-2 text-left text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">
                            <span>Counselling</span>
                            <ChevronDown size={16} className={`transition-transform ${mobileExpandedSection === 'counselling' ? 'rotate-180' : ''}`} />
                        </button>
                        {mobileExpandedSection === 'counselling' && (
                            <div className="grid gap-1 pl-4">
                                <Link to="/counselling/career" onClick={closeMobileMenu} className={childLinkClass}>Career Counselling</Link>
                                <Link to="/counselling/admission" onClick={closeMobileMenu} className={childLinkClass}>Admission Counselling</Link>
                                <Link to="/exam-guide" onClick={closeMobileMenu} className={childLinkClass}>Exam Guide</Link>
                            </div>
                        )}

                        <Link to="/embrace-wellness" onClick={closeMobileMenu} className={linkClass('embrace-wellness')}>Embrace Wellness</Link>
                        <Link to="/internship" onClick={closeMobileMenu} className={linkClass('internship')}>Internships</Link>
                        <Link to="/free-material" onClick={closeMobileMenu} className={linkClass('free-material')}>Free Material</Link>
                        <Link to="/shikshan-sahayya-manch" onClick={closeMobileMenu} className={linkClass('shikshan-sahayya-manch')}>Shikshan Sahayak Manch</Link>
                        <Link to="/about" onClick={closeMobileMenu} className={linkClass('about')}>About Us</Link>
                        <Link to="/contact" onClick={closeMobileMenu} className={linkClass('contact')}>Contact Us</Link>
                        {showAdmin && (
                            <Link
                                to="/dashboard"
                                onClick={closeMobileMenu}
                                className="brand-border mt-1 flex items-center gap-2 rounded-full border px-3 py-2 font-bold brand-text transition-colors hover-brand-soft-bg"
                            >
                                <LayoutIcon size={14} /> Admin Panel
                            </Link>
                        )}
                    </div>

                    <div className="mt-4 border-t border-slate-100 pt-4">
                        {isLoggedIn ? (
                            <div className="grid gap-2">
                                <div className="px-3 text-sm font-semibold text-slate-700">{displayName}</div>
                                <Link to="/profile" onClick={closeMobileMenu} className="rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">Account</Link>
                                <Link to="/my-courses" onClick={closeMobileMenu} className="rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">My Courses</Link>
                                <Link to="/certificates" onClick={closeMobileMenu} className="rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">Certificates</Link>
                                <Link to="/settings/change-password" onClick={closeMobileMenu} className="rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700">Change Password</Link>
                                <button
                                    type="button"
                                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-gray-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                                >
                                    {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                                    {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                                </button>
                                <button
                                    onClick={() => {
                                        closeMobileMenu();
                                        handleLogout();
                                    }}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-600 transition-colors hover:bg-rose-50"
                                >
                                    <LogOut size={14} /> Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={() => {
                                        closeMobileMenu();
                                        navigate('/login');
                                    }}
                                    className="brand-bg rounded-full px-4 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(15,94,156,0.25)] transition-transform duration-200 hover:scale-[1.02]"
                                >
                                    Login
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Header;
