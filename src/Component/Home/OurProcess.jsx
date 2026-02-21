import React from 'react';
import {
    FaSearch,
    FaChartBar,
    FaLightbulb,
    FaPencilRuler,
    FaPenNib,
    FaCogs,
    FaRocket,
    FaBullhorn,
    FaShieldAlt,
    FaChartLine,
    FaCheckCircle
} from 'react-icons/fa';

const processSteps = [
    {
        id: 1,
        title: "Requirement Analysis",
        description: "We understand your business goals, target audience, and project requirements clearly.",
        icon: <FaSearch />,
        color: "from-blue-500 to-cyan-400"
    },
    {
        id: 2,
        title: "Market Research",
        description: "We analyze competitors, industry trends, and customer behavior to define winning strategies.",
        icon: <FaChartBar />,
        color: "from-orange-500 to-amber-400"
    },
    {
        id: 3,
        title: "Strategy Planning",
        description: "We create a customized digital strategy aligned with your business objectives.",
        icon: <FaLightbulb />,
        color: "from-purple-500 to-indigo-400"
    },
    {
        id: 4,
        title: "Design & Prototyping",
        description: "We design user-focused UI/UX concepts for better engagement and experience.",
        icon: <FaPencilRuler />,
        color: "from-emerald-500 to-teal-400"
    },
    {
        id: 5,
        title: "Content Creation",
        description: "We develop high-quality content tailored to your brand voice and audience.",
        icon: <FaPenNib />,
        color: "from-pink-500 to-rose-400"
    },
    {
        id: 6,
        title: "Development & Setup",
        description: "We build and configure websites, apps, campaigns, or platforms efficiently.",
        icon: <FaCogs />,
        color: "from-amber-400 to-orange-500"
    },
    {
        id: 7,
        title: "SEO & Optimization",
        description: "We optimize content and systems for search engines and performance.",
        icon: <FaRocket />,
        color: "from-blue-600 to-indigo-500"
    },
    {
        id: 8,
        title: "Campaign Execution",
        description: "We launch and manage digital campaigns across relevant platforms.",
        icon: <FaBullhorn />,
        color: "from-cyan-500 to-blue-400"
    },
    {
        id: 9,
        title: "Testing & Quality Check",
        description: "We test functionality, performance, and user experience before final delivery.",
        icon: <FaCheckCircle />,
        color: "from-rose-500 to-orange-400"
    },
    {
        id: 10,
        title: "Monitoring & Growth",
        description: "We track results, optimize continuously, and scale for consistent business growth.",
        icon: <FaChartLine />,
        color: "from-teal-500 to-emerald-400"
    }
];

const OurProcess = () => {
    return (
        <section className="py-24 bg-[#0B1422] relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05)_0%,transparent_100%)]" />

            <div className="max-w-8xl mx-auto px-6 lg:px-10 relative z-10">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-10 space-y-6">
                  
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white tracking-tight">
                            OUR <span className="text-orange-500">PROCESS</span>
                        </h2>
                        <div className="h-1.5 w-20 bg-orange-500 mx-auto rounded-full" />
                    </div>
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                        Our process is showcased through a smooth right-to-left moving slider.
                    </p>
                </div>

                {/* Hero Process Image */}


                {/* Single Scrolling Row */}
                <div className="relative flex overflow-hidden -mx-6 lg:-mx-14">
                    <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap py-10">
                        {[...processSteps, ...processSteps].map((step, idx) => (
                            <div key={`${step.id}-${idx}`} className="flex-shrink-0 w-[350px] px-4">
                                <div className="bg-[#101828] p-10 rounded-[2.5rem] border border-white/5 shadow-2xl transition-all duration-700 hover:-translate-y-4 hover:shadow-orange-500/10 group relative overflow-hidden flex flex-col items-center text-center h-full min-h-[380px]">
                                    {/* Card Background Glow */}
                                    <div className={`absolute -inset-10 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 blur-3xl transition-opacity duration-700`} />

                                    {/* Icon Container with 3D Effect */}
                                    <div className="relative mb-10 w-24 h-24 flex items-center justify-center">
                                        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${step.color} opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500`} />
                                        <div className={`relative w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} p-[2px] transform transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 shadow-2xl`}>
                                            <div className="w-full h-full rounded-[1.6rem] bg-[#101828] flex items-center justify-center">
                                                <div className="text-3xl text-white transform transition-transform duration-500 group-hover:scale-110">
                                                    {step.icon}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="space-y-4 relative z-10 flex flex-col items-center grow">
                                        <h4 className="text-2xl font-bold text-white group-hover:text-orange-500 transition-colors duration-300 leading-tight">
                                            {step.title}
                                        </h4>
                                        <p className="text-gray-400 text-sm md:text-base leading-relaxed whitespace-normal font-medium opacity-80 group-hover:opacity-100 transition-opacity max-w-[280px]">
                                            {step.description}
                                        </p>
                                    </div>

                                    {/* Step Label Button Design */}
                                    <div className="mt-8 relative z-10">
                                        <div className={`px-8 py-2.5 rounded-2xl bg-[#0B1422] border border-white/5 text-white text-xs font-black uppercase tracking-[0.2em] group-hover:border-orange-500/50 group-hover:text-orange-500 transition-all duration-300 shadow-xl`}>
                                            Step-{step.id}
                                        </div>
                                    </div>

                                    {/* Bottom Border Accent */}
                                    <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-orange-500 group-hover:w-full transition-all duration-700 ease-in-out shadow-[0_0_20px_rgba(249,115,22,0.5)]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 40s linear infinite;
                }
            `}</style>
        </section>
    );
};

export default OurProcess;