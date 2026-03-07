import { Link } from 'react-router-dom';
import { KeyRound, Settings as SettingsIcon, UserCog } from 'lucide-react';

const Settings = () => {
    return (
        <section className="bg-slate-50 px-6 py-16 md:px-12">
            <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
                <div className="mb-8 flex items-center gap-3">
                    <SettingsIcon className="text-indigo-700" size={24} />
                    <h1 className="text-3xl font-black text-slate-900">Settings</h1>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Link to="/profile" className="rounded-2xl border border-slate-200 p-5 transition-colors hover:border-indigo-300 hover:bg-indigo-50">
                        <div className="mb-2 flex items-center gap-2 text-slate-900">
                            <UserCog size={18} />
                            <span className="font-bold">Account</span>
                        </div>
                        <p className="text-sm text-slate-600">Edit your student profile and personal details.</p>
                    </Link>

                    <Link to="/settings/change-password" className="rounded-2xl border border-slate-200 p-5 transition-colors hover:border-indigo-300 hover:bg-indigo-50">
                        <div className="mb-2 flex items-center gap-2 text-slate-900">
                            <KeyRound size={18} />
                            <span className="font-bold">Change Password</span>
                        </div>
                        <p className="text-sm text-slate-600">Update your current password for account security.</p>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Settings;
