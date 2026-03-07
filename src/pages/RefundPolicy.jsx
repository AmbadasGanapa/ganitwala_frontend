const policySections = [
    {
        title: '1. Eligibility for Refund',
        points: [
            'Refunds are applicable only within the first seven days from the date of purchase/enrollment.',
            'To be eligible for a refund, the user must not have accessed more than 15% of the course content.',
        ],
    },
    {
        title: '2. Non-Refundable Items',
        points: [
            'Certain services, such as downloadable content or live coaching sessions, may be non-refundable once accessed.',
        ],
    },
    {
        title: '3. How to Request a Refund',
        points: [
            'Refund requests must be submitted in writing to ganitwala.help@gmail.com within the eligible refund period.',
            'Include your name, username, the course/product name, and the reason for your refund request.',
        ],
    },
    {
        title: '4. Refund Processing',
        points: [
            'Refunds will be processed within five business days of receiving a valid refund request.',
            'The refund will be credited to the original payment method used during the purchase.',
        ],
    },
    {
        title: '5. Course Cancellations',
        points: [
            'Ganitwala EdTech reserves the right to cancel a course or program. In such cases, users will be eligible for a full refund.',
        ],
    },
    {
        title: '6. Changes to the Refund Policy',
        points: [
            'Ganitwala EdTech may update this refund policy periodically. Users will be notified of any changes.',
        ],
    },
    {
        title: '7. Contact Information',
        points: [
            'If you have any questions about our refund policy, please contact our customer support at ganitwala.help@gmail.com.',
        ],
    },
];

const RefundPolicy = () => {
    return (
        <section className="bg-gradient-to-br from-slate-50 via-white to-[var(--brand-soft)] px-6 py-16 md:px-12">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 rounded-3xl border border-[var(--brand-soft-border)] bg-white p-8 shadow-md animate-[fadeIn_400ms_ease-out] md:p-10">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--brand-primary)]">Policy</p>
                    <h1 className="mb-3 text-3xl font-black text-slate-900 md:text-4xl">Refund Policy</h1>
                    <p className="text-sm font-medium text-slate-500">Refund Policy for Ganitwala EdTech</p>
                    <p className="mt-1 text-sm text-slate-500">Last Updated: 31/07/2024</p>
                    <p className="mt-4 text-slate-600">
                        At Ganitwala EdTech, we strive to provide high-quality educational services and content. Please review your refund rights and responsibilities below.
                    </p>
                </div>

                <div className="space-y-4">
                    {policySections.map((section, index) => (
                        <article
                            key={section.title}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg animate-[fadeIn_450ms_ease-out]"
                            style={{ animationDelay: `${index * 70}ms` }}
                        >
                            <h2 className="mb-3 text-lg font-bold text-slate-900">{section.title}</h2>
                            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                                {section.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                <div className="mt-8 rounded-2xl border border-[var(--brand-soft-border)] bg-white p-6 shadow-sm animate-[fadeIn_450ms_ease-out]">
                    <p className="text-sm leading-relaxed text-slate-700">
                        By enrolling in our courses or using our services, you agree to abide by the terms outlined in this Refund Policy.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default RefundPolicy;
