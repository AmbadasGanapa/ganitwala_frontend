import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = ({ initialMode = 'signin' }) => {
    const [mode, setMode] = useState(initialMode === 'signup' ? 'signup' : 'signin');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [loginUsername, setLoginUsername] = useState('');
    const [loginPassword, setLoginPassword] = useState('');

    const [signupUsername, setSignupUsername] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');
    const [signupRole, setSignupRole] = useState('STUDENT');
    const [signupModal, setSignupModal] = useState({ open: false, message: '' });

    const navigate = useNavigate();
    const location = useLocation();
    const isSignup = useMemo(() => mode === 'signup', [mode]);

    const switchMode = (nextMode, clearMessages = true) => {
        if (clearMessages) {
            setError('');
            setSuccess('');
        }
        setMode(nextMode);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/token/', {
                username: loginUsername,
                password: loginPassword,
            });
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);

            const profileResponse = await axios.get('http://127.0.0.1:8000/api/profile/', {
                headers: { Authorization: `Bearer ${response.data.access}` },
            });
            if (profileResponse.data.role === 'ADMIN') {
                navigate('/dashboard');
            } else {
                const nextPath = location.state?.from || '/';
                navigate(nextPath);
            }
        } catch (loginError) {
            console.error('Login failed', loginError);
            setError('Invalid username or password.');
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/register/', {
                username: signupUsername,
                email: signupEmail,
                password: signupPassword,
                role: signupRole,
            });

            setLoginUsername(signupUsername);

            const emailStatus = response?.data?.email?.status;
            const emailMessage = response?.data?.email?.message;
            const successMessage =
                emailStatus === 'sent'
                    ? 'Account created successfully.\n Please Check Your Registered Email for Account Related Details.'
                    : `Account created successfully. ${emailMessage || 'Registration email could not be sent right now.'}`;

            setSuccess('');
            setSignupModal({ open: true, message: successMessage });
        } catch (registerError) {
            console.error('Registration failed', registerError);
            if (registerError.response && registerError.response.data) {
                const errorData = registerError.response.data;
                if (Array.isArray(errorData)) {
                    setError(errorData.join(', '));
                } else if (typeof errorData === 'object') {
                    const message = Object.entries(errorData)
                        .map(([key, value]) => `${key}: ${value}`)
                        .join(' ');
                    setError(message || 'Registration failed.');
                } else {
                    setError('Registration failed.');
                }
            } else {
                setError('Registration failed. Please check your connection and try again.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            {signupModal.open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-gray-200">
                        <h3 className="text-xl font-bold text-gray-900">Registration Successful</h3>
                        <p className="mt-3 text-sm text-gray-700">{signupModal.message}</p>
                        <div className="mt-6 flex justify-end">
                            <button
                                type="button"
                                onClick={() => {
                                    setSignupModal({ open: false, message: '' });
                                    switchMode('signin', false);
                                }}
                                className="rounded-xl bg-indigo-700 text-white font-semibold px-6 py-2.5 hover:bg-indigo-800 transition-colors"
                            >
                                OK
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="w-full max-w-6xl rounded-3xl bg-white border border-gray-200 shadow-2xl overflow-hidden">
                {(error || success) && (
                    <div className="px-6 pt-6">
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm" role="alert">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm" role="status">
                                {success}
                            </div>
                        )}
                    </div>
                )}

                <div className="relative hidden md:block h-[640px]">
                    <div className={`absolute top-0 h-full w-1/2 transition-transform duration-700 ease-in-out ${isSignup ? 'translate-x-full' : 'translate-x-0'} bg-white`}>
                        <div className="h-full overflow-hidden">
                            <div className={`flex w-[200%] h-full transition-transform duration-700 ease-in-out ${isSignup ? '-translate-x-1/2' : 'translate-x-0'}`}>
                                <form onSubmit={handleLogin} className="w-1/2 h-full p-12 flex flex-col justify-center gap-5">
                                    <h2 className="text-5xl font-black text-gray-900">Welcome Back!</h2>
                                    <p className="text-gray-500 text-lg">Sign in to your account</p>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">Username</label>
                                        <input
                                            type="text"
                                            className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500"
                                            value={loginUsername}
                                            placeholder='Your Username here!'
                                            onChange={(e) => setLoginUsername(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">Password</label>
                                        <input
                                            type="password"
                                            className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500"
                                            value={loginPassword}
                                            placeholder='Your Password here!'
                                            onChange={(e) => setLoginPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="mt-2 rounded-2xl bg-indigo-700 text-white font-bold py-3 hover:bg-indigo-800 transition-colors"
                                    >
                                        Sign In
                                    </button>
                                </form>

                                <form onSubmit={handleRegister} className="w-1/2 h-full p-12 flex flex-col justify-center gap-4">
                                    <h2 className="text-5xl font-black text-gray-900">Create Account</h2>
                                    <p className="text-gray-500 text-lg">Fill your details to get started</p>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">Username</label>
                                        <input
                                            type="text"
                                            className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500"
                                            value={signupUsername}
                                            onChange={(e) => setSignupUsername(e.target.value)}
                                            placeholder='Your Username here !'
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">Email</label>
                                        <input
                                            type="email"
                                            className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500"
                                            value={signupEmail}
                                            onChange={(e) => setSignupEmail(e.target.value)}
                                            placeholder='Your Password here!'
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">Role</label>
                                        <select
                                            className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500"
                                            value={signupRole}
                                            onChange={(e) => setSignupRole(e.target.value)}
                                        >
                                            <option value="STUDENT">Student</option>
                                            <option value="FACULTY">Faculty</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">Password</label>
                                        <input
                                            type="password"
                                            className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-500"
                                            value={signupPassword}
                                            onChange={(e) => setSignupPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="mt-2 rounded-2xl bg-indigo-700 text-white font-bold py-3 hover:bg-indigo-800 transition-colors"
                                    >
                                        Create Account
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div
                        className={`absolute top-0 h-full w-1/2 transition-transform duration-700 ease-in-out text-white ${
                            isSignup ? 'translate-x-0' : 'translate-x-full'
                        } bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-500`}
                    >
                        <div className="h-full flex flex-col justify-center items-center text-center p-14">
                            <h3 className="text-5xl font-black mb-6">{isSignup ? 'Welcome Back!' : 'Join Us Today!'}</h3>
                            <p className="text-xl text-indigo-100 max-w-md mb-10">
                                {isSignup
                                    ? 'Already have an account? Sign in and continue your learning journey.'
                                    : 'Create an account and start your journey to academic excellence with Ganitwala.'}
                            </p>
                            <button
                                type="button"
                                onClick={() => switchMode(isSignup ? 'signin' : 'signup')}
                                className="rounded-2xl border border-white/60 bg-white/10 px-10 py-3 text-2xl font-semibold hover:bg-white/20 transition-colors"
                            >
                                {isSignup ? 'Sign In' : 'Sign Up'}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="md:hidden p-6">
                    <h2 className="text-3xl font-black text-gray-900 mb-2">{isSignup ? 'Create Account' : 'Welcome Back!'}</h2>
                    <p className="text-gray-500 mb-6">{isSignup ? 'Fill your details to get started.' : 'Sign in to your account.'}</p>

                    {isSignup ? (
                        <form onSubmit={handleRegister} className="space-y-4">
                            <input
                                type="text"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                                placeholder="Username"
                                value={signupUsername}
                                onChange={(e) => setSignupUsername(e.target.value)}
                                required
                            />
                            <input
                                type="email"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                                placeholder="Email"
                                value={signupEmail}
                                onChange={(e) => setSignupEmail(e.target.value)}
                                required
                            />
                            <select
                                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                                value={signupRole}
                                onChange={(e) => setSignupRole(e.target.value)}
                            >
                                <option value="STUDENT">Student</option>
                                <option value="FACULTY">Faculty</option>
                            </select>
                            <input
                                type="password"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                                placeholder="Password"
                                value={signupPassword}
                                onChange={(e) => setSignupPassword(e.target.value)}
                                required
                            />
                            <button type="submit" className="w-full rounded-xl bg-indigo-700 text-white font-bold py-3">
                                Create Account
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleLogin} className="space-y-4">
                            <input
                                type="text"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                                placeholder="Username"
                                value={loginUsername}
                                onChange={(e) => setLoginUsername(e.target.value)}
                                required
                            />
                            <input
                                type="password"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                                placeholder="Password"
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                                required
                            />
                            <button type="submit" className="w-full rounded-xl bg-indigo-700 text-white font-bold py-3">
                                Sign In
                            </button>
                        </form>
                    )}

                    <button
                        type="button"
                        onClick={() => switchMode(isSignup ? 'signin' : 'signup')}
                        className="w-full mt-4 rounded-xl border border-indigo-600 text-indigo-700 font-semibold py-3"
                    >
                        {isSignup ? 'Back to Sign In' : 'Go to Sign Up'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
