import { useState } from 'react';
import { ChevronDown, Copyright, ShieldAlert, Scale, Lock } from 'lucide-react';

const sections = [
    {
        id: 'copyright-license',
        title: 'Copyright License',
        icon: Copyright,
        intro: 'Subject to this notice, you may use content and services from this website only as permitted below.',
        youMay: [
            'View pages from our website on a web browser.',
            'Download pages from our website for caching in a web browser.',
            'Print pages from our website.',
            'Stream audio/video files from our website.',
            'Use our website services by means of a web browser.',
        ],
        restrictions: [
            'Do not download material or save it on your device unless expressly permitted by this notice.',
            'Do not edit or modify any material on our website unless expressly permitted by this notice.',
            'Do not republish material from our website, including on another website.',
            'Do not sell, rent, or sub-license material from our website.',
            'Do not show material from our website in public.',
            'Do not exploit website material for any commercial purpose.',
            'Do not redistribute website material except where expressly permitted.',
        ],
    },
    {
        id: 'unacceptable-use',
        title: 'Unacceptable Use',
        icon: ShieldAlert,
        intro: 'To protect users and platform integrity, the following actions are prohibited.',
        restrictions: [
            'Do not use the website in any way that causes or may cause damage, performance issues, or reduced accessibility.',
            'Do not use the website for unlawful, illegal, fraudulent, or harmful activity.',
            'Do not copy, host, store, transmit, send, publish, or distribute malware-linked material, including spyware and viruses.',
            'Do not perform systematic or automated data collection activities (including data mining, harvesting, and extraction) without our prior written consent.',
        ],
        note: 'Report Abuse: If you learn about any unlawful material or activity, or any breach of these terms, please inform us.',
    },
    {
        id: 'enforcement',
        title: 'Enforcement of Propriety Rights',
        icon: Scale,
        intro: 'We take protection of our copyright and trademarks seriously.',
        restrictions: [
            'You cannot use the Ganitwala trademark in the education domain under any circumstances for any organization, website, social media handle, or service.',
            'If protected material, likeness, or logos are used in contravention of these terms, we may initiate civil and/or criminal legal proceedings.',
            'All related legal costs and expenses arising from such contravention shall be borne by the violator.',
        ],
    },
    {
        id: 'privacy-policy',
        title: 'Privacy Policy',
        icon: Lock,
        intro: 'Payments are processed through a gateway provider and are not stored or processed on our servers.',
        restrictions: [
            'When you visit the official institute website, your computer or network IP address may be collected and validated for access.',
            'When communicating electronically with us, your phone number, WhatsApp number, email address, and messages may be collected.',
            'By submitting a payment through the online payments site, you agree to these terms and conditions, including updates published on our website from time to time.',
        ],
    },
];

const TermsAndConditions = () => {
    const [openId, setOpenId] = useState(sections[0].id);

    return (
        <section className="bg-gradient-to-br from-slate-50 via-white to-[var(--brand-soft)] px-6 py-16 md:px-12">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 rounded-3xl border border-[var(--brand-soft-border)] bg-white p-8 shadow-md animate-[fadeIn_400ms_ease-out] md:p-10">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--brand-primary)]">Legal</p>
                    <h1 className="mb-3 text-3xl font-black text-slate-900 md:text-4xl">Terms and Conditions</h1>
                    <p className="text-slate-600">
                        Please read these terms carefully before using Ganitwala services. Continued use of this website implies acceptance of these conditions.
                    </p>
                </div>

                <div className="space-y-4">
                    {sections.map((section, index) => {
                        const Icon = section.icon;
                        const isOpen = openId === section.id;

                        return (
                            <div
                                key={section.id}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg animate-[fadeIn_450ms_ease-out]"
                                style={{ animationDelay: `${index * 80}ms` }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenId(isOpen ? '' : section.id)}
                                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors duration-200 hover:bg-slate-50"
                                    style={{
                                        backgroundColor: '#ffffff',
                                        color: '#0f172a',
                                        border: 'none',
                                    }}
                                >
                                    <span className="inline-flex items-center gap-3">
                                        <span className="rounded-lg bg-[var(--brand-soft)] p-2 text-[var(--brand-primary)] shadow-sm">
                                            <Icon size={18} />
                                        </span>
                                        <span className="text-base font-bold text-slate-900">{section.title}</span>
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                    />
                                </button>

                                <div
                                    className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                                >
                                    <div className="overflow-hidden border-t border-slate-100">
                                        <div className="space-y-4 px-5 py-5 text-sm leading-relaxed text-slate-700">
                                            <p>{section.intro}</p>

                                            {section.youMay && (
                                                <div>
                                                    <h3 className="mb-2 font-semibold text-slate-900">You May</h3>
                                                    <ul className="list-disc space-y-1 pl-5">
                                                        {section.youMay.map((item) => (
                                                            <li key={item}>{item}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            <div>
                                                <h3 className="mb-2 font-semibold text-slate-900">Restrictions</h3>
                                                <ul className="list-disc space-y-1 pl-5">
                                                    {section.restrictions.map((item) => (
                                                        <li key={item}>{item}</li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {section.note && (
                                                <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">
                                                    {section.note}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TermsAndConditions;
