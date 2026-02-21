import React from "react";
import aboutImg from "../../assets/images/about/About.png";
import { FaCalendarAlt, FaProjectDiagram, FaUsers, FaUserTie } from "react-icons/fa";

const About = () => {
    const stats = [
        {
            label: "Years of Experience",
            value: "5+",
            icon: <FaCalendarAlt className="text-orange-500" />,
        },
        {
            label: "Projects Completed",
            value: "150+",
            icon: <FaProjectDiagram className="text-orange-500" />,
        },
        {
            label: "Happy Clients",
            value: "100+",
            icon: <FaUsers className="text-orange-500" />,
        },
        {
            label: "Expertise Team",
            value: "20+",
            icon: <FaUserTie className="text-orange-500" />,
        },
    ];

    return (
        <section className="py-16 bg-[#0B1422] relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />

            <div className="max-w-8xl mx-auto px-6 lg:px-14 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div className="relative group animate-reveal-left">
                        <div className="absolute -inset-4 bg-orange-500/20 rounded-[2.5rem] blur-2xl group-hover:bg-orange-500/30 transition-all duration-700" />
                        <div className="relative rounded-4xl overflow-hidden border border-white/10 shadow-2xl">
                            <img
                                src={aboutImg}
                                alt="About LiveDigit"
                                className="w-full h-[300px] md:h-[600px] lg:h-[650px] object-cover transform transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-[#0B1422]/60 to-transparent" />
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-6 -right-6 bg-orange-500 p-6 rounded-2xl shadow-xl hidden md:block animate-bounce-slow">
                            <p className="text-white font-black text-2xl">Best Choice</p>
                            <p className="text-orange-100 text-sm font-bold uppercase tracking-widest">For Your Business</p>
                        </div>
                    </div>

                    {/* Right Side: Content */}
                    <div className="space-y-10 text-start animate-reveal-up">
                        <div className="space-y-4">
                            <h2 className="text-orange-500 font-bold uppercase tracking-[0.2em] text-sm">
                                About Our Company
                            </h2>
                            <h1 className="text-4xl md:text-5xl lg:text-4xl font-bold text-white leading-tight uppercase">
                                Driving <span className="text-orange-500">Innovation</span> Through Digital Excellence
                            </h1>
                        </div>

                        <p className="text-gray-300 text-lg md:text-xl leading-relaxed  font-normal">
                            At LiveDigit, we specialize in delivering high-end digital solutions that
                            empower businesses to thrive in the modern era. Our team of experts
                            is dedicated to transforming your vision into high-performance
                            applications, ensuring every project exceeds expectations.
                        </p>

                        {/* Stats Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                            {stats.map((stat, index) => (
                                <div
                                    key={index}
                                    className="p-6 rounded-[2rem] bg-white/3 border border-white/5 backdrop-blur-sm hover:bg-white/5 hover:border-orange-500/30 transition-all duration-700 group animate-reveal-up"
                                    style={{ animationDelay: `${index * 150}ms` }}
                                >
                                    <div className="text-4xl mb-4 transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 bg-orange-500/10 w-16 h-16 flex items-center justify-center rounded-2xl">
                                        {stat.icon}
                                    </div>
                                    <h3 className="text-4xl font-black text-white ">{stat.value}</h3>
                                    <p className="text-gray-400 font-bold uppercase tracking-[0.15em] text-xs mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes reveal-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes reveal-left {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
        .animate-reveal-up {
          animation: reveal-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-reveal-left {
          animation: reveal-left 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
        </section>
    );
};

export default About;