import { useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    BookOpen,
    BusFront,
    CalendarDays,
    Camera,
    CheckCircle2,
    Droplets,
    GraduationCap,
    Mail,
    MapPin,
    MessageCircle,
    MonitorSmartphone,
    Phone,
    ShieldCheck,
    Users,
} from 'lucide-react';
import kidsPhoto1 from '../assets/kids1.jpg';
import kidsPhoto2 from '../assets/kids3.jpg';
import kidsPhoto3 from '../assets/kids5.jpg';
import kidsPhoto4 from '../assets/kids6.jpg';
import kidsPhoto5 from '../assets/kids4.jpg';
import kidsPhoto6 from '../assets/kids12.jpg';
import kidsPhoto7 from '../assets/kids7.jpg';
import kidsPhoto8 from '../assets/kids11.jpg';
import kidsPhoto9 from '../assets/kids9.jpg';
import kidsPhoto10 from '../assets/kids10.jpg';
import babyGirl from '../assets/babygirl.png';
import allthebest from '../assets/kids11.jpg';
import kidsPhoto14 from '../assets/kids14.jpg';
import kidsPhoto13 from '../assets/kids13.jpg';
import kidsPhoto15 from '../assets/kids15.jpg';
import playgroup from '../assets/playgroup.jpg'
import nursery from '../assets/nursery.jpg'
import lkg from '../assets/lkg.jpg'
import ukg from '../assets/ukg.jpg'

const content = {
    mr: {
        switchLabel: 'English',
        schoolName1: 'गणितवाला',
        schoolName2: 'किड्स स्कूल',
        tagline: 'उज्ज्वल भविष्यासाठी मजबूत सुरुवात...',
        admission: 'प्रवेश सुरू',
        book: 'Book Admission',
        terms: 'Terms and Policies',
        offer: 'मर्यादित कालावधीसाठी पहिल्या 30 विद्यार्थ्यांसाठी फीमध्ये 40% सवलत.',
        classes: ['प्ले ग्रुप', 'नर्सरी', 'ज्युनियर केजी', 'सिनियर केजी'],
        galleryTitle: 'Kids and Our Learning Approach',
        specialTitle: 'विशेष वैशिष्ट्ये',
        specialFeatures: [
            'प्रशिक्षित व विषयतज्ज्ञ शिक्षकवर्ग',
            'प्रत्येक विद्यार्थ्याला वैयक्तिक लक्ष',
            'स्मार्ट बोर्डद्वारे आधुनिक शिक्षण',
            'दर महिन्याला शिक्षक-पालक सभा',
            'नियमित मूल्यमापन व मार्गदर्शन',
            'सांस्कृतिक, कला, क्रीडा स्पर्धांचे आयोजन',
            'सीसीटीव्ही निगराणी व्यवस्था',
            'संपूर्ण परिसरात सतत सीसीटीव्ही निगराणी',
            'डिजिटल हजेरी व संदेश प्रणाली',
            'नियमित आरोग्य तपासणी',
            'विद्यार्थ्यांच्या उपस्थितीबाबत पालकांना संदेशाद्वारे माहिती',
            'शुद्ध पिण्याच्या पाण्याची सुविधा',
            'मर्यादित विद्यार्थ्यांची संख्या',
            'वाहतूक: निवडक जवळच्या भागांसाठी सुरक्षित वाहतूक सेवा उपलब्ध.'
        ],
        servicesTitle: 'इतर सेवा',
        services: [
            'कोचिंग क्लासेस - 5 वी ते 12 वी (SSC व CBSE), SCI. (PCM, PCB, PCMB) सर्व विषय',
            'करिअर मार्गदर्शन - इयत्ता 5 वी ते 12 वी (SSC, CBSE, ICSE), Graduation व Post Graduation',
            'विविध कोर्सेस - फाउंडेशन गणित, स्पोकन इंग्लिश, कॉम्प्युटर सायन्स, स्पर्धा परीक्षा आणि इ.',
        ],
        communicationTitle: 'पालक संवाद',
        communicationItems: [
            'डिजिटल हजेरी आणि तत्काळ अपडेट्स',
            'दर महिन्याला शिक्षक-पालक सभा',
            'WhatsApp आणि SMS नोटीस प्रणाली',
        ],
        safetyTitle: 'कॅम्पस सुरक्षा',
        safetyItems: [
            'सतत CCTV निगराणी',
            'सुरक्षित आणि मुलांसाठी अनुकूल वातावरण',
            'शुद्ध पिण्याच्या पाण्याची सुविधा',
            'प्रत्येक वर्गात मर्यादित विद्यार्थी संख्या',
        ],
        contactTitle: 'संपर्क आणि पत्ता',
        officeAddress: 'मुख्य कार्यालय: 18.9742662, 76.3737278 (सिरसाळा, महाराष्ट्र)',
        schoolAddress: 'गणितवाला किड्स स्कूल: X9HF+3HH, Parli Vaijanath-Beed Hwy, Sirsala, Maharashtra 431128',
        regionalOfficeAddress: 'पुणे प्रादेशिक कार्यालय: FR5R+78H Parvati Complex, Shilptara Housing Society, Janaki Nagar, Raghav Nagar, Ambegaon Budruk, Pune, Maharashtra 411046',
        quickFlowTitle: 'Admission प्रक्रिया',
        quickFlow: [
            'कॅम्पस भेट द्या आणि वर्गरचना पाहा',
            'काउन्सेलरशी चर्चा करून मुलाच्या तयारीचे मार्गदर्शन घ्या',
            'अ‍ॅडमिशन फॉर्म आणि ओरिएंटेशन पूर्ण करा',
        ],
        seatBtn: 'Reserve a Seat Now',
        aboutKidsLabel: '\u0906\u092e\u091a\u094d\u092f\u093e \u0936\u093e\u0933\u0947\u092c\u0926\u094d\u0926\u0932',
        aboutKidsTitle: '\u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924, \u0906\u0928\u0902\u0926\u0940 \u0906\u0923\u093f \u0938\u0930\u094d\u091c\u0928\u0936\u0940\u0932 \u0936\u093f\u0915\u0935\u0923\u0940\u091a\u0947 \u0915\u0947\u0902\u0926\u094d\u0930',
        aboutKidsDesc: '\u0917\u0923\u093f\u0924\u0935\u093e\u0932\u093e \u0915\u093f\u0921\u094d\u0938 \u0938\u094d\u0915\u0942\u0932 \u092e\u0927\u094d\u092f\u0947 \u092e\u0941\u0932\u093e\u0902\u091a\u093e \u092d\u093e\u0935\u0928\u093e\u0924\u094d\u092e\u0915, \u092c\u094c\u0926\u094d\u0927\u093f\u0915 \u0906\u0923\u093f \u0938\u093e\u092e\u093e\u091c\u093f\u0915 \u0935\u093f\u0915\u093e\u0938 \u0916\u0947\u0933\u0924\u0942\u0928 \u0936\u093f\u0915\u0923\u094d\u092f\u093e\u091a\u094d\u092f\u093e \u092a\u0926\u094d\u0927\u0924\u0940\u0928\u0947 \u0918\u0921\u0935\u0932\u093e \u091c\u093e\u0924\u094b.',
        aboutKidsPoints: ['\u0935\u0948\u092f\u0915\u094d\u0924\u093f\u0915 \u0932\u0915\u094d\u0937 \u0906\u0923\u093f \u092a\u094d\u0930\u0947\u092e\u0933 \u0938\u0902\u0935\u093e\u0926', '\u0916\u0947\u0933, \u0915\u0932\u093e \u0935 \u0915\u0925\u093e \u092f\u093e\u0926\u094d\u0935\u093e\u0930\u0947 \u0936\u093f\u0915\u0935\u0923\u0940', '\u092a\u093e\u0932\u0915\u093e\u0902\u0938\u0939 \u0928\u093f\u092f\u092e\u093f\u0924 \u092a\u094d\u0930\u0917\u0924\u0940 \u0905\u0926\u094d\u092f\u0924\u0928'],
        admissionProgramsTitle: '\u092a\u094d\u0930\u0935\u0947\u0936\u093e\u0938\u093e\u0920\u0940 \u0909\u092a\u0932\u092c\u094d\u0927 \u0935\u0930\u094d\u0917',
        ageLabel: '\u0935\u092f \u0917\u091f',
        hoursLabel: '\u0926\u0948\u0928\u093f\u0915 \u0935\u0947\u0933',
        capacityLabel: '\u0935\u0930\u094d\u0917 \u0915\u094d\u0937\u092e\u0924\u093e',
        admissionPrograms: [
            { name: '\u092a\u094d\u0932\u0947 \u0917\u094d\u0930\u0941\u092a', age: '2 - 3 \u0935\u0930\u094d\u0937', hours: '2.5 \u0924\u093e\u0938', capacity: '30 \u0935\u093f\u0926\u094d\u092f\u093e\u0930\u094d\u0925\u0940' },
            { name: '\u0928\u0930\u094d\u0938\u0930\u0940', age: '3 - 4 \u0935\u0930\u094d\u0937', hours: '3 \u0924\u093e\u0938', capacity: '30 \u0935\u093f\u0926\u094d\u092f\u093e\u0930\u094d\u0925\u0940' },
            { name: '\u091c\u094d\u092f\u0941\u0928\u093f\u092f\u0930 \u0915\u0947\u091c\u0940 (LKG)', age: '4 - 5 \u0935\u0930\u094d\u0937', hours: '3.5 \u0924\u093e\u0938', capacity: '30 \u0935\u093f\u0926\u094d\u092f\u093e\u0930\u094d\u0925\u0940' },
            { name: '\u0938\u093f\u0928\u093f\u092f\u0930 \u0915\u0947\u091c\u0940 (UKG)', age: '5 - 6 \u0935\u0930\u094d\u0937', hours: '4 \u0924\u093e\u0938', capacity: '30 \u0935\u093f\u0926\u094d\u092f\u093e\u0930\u094d\u0925\u0940' },
        ],
        whyChooseLabel: '\u0906\u092e\u094d\u0939\u093e\u0932\u093e\u091a \u0915\u093e \u0928\u093f\u0935\u0921\u093e\u0932?',
        whyChooseTitle: '\u092e\u0941\u0932\u093e\u0902\u0928\u093e \u092e\u091c\u0947\u0926\u093e\u0930 \u092a\u0926\u094d\u0927\u0924\u0940\u0928\u0947 \u0936\u093f\u0915\u0935\u0923\u094d\u092f\u093e\u0938\u093e\u0920\u0940 \u0909\u0924\u094d\u0924\u092e \u091c\u093e\u0917\u093e!',
        whyChooseDesc: '\u0906\u092e\u094d\u0939\u0940 \u092e\u093e\u0928\u0924\u094b \u0915\u0940 \u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u092e\u0942\u0932 \u0935\u0947\u0917\u0933\u094d\u092f\u093e \u092a\u0926\u094d\u0927\u0924\u0940\u0928\u0947 \u0936\u093f\u0915\u0924\u0947. \u092e\u094d\u0939\u0923\u0942\u0928 \u0906\u092e\u094d\u0939\u0940 \u0930\u0902\u0917\u0924\u0926\u093e\u0930, \u0938\u0902\u0935\u093e\u0926\u093e\u0924\u094d\u092e\u0915 \u0906\u0923\u093f \u092e\u091c\u0947\u0926\u093e\u0930 \u0936\u093f\u0915\u0935\u0923 \u0926\u0947\u0924\u094b \u091c\u094d\u092f\u093e\u092e\u0941\u0933\u0947 \u0906\u0924\u094d\u092e\u0935\u093f\u0936\u094d\u0935\u093e\u0938, \u0938\u0930\u094d\u091c\u0928\u0936\u0940\u0932\u0924\u093e \u0906\u0923\u093f \u091c\u093f\u091c\u094d\u091e\u093e\u0938\u093e \u0935\u093e\u0922\u0924\u0947.',
        whyChooseTags: ['\u0916\u0947\u0933\u093e\u0924\u0942\u0928 \u0936\u093f\u0915\u0923\u0947', '\u0915\u093e\u0933\u091c\u0940 \u0918\u0947\u0923\u093e\u0930\u0947 \u0936\u093f\u0915\u094d\u0937\u0915', '\u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0915\u0945\u092e\u094d\u092a\u0938', '\u0909\u092a\u0915\u094d\u0930\u092e\u092f\u0941\u0915\u094d\u0924 \u0936\u093f\u0915\u094d\u0937\u0923'],
        whyChooseCta: '\u0905\u0927\u093f\u0915 \u092e\u093e\u0939\u093f\u0924\u0940',
    },
    en: {
        switchLabel: 'मराठी',
        schoolName1: 'Ganitwala',
        schoolName2: 'Kids School',
        tagline: 'A strong beginning for a bright future...',
        admission: 'Admission Open',
        book: 'Book Admission',
        terms: 'Terms and Policies',
        offer: 'Limited period offer: 40% fee discount for the first 30 students.',
        classes: ['Play Group', 'Nursery', 'Junior KG', 'Senior KG'],
        galleryTitle: 'Kids and Our Learning Approach',
        specialTitle: 'Special Features',
        specialFeatures: [
            'Trained and subject-expert teachers',
            'Personal attention for every student',
            'Smart board enabled modern learning',
            'Monthly teacher-parent meetings',
            'Regular assessments and guidance',
            'Festival, Cultural, arts, and sports activities',
            'CCTV surveillance system',
            'Continuous CCTV monitoring in the full campus',
            'Digital attendance and messaging system',
            'Attendance updates shared with parents',
            'Regular Health Checkup',
            'Pure drinking water facility',
            'Limited number of students per class',
            'Transportation : safe transportation service available for selected nearby areas.'
        ],
        servicesTitle: 'Other Services',
        services: [
            'Coaching classes from 5th to 12th (SSC and CBSE), Science (PCM, PCB, PCMB) all subjects',
            'Career guidance from 5th to 12th (SSC, CBSE, ICSE), Graduation and Post Graduation',
            'Foundation Maths, Spoken English, Computer Science, Competitive exam support and more',
        ],
        communicationTitle: 'Parent Communication',
        communicationItems: [
            'Digital attendance with instant updates',
            'Monthly teacher-parent meeting',
            'WhatsApp and SMS notice system',
        ],
        safetyTitle: 'Campus Safety',
        safetyItems: [
            'Continuous CCTV monitoring',
            'Secure child-safe environment',
            'Pure drinking water facility',
            'Limited students per class',
        ],
        contactTitle: 'Contact and Address',
        officeAddress: 'Main Office: 18.9742662, 76.3737278 (Sirsala, Maharashtra)',
        schoolAddress: 'Ganitwala Kids School: X9HF+3HH, Parli Vaijanath-Beed Hwy, Sirsala, Maharashtra 431128',
        regionalOfficeAddress: 'Pune Regional Office: FR5R+78H Parvati Complex, Shilptara Housing Society, Janaki Nagar, Raghav Nagar, Ambegaon Budruk, Pune, Maharashtra 411046',
        quickFlowTitle: 'Admission Flow',
        quickFlow: [
            'Visit campus and see the classroom environment',
            'Meet counsellor and discuss child readiness',
            'Complete admission form and orientation',
        ],
        seatBtn: 'Reserve a Seat Now',
        aboutKidsLabel: 'About Our School',
        aboutKidsTitle: 'A safe, joyful, and creative space for early learners',
        aboutKidsDesc: 'At Ganitwala Kids School, we nurture emotional, social, and academic growth through playful learning, caring mentorship, and structured routines.',
        aboutKidsPoints: ['Personal attention and warm guidance', 'Learning through play, art, and stories', 'Regular progress updates for parents'],
        admissionProgramsTitle: 'Admissions Offered',
        ageLabel: 'Age Limit',
        hoursLabel: 'Daily Hours',
        capacityLabel: 'Class Capacity',
        admissionPrograms: [
            { name: 'Play Group', age: '2 - 3 Years', hours: '2.5 Hours', capacity: '20 Students' },
            { name: 'Nursery', age: '3 - 4 Years', hours: '3 Hours', capacity: '25 Students' },
            { name: 'LKG (Junior KG)', age: '4 - 5 Years', hours: '3.5 Hours', capacity: '30 Students' },
            { name: 'UKG (Senior KG)', age: '5 - 6 Years', hours: '4 Hours', capacity: '30 Students' },
        ],
        whyChooseLabel: 'Why Choose Us?',
        whyChooseTitle: 'Helping Kids Learn in the Most Fun Way Possible!',
        whyChooseDesc: 'We believe every child learns differently. That is why we deliver engaging, interactive, and colorful learning experiences that build confidence, creativity, and curiosity.',
        whyChooseTags: ['Play Based Learning', 'Caring Teachers', 'Safe Campus', 'Activity Rich'],
        whyChooseCta: 'Read More',
    },
};

const KidsSchool = () => {
    const navigate = useNavigate();
    const [language, setLanguage] = useState('mr');
    const [showAdmissionForm, setShowAdmissionForm] = useState(false);
    const [showThankYouPopup, setShowThankYouPopup] = useState(false);
    const [submittingForm, setSubmittingForm] = useState(false);
    const [formError, setFormError] = useState('');
    const [thankYouMessage, setThankYouMessage] = useState('');
    const [admissionForm, setAdmissionForm] = useState({
        parent_name: '',
        child_name: '',
        email: '',
        phone_number: '',
        child_age: '',
        class_preference: '',
        message: '',
    });
    const t = content[language];

    const social = useMemo(
        () => [
            { label: 'WhatsApp', href: 'https://wa.me/919172717667' },
            { label: 'Instagram', href: 'https://www.instagram.com/ganitwala/' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ganitwala/' },
            { label: 'Facebook', href: 'https://www.facebook.com/ganitwalaacademy/' },
            { label: 'YouTube', href: 'https://www.youtube.com/channel/UCyC5kvXdS9a-CE9ZBLZBfhg' },
        ],
        []
    );

    const mediaCards = useMemo(
        () => [
            { title: 'Joyful Learning', image: kidsPhoto1, type: 'Kids' },
            { title: 'Hands-on Play', image: kidsPhoto2, type: 'Kids' },
            { title: 'Creative Activity', image: kidsPhoto3, type: 'Kids' },
            { title: 'Play Lab', image: kidsPhoto4, type: 'Kids' },
        ],
        []
    );

    const galleryShowcase = useMemo(
        () => [
            { title: 'Activity Lab', image: kidsPhoto7 },
            { title: 'Classroom Joy', image: kidsPhoto13 },
            { title: 'Creative Corner', image: allthebest },
            { title: 'Playtime Learning', image: kidsPhoto14 },
            { title: 'Celebration Moments', image: kidsPhoto15 },
        ],
        []
    );

    const handleAdmissionFormChange = (event) => {
        const { name, value } = event.target;
        setAdmissionForm((prev) => ({ ...prev, [name]: value }));
    };

    const openAdmissionForm = () => {
        setFormError('');
        setShowAdmissionForm(true);
    };

    const closeAdmissionForm = () => {
        if (submittingForm) return;
        setShowAdmissionForm(false);
    };

    const handleAdmissionSubmit = async (event) => {
        event.preventDefault();
        setSubmittingForm(true);
        setFormError('');
        try {
            const payload = {
                ...admissionForm,
                child_age: Number(admissionForm.child_age),
            };
            const response = await axios.post('http://127.0.0.1:8000/api/kids-admission-requests/', payload);
            setThankYouMessage(
                `Thank you for your admission enquiry. ${response.data?.message || 'Our team is reviewing your admission request and will connect with you shortly.'}`
            );
            setShowAdmissionForm(false);
            setShowThankYouPopup(true);
            setAdmissionForm({
                parent_name: '',
                child_name: '',
                email: '',
                phone_number: '',
                child_age: '',
                class_preference: '',
                message: '',
            });
        } catch (error) {
            const data = error.response?.data;
            if (typeof data?.detail === 'string') {
                setFormError(data.detail);
            } else if (typeof data === 'object' && data) {
                const firstFieldError = Object.values(data).flat()[0];
                setFormError(firstFieldError || 'Failed to submit admission request. Please try again.');
            } else {
                setFormError('Failed to submit admission request. Please try again.');
            }
        } finally {
            setSubmittingForm(false);
        }
    };

    return (
        <div className="relative overflow-hidden bg-[#e9f7ff] text-slate-900">
            <style>{`
                @keyframes floatUpDown {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-14px); }
                }
                @keyframes driftSide {
                    0%, 100% { transform: translateX(0px); }
                    50% { transform: translateX(12px); }
                }
                @keyframes twinkle {
                    0%, 100% { opacity: 0.35; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.25); }
                }
                @keyframes softSpin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes chipFloat {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-8px); }
                }
                @keyframes chipSlide {
                    0%, 100% { transform: translateX(0px); }
                    50% { transform: translateX(8px); }
                }
                @keyframes fadeRiseIn {
                    from { opacity: 0; transform: translateY(24px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes gentlePulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.03); }
                }
            `}</style>
            <section className="relative overflow-hidden bg-gradient-to-r from-[#03256c] via-[#083a9b] to-[#0a46ba] px-6 pb-14 pt-8 text-white md:px-12 md:pb-16 md:pt-9">
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div
                        className="absolute left-[10%] top-14 text-xl md:text-2xl"
                        style={{ animation: 'twinkle 2.4s ease-in-out infinite' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute right-[12%] top-16 text-xl md:text-2xl"
                        style={{ animation: 'twinkle 2s ease-in-out infinite 0.4s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute left-[22%] top-9 text-base md:text-xl"
                        style={{ animation: 'twinkle 2.1s ease-in-out infinite 0.2s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute right-[28%] top-10 text-base md:text-xl"
                        style={{ animation: 'twinkle 2.3s ease-in-out infinite 0.6s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute left-[35%] top-20 text-sm md:text-lg"
                        style={{ animation: 'twinkle 2.6s ease-in-out infinite 0.9s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute right-[6%] top-24 text-base md:text-xl"
                        style={{ animation: 'twinkle 2.4s ease-in-out infinite 0.3s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute left-[5%] top-28 text-sm md:text-lg"
                        style={{ animation: 'twinkle 2.8s ease-in-out infinite 0.5s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute left-[48%] top-[45%] text-base md:text-xl"
                        style={{ animation: 'twinkle 2.2s ease-in-out infinite 0.7s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute right-[42%] top-[55%] text-sm md:text-lg"
                        style={{ animation: 'twinkle 2.5s ease-in-out infinite 0.9s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute left-[18%] bottom-8 text-base md:text-xl"
                        style={{ animation: 'twinkle 2.4s ease-in-out infinite 0.4s' }}
                    >
                        *
                    </div>
                    <div
                        className="absolute right-[20%] bottom-10 text-sm md:text-lg"
                        style={{ animation: 'twinkle 2.7s ease-in-out infinite 0.6s' }}
                    >
                        *
                    </div>
                </div>
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 left-0 z-20 h-16 w-full md:h-20">
                    <path
                        d="M0,70 C70,30 140,100 210,70 C280,40 350,100 420,70 C490,40 560,100 630,70 C700,40 770,100 840,70 C910,40 980,100 1050,70 C1120,40 1160,80 1200,70 L1200,120 L0,120 Z"
                        fill="#e9f7ff"
                    />
                </svg>
                <div className="mx-auto max-w-7xl">
                    <div className="mb-3 flex justify-end">
                        <button
                            type="button"
                            onClick={() => setLanguage((prev) => (prev === 'mr' ? 'en' : 'mr'))}
                            className="rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs font-bold transition hover:bg-white/20 md:text-sm"
                        >
                            {t.switchLabel}
                        </button>
                    </div>

                    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                        <div>
                            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold md:text-sm">
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                                    <Phone size={14} /> 9172717667 / 9373960670
                                </span>
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                                    <Mail size={14} /> info@ganitwala.com
                                </span>
                            </div>
                            <h1 className="mt-5 text-4xl font-black leading-tight text-white md:text-6xl">
                                {t.schoolName1}
                                <span className="block text-[#ffec57]">{t.schoolName2}</span>
                            </h1>
                            <p className="mt-3 text-lg font-semibold text-[#d8e9ff]">{t.tagline}</p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {t.classes.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-full border border-[#ffec57]/60 bg-[#ffec57]/15 px-4 py-2 text-xs font-semibold text-[#fff8bf] md:text-sm"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <button
                                    onClick={openAdmissionForm}
                                    className="rounded-full bg-[#ffde2f] px-6 py-3 text-sm font-extrabold text-[#0a2f85] transition hover:bg-[#ffe861]"
                                >
                                    {t.admission} - {t.book}
                                </button>
                                <button
                                    onClick={() => navigate('/terms-and-conditions')}
                                    className="rounded-full border border-white/50 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                                >
                                    {t.terms}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="group relative overflow-hidden rounded-2xl border border-white/30">
                                    <img
                                        src={kidsPhoto5}
                                        alt="Kids classroom"
                                        className="h-32 w-full object-cover transition duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <div className="group relative overflow-hidden rounded-2xl border border-white/30">
                                    <img
                                        src={kidsPhoto6}
                                        alt="Toy activities"
                                        className="h-32 w-full object-cover transition duration-300 group-hover:scale-105"
                                    />
                                </div>
                            </div>

                            <div className="rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-sm">
                                <h2 className="text-2xl font-black text-[#ffef72]">{t.admission}</h2>
                                <p className="mt-3 text-sm text-[#dfeaff]">{t.offer}</p>
                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl bg-white/10 p-4">
                                        <p className="text-2xl font-black text-[#ffef72]">30</p>
                                        <p className="text-xs text-[#dfeaff]">First Students</p>
                                    </div>
                                    <div className="rounded-2xl bg-white/10 p-4">
                                        <p className="text-2xl font-black text-[#ffef72]">40%</p>
                                        <p className="text-xs text-[#dfeaff]"><b><u>Fee Discount</u></b></p>
                                    </div>
                                    <div className="rounded-2xl bg-white/10 p-4">
                                        <p className="text-2xl font-black text-[#ffef72]">100%</p>
                                        <p className="text-xs text-[#dfeaff]">Parent Updates</p>
                                    </div>
                                    <div className="rounded-2xl bg-white/10 p-4">
                                        <p className="text-2xl font-black text-[#ffef72]">Safe</p>
                                        <p className="text-xs text-[#dfeaff]">CCTV Campus</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative -mt-1 bg-[#e9f7ff] px-6 pb-10 pt-10 md:px-12 md:pb-12 md:pt-12">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center">
                        <h2 className="text-3xl font-black tracking-wide text-[#1363ad] md:text-4xl">{t.galleryTitle}</h2>
                        <div className="mx-auto mt-2 h-1 w-32 rounded-full bg-gradient-to-r from-[#6ab7ff] via-[#8ce08c] to-[#ffd45f]" />
                    </div>
                    {/* <div className="mt-8 grid gap-5 md:grid-cols-4">
                        {[
                            { title: 'Tutoring', image: kidsPhoto1, desc: language === 'mr' ? 'मुलांसाठी प्रेमळ आणि समजून घेणारी शिकवणी.' : 'One-on-one nurturing with caring teachers.' },
                            { title: 'Coaching', image: kidsPhoto2, desc: language === 'mr' ? 'वैयक्तिक वाढ आणि आत्मविश्वासासाठी नियोजित वर्ग.' : 'Personal growth and confidence-focused classes.' },
                            { title: 'Educational Advocacy', image: kidsPhoto3, desc: language === 'mr' ? 'पालकांसह सहकार्य करून मुलांचे उज्ज्वल भविष्य.' : 'Guidance and support for every child with parents.' },
                            { title: 'Educational Advocacy', image: kidsPhoto3, desc: language === 'mr' ? 'पालकांसह सहकार्य करून मुलांचे उज्ज्वल भविष्य.' : 'Guidance and support for every child with parents.' },
                        ].map((card, idx) => (
                            <article
                                key={`${card.title}-${idx}`}
                                className={`overflow-hidden rounded-[1.6rem] border p-3 shadow-[0_16px_40px_-30px_rgba(8,58,155,0.55)] ${
                                    idx === 1 ? 'border-[#6ecf6e] bg-gradient-to-b from-[#65be50] to-[#53a93f] text-white' : 'border-[#d3e6ff] bg-white'
                                }`}
                            >
                                <div className="overflow-hidden rounded-2xl">
                                    <img src={card.image} alt={card.title} className="h-44 w-full object-cover" />
                                </div>
                                <div className="p-3 text-center">
                                    <h3 className={`text-xl font-black ${idx === 1 ? 'text-white' : 'text-[#1363ad]'}`}>{card.title}</h3>
                                    <p className={`mt-2 text-xs font-semibold ${idx === 1 ? 'text-[#ebffe6]' : 'text-slate-600'}`}>{card.desc}</p>
                                </div>
                            </article>
                        ))}
                    </div> */}
                        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {mediaCards.map((card, idx) => (
                            <article
                                key={`${card.title}-${idx}`}
                                className="group overflow-hidden rounded-2xl border border-[#cbe3ff] bg-white shadow-[0_16px_40px_-30px_rgba(8,58,155,0.7)]"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                                    />
                                    <span className="absolute left-3 top-3 rounded-full bg-[#ffde2f] px-2.5 py-1 text-[11px] font-bold text-[#0a2f85]">
                                        {card.type}
                                    </span>
                                </div>
                                <div className="p-3">
                                    <h3 className="text-sm font-bold text-[#083a9b]">{card.title}</h3>
                                    <p className="mt-1 text-xs text-slate-600">Playful, safe, and curiosity-driven classroom moments.</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-14">
                <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                    <div className="relative">
                        <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-[#ffde2f]/70 blur-xl" />
                        <div className="absolute -bottom-5 left-6 h-14 w-14 rounded-full bg-[#7ce0ff]/60 blur-lg" />
                        <div className="overflow-hidden rounded-3xl border border-[#d7e7ff] bg-white shadow-[0_18px_50px_-35px_rgba(8,58,155,0.65)]">
                            <img
                                src={kidsPhoto6}
                                alt="Happy kids learning"
                                className="h-72 w-full object-cover md:h-80"
                            />
                        </div>
                        <div className="pointer-events-none absolute -right-6 top-10 h-16 w-16 rounded-2xl border-2 border-dashed border-[#ffb347]/70 bg-white/80" />
                    </div>
                    <div className="rounded-3xl border border-[#cfe2ff] bg-white p-6 shadow-[0_18px_50px_-40px_rgba(8,58,155,0.6)] md:p-8">
                       <h1 className="font-bold uppercase tracking-[0.25em] text-[#6b79b5]">{t.whyChooseLabel}</h1>
                        <h2 className="mt-3 text-3xl font-black text-[#0a2f85] md:text-4xl">
                            {t.whyChooseTitle}
                        </h2>
                        <p className="mt-4 text-sm font-medium text-slate-600 md:text-base">
                            {t.whyChooseDesc}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[#0a2f85]">
                            <span className="rounded-full bg-[#eaf2ff] px-4 py-2">{t.whyChooseTags[0]}</span>
                            <span className="rounded-full bg-[#fff3d6] px-4 py-2 text-[#8a5a00]">{t.whyChooseTags[1]}</span>
                            <span className="rounded-full bg-[#e9fff4] px-4 py-2 text-[#0f7a49]">{t.whyChooseTags[2]}</span>
                            <span className="rounded-full bg-[#f0e9ff] px-4 py-2 text-[#5530a8]">{t.whyChooseTags[3]}</span>
                        </div>
                        <button
                            type="button"
                            onClick={openAdmissionForm}
                            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0a2f85] px-6 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#0b3fa3]"
                        >
                            {t.whyChooseCta}
                        </button>
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-14">
                <div className="mx-auto max-w-7xl rounded-3xl border border-[#b7d8ff] bg-white p-6 shadow-[0_18px_50px_-40px_rgba(8,58,155,0.7)] md:p-8">
                    <h2 className="text-2xl font-black text-[#083a9b]">{t.specialTitle}</h2>
                    <div className="mt-6 grid gap-3 md:grid-cols-2">
                        {t.specialFeatures.map((item) => (
                            <div
                                key={item}
                                className="flex items-start gap-3 rounded-2xl border border-[#d9ebff] bg-[#f4faff] px-4 py-3"
                            >
                                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0a46ba] text-white">
                                    <CheckCircle2 size={13} />
                                </span>
                                <p className="text-sm font-medium text-slate-700">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-3 md:px-12 md:py-6">
                <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-3xl border border-[#AAAAAA] bg-gradient-to-br from-[#FFFFFF] to-[#FFFFFF] p-6 shadow-[0_18px_45px_-35px_rgba(0,0,0,1)] md:p-8">
                        <h2 className="text-2xl font-black text-[#995f00]">{t.servicesTitle}</h2>
                        <div className="mt-5 space-y-4">
                            {t.services.map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#995f00]">
                                        <BookOpen size={14} />
                                    </span>
                                    <p className="text-sm font-semibold text-[#5f4608]">{item}</p>
                                </div>
                            ))}
  
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-3xl border border-[#b8d8ff] bg-white p-6 shadow-[0_18px_45px_-35px_rgba(8,58,155,0.5)]">
                            <h3 className="text-lg font-black text-[#083a9b]">{t.communicationTitle}</h3>
                            <div className="mt-4 grid grid-cols-1 gap-3 text-sm">
                                <div className="flex items-center gap-2 rounded-xl bg-[#f3f9ff] p-3 font-medium text-slate-700">
                                    <MonitorSmartphone size={16} className="text-[#0a46ba]" />
                                    {t.communicationItems[0]}
                                </div>
                                <div className="flex items-center gap-2 rounded-xl bg-[#f3f9ff] p-3 font-medium text-slate-700">
                                    <CalendarDays size={16} className="text-[#0a46ba]" />
                                    {t.communicationItems[1]}
                                </div>
                                <div className="flex items-center gap-2 rounded-xl bg-[#f3f9ff] p-3 font-medium text-slate-700">
                                    <MessageCircle size={16} className="text-[#0a46ba]" />
                                    {t.communicationItems[2]}
                                </div>
                            </div>
                        </div>
                        <div className="rounded-3xl border border-[#b8d8ff] bg-white p-6 shadow-[0_18px_45px_-35px_rgba(8,58,155,0.5)]">
                            <h3 className="text-lg font-black text-[#083a9b]">{t.safetyTitle}</h3>
                            <div className="mt-4 space-y-3 text-sm">
                                <div className="flex items-center gap-2 font-medium text-slate-700">
                                    <Camera size={16} className="text-[#0a46ba]" /> {t.safetyItems[0]}
                                </div>
                                <div className="flex items-center gap-2 font-medium text-slate-700">
                                    <ShieldCheck size={16} className="text-[#0a46ba]" /> {t.safetyItems[1]}
                                </div>
                                <div className="flex items-center gap-2 font-medium text-slate-700">
                                    <Droplets size={16} className="text-[#0a46ba]" /> {t.safetyItems[2]}
                                </div>
                                <div className="flex items-center gap-2 font-medium text-slate-700">
                                    <Users size={16} className="text-[#0a46ba]" /> {t.safetyItems[3]}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-8 md:px-12 md:py-10">
                <div className="mx-auto max-w-7xl rounded-3xl border border-[#d3e7ff] bg-gradient-to-br from-[#ffffff] via-[#eef6ff] to-[#fff6e9] p-6 shadow-[0_18px_45px_-35px_rgba(8,58,155,0.55)] md:p-8">
                    <h2 className="text-2xl font-black text-[#995f00]">{t.admissionProgramsTitle}</h2>
                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        {[
                            { ...t.admissionPrograms[0], image: playgroup },
                            { ...t.admissionPrograms[1], image: nursery },
                            { ...t.admissionPrograms[2], image: lkg },
                            { ...t.admissionPrograms[3], image: ukg },
                        ].map((program) => (
                            <article key={program.name} className="overflow-hidden rounded-2xl border border-[#f1dcae] bg-[#fffaf0]">
                                <img src={program.image} alt={program.name} className="h-40 w-full object-cover" />
                                <div className="p-4">
                                    <b><h3 className="text-lg font-black text-[#7f4f00]">{program.name}</h3></b>
                                    <div className="mt-3 grid gap-2 text-xs font-semibold text-[#5f4608] sm:grid-cols-3">
                                        <p className="rounded-lg bg-white px-3 py-2 border border-[#AAAAAA]">{t.ageLabel}: {program.age}</p>
                                        <p className="rounded-lg bg-white px-3 py-2 border border-[#AAAAAA]">{t.hoursLabel}: {program.hours}</p>
                                        <p className="rounded-lg bg-white px-3 py-2 border border-[#AAAAAA]">{t.capacityLabel}: {program.capacity}</p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 py-10 md:px-12 md:py-14">
                <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-[#0b3eaa] via-[#0d4cc8] to-[#0d5fd8] p-6 text-white shadow-xl md:p-8">
                    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                        <div>
                            <h2 className="text-2xl font-black text-[#ffef72]">{t.contactTitle}</h2>
                            <div className="mt-5 space-y-3 text-sm">
                                <p className="flex items-start gap-2">
                                    <MapPin size={16} className="mt-0.5 text-[#ffef72]" />
                                    <span>{t.officeAddress}</span>
                                </p>
                                <p className="flex items-start gap-2">
                                    <GraduationCap size={16} className="mt-0.5 text-[#ffef72]" />
                                    <span>{t.schoolAddress}</span>
                                </p>
                                <p className="flex items-start gap-2">
                                    <MapPin size={16} className="mt-0.5 text-[#ffef72]" />
                                    <span>{t.regionalOfficeAddress}</span>
                                </p>
                                <p className="flex items-start gap-2">
                                    <Phone size={16} className="mt-0.5 text-[#ffef72]" />
                                    <span>9172717667 / 9373960670</span>
                                </p>
                                <p className="flex items-start gap-2">
                                    <Mail size={16} className="mt-0.5 text-[#ffef72]" />
                                    <span>www.ganitwala.com | info@ganitwala.com</span>
                                </p>
                            </div>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {social.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold transition hover:bg-white/20"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/30 bg-white/10 p-5">
                            <div className="grid items-end gap-4 md:grid-cols-[1fr_220px]">
                                <div>
                                    <h3 className="text-xl font-black text-[#ffef72]">{t.quickFlowTitle}</h3>
                                    <div className="mt-4 space-y-3 text-sm text-[#e6f0ff]">
                                        <p className="flex items-center gap-2">
                                            <BusFront size={16} className="text-[#ffef72]" />
                                            {t.quickFlow[0]}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Users size={16} className="text-[#ffef72]" />
                                            {t.quickFlow[1]}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <BookOpen size={16} className="text-[#ffef72]" />
                                            {t.quickFlow[2]}
                                        </p>
                                    </div>
                                    <button
                                        onClick={openAdmissionForm}
                                        className="mt-6 rounded-full bg-[#ffde2f] px-6 py-3 text-sm font-extrabold text-[#0a2f85] transition hover:bg-[#ffe861]"
                                    >
                                        {t.seatBtn}
                                    </button>
                                </div>
                                <div className="flex justify-center md:justify-end">
                                    <img
                                        src={babyGirl}
                                        alt="Happy student"
                                        className="h-56 w-auto object-contain drop-shadow-[0_16px_30px_rgba(0,0,0,0.35)]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative px-6 pb-14 pt-2 md:px-12 md:pb-16">
                <div className="mx-auto max-w-7xl rounded-3xl border border-[#c8ddff] bg-white p-6 shadow-[0_20px_45px_-35px_rgba(8,58,155,0.65)] md:p-8">
                    <h2 className="text-2xl font-black text-[#083a9b]">More Moments from Our Campus</h2>
                    <p className="mt-2 text-sm font-medium text-slate-600">
                        Glimpses of activities, celebrations, and classroom engagement before your child joins.
                    </p>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {galleryShowcase.map((item) => (
                            <article key={item.title} className="overflow-hidden rounded-2xl border border-[#d5e7ff] bg-[#f7fbff]">
                                <img src={item.image} alt={item.title} className="h-40 w-full object-cover" />
                                <div className="p-3">
                                    <p className="text-xs font-bold text-[#0a3f9d]">{item.title}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative px-6 pb-14 md:px-12 md:pb-16">
                <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#d8e5f5] bg-[#f4f7fb] p-6 shadow-[0_20px_45px_-35px_rgba(0,0,0,0.35)] md:p-8">
                    <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                        <div style={{ animation: 'fadeRiseIn 0.6s ease both' }}>
                            <h2 className="text-4xl font-black text-[#0f4f5c] md:text-5xl">About Us</h2>
                            <p className="mt-5 text-sm leading-relaxed text-slate-600 md:text-base">
                                At Ganitwala Kids School, we focus on discovering and nurturing every child&apos;s unique potential. We believe each child is
                                different, so our approach combines playful learning with structured development. Through music, art, craft, storytelling,
                                dance, projects, computer activities, field visits, and outdoor games, we build joyful confidence and lifelong curiosity.
                                Our mission is to lay a strong and inspiring foundation for your child&apos;s bright future.
                            </p>
                            <button
                                type="button"
                                onClick={() => window.location.href = '/About'}
                                className="mt-8 inline-flex items-center justify-center rounded-full bg-[#ff6337] px-8 py-3 text-sm font-extrabold text-white shadow-[0_12px_24px_-12px_rgba(255,99,55,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#ff5424]"
                            >
                                Read More
                            </button>
                        </div>

                        <div className="relative h-[520px] w-full" style={{ animation: 'fadeRiseIn 0.75s ease both' }}>
                            <div className="absolute right-4 top-0 h-64 w-64 overflow-hidden rounded-[2.6rem] border-8 border-[#f2eded] bg-white shadow-xl rotate-2" style={{ animation: 'floatUpDown 5.2s ease-in-out infinite' }}>
                                <img src={kidsPhoto10} alt="Kids school team" className="h-full w-full object-cover" />
                            </div>
                            <div className="absolute left-3 top-48 h-52 w-52 overflow-hidden rounded-[2rem] border-8 border-[#f2eded] bg-white shadow-xl -rotate-3" style={{ animation: 'chipSlide 4.8s ease-in-out infinite' }}>
                                <img src={kidsPhoto9} alt="Kids celebration" className="h-full w-full object-cover" />
                            </div>
                            <div className="absolute right-0 top-64 h-56 w-56 overflow-hidden rounded-[2.2rem] border-8 border-[#f2eded] bg-white shadow-xl rotate-3" style={{ animation: 'gentlePulse 4.2s ease-in-out infinite' }}>
                                <img src={kidsPhoto8} alt="Kids event" className="h-full w-full object-cover" />
                            </div>
                            <div className="absolute left-48 top-36 h-14 w-14 rounded-2xl bg-[#ffd66b]/70 shadow-md" style={{ animation: 'chipFloat 3.6s ease-in-out infinite' }} />
                            <div className="absolute left-56 top-24 h-10 w-10 rounded-full bg-[#88dcff]/70 shadow-md" style={{ animation: 'floatUpDown 4s ease-in-out infinite' }} />
                        </div>
                    </div>
                </div>
            </section>

            {showAdmissionForm && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 px-4 py-8 backdrop-blur-sm">
                    <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-white via-[#f4f7ff] to-[#e9f7ff] shadow-[0_30px_80px_-40px_rgba(8,58,155,0.85)]">
                        <div className="pointer-events-none absolute -top-20 -right-16 h-40 w-40 rounded-full bg-[#ffd86b]/50 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-[#8bd3ff]/40 blur-3xl" />
                        <div
                            className="pointer-events-none absolute left-8 top-10 h-14 w-14 rounded-2xl border-2 border-dashed border-[#7aa7ff]/60 bg-white/70"
                            style={{ animation: 'softSpin 16s linear infinite' }}
                        />
                        <div
                            className="pointer-events-none absolute right-12 top-24 h-6 w-6 rounded-full bg-[#ff8a8a]/70"
                            style={{ animation: 'floatUpDown 3.8s ease-in-out infinite' }}
                        />
                        <div className="pointer-events-none absolute left-6 top-28 text-lg" style={{ animation: 'twinkle 2.2s ease-in-out infinite' }}>
                            ✨
                        </div>
                        <div className="relative flex items-center justify-between border-b border-white/60 bg-white/70 px-6 py-4 backdrop-blur">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6c7ab6]">Admission Form</p>
                                <h3 className="text-xl font-black text-[#0a2f85]">Kids School Admission Enquiry</h3>
                            </div>
                            <button
                                type="button"
                                onClick={closeAdmissionForm}
                                className="rounded-full border border-[#d4def7] bg-white/80 px-4 py-1.5 text-xs font-bold text-[#0a2f85] transition hover:-translate-y-0.5 hover:bg-white"
                            >
                                Close
                            </button>
                        </div>
                        <form onSubmit={handleAdmissionSubmit} className="grid gap-4 px-6 py-6 md:grid-cols-2">
                 
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-[#5c6aa3]">Parent Name</label>
                                <input
                                    type="text"
                                    name="parent_name"
                                    value={admissionForm.parent_name}
                                    onChange={handleAdmissionFormChange}
                                    required
                                    placeholder="Enter parent name"
                                    className="w-full rounded-xl border border-[#d6e1ff] bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-[#7aa7ff] focus:ring-2 focus:ring-[#7aa7ff]/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-[#5c6aa3]">Child Name</label>
                                <input
                                    type="text"
                                    name="child_name"
                                    value={admissionForm.child_name}
                                    onChange={handleAdmissionFormChange}
                                    required
                                    placeholder="Enter child name"
                                    className="w-full rounded-xl border border-[#d6e1ff] bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-[#7aa7ff] focus:ring-2 focus:ring-[#7aa7ff]/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-[#5c6aa3]">Parent Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={admissionForm.email}
                                    onChange={handleAdmissionFormChange}
                                    required
                                    placeholder="name@email.com"
                                    className="w-full rounded-xl border border-[#d6e1ff] bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-[#7aa7ff] focus:ring-2 focus:ring-[#7aa7ff]/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-[#5c6aa3]">Phone Number</label>
                                <input
                                    type="text"
                                    name="phone_number"
                                    value={admissionForm.phone_number}
                                    onChange={handleAdmissionFormChange}
                                    required
                                    placeholder="+91 00000 00000"
                                    className="w-full rounded-xl border border-[#d6e1ff] bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-[#7aa7ff] focus:ring-2 focus:ring-[#7aa7ff]/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-[#5c6aa3]">Child Age</label>
                                <input
                                    type="number"
                                    min="2"
                                    max="8"
                                    name="child_age"
                                    value={admissionForm.child_age}
                                    onChange={handleAdmissionFormChange}
                                    required
                                    placeholder="2 - 8 years"
                                    className="w-full rounded-xl border border-[#d6e1ff] bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-[#7aa7ff] focus:ring-2 focus:ring-[#7aa7ff]/50"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-[#5c6aa3]">Class Preference</label>
                                <select
                                    name="class_preference"
                                    value={admissionForm.class_preference}
                                    onChange={handleAdmissionFormChange}
                                    required
                                    className="w-full rounded-xl border border-[#d6e1ff] bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-[#7aa7ff] focus:ring-2 focus:ring-[#7aa7ff]/50"
                                >
                                    <option value="">Select Class Preference</option>
                                    <option value="Play Group">Play Group</option>
                                    <option value="Nursery">Nursery</option>
                                    <option value="Junior KG">Junior KG</option>
                                    <option value="Senior KG">Senior KG</option>
                                </select>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-semibold text-[#5c6aa3]">Message</label>
                                <textarea
                                    name="message"
                                    value={admissionForm.message}
                                    onChange={handleAdmissionFormChange}
                                    placeholder="Any notes for our counsellor (optional)"
                                    rows={4}
                                    className="w-full rounded-xl border border-[#d6e1ff] bg-white/80 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-[#7aa7ff] focus:ring-2 focus:ring-[#7aa7ff]/50"
                                />
                            </div>
                            {formError && (
                                <p className="md:col-span-2 rounded-xl border border-[#ffd3d3] bg-[#fff5f5] px-4 py-2 text-sm font-semibold text-[#b42318]">
                                    {formError}
                                </p>
                            )}
                            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
                                <p className="text-xs font-semibold text-[#5c6aa3]">
                                    We will contact you within 24 hours after submission.
                                </p>
                                <button
                                    type="submit"
                                    disabled={submittingForm}
                                    className="rounded-full bg-gradient-to-r from-[#0a2f85] via-[#0b3fa3] to-[#0e57c4] px-6 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-blue-500/45 disabled:cursor-not-allowed disabled:opacity-65"
                                >
                                    {submittingForm ? 'Submitting...' : 'Submit Enquiry'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showThankYouPopup && (
                <div className="fixed inset-0 z-[65] flex items-center justify-center bg-slate-900/65 px-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                        <h3 className="text-xl font-black text-slate-900">Thank You</h3>
                        <p className="mt-3 text-sm font-medium text-slate-700">
                            {thankYouMessage}
                        </p>
                        <div className="mt-5 flex justify-end">
                            <button
                                type="button"
                                onClick={() => setShowThankYouPopup(false)}
                                className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-800"
                            >
                                Okay
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KidsSchool;

