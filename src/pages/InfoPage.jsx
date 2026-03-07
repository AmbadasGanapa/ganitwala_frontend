import { useNavigate } from 'react-router-dom';

const InfoPage = ({ title, description }) => {
    const navigate = useNavigate();

    return (
        <section className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 px-6 py-20 md:px-12">
            <div className="mx-auto max-w-4xl rounded-3xl border border-indigo-100 bg-white p-10 shadow-sm md:p-14">
                <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-700">Ganitwala Academy</p>
                <h1 className="mb-5 text-4xl font-black tracking-tight text-gray-900">{title}</h1>
                <p className="mb-8 max-w-2xl text-lg leading-relaxed text-gray-600">{description}</p>
                <button
                    onClick={() => navigate('/register')}
                    className="rounded-full bg-indigo-700 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-800"
                >
                    Enroll Now
                </button>
            </div>
        </section>
    );
};

export default InfoPage;
