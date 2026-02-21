import React from 'react';
import { FaCheckCircle, FaRocket, FaAward } from 'react-icons/fa';
import aboutimg from "../../assets/images/Home/about.png"

const Aboutus = () => {
    return (
        <section className="relative py-24 bg-[#0B1422] overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-orange-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-500/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-8xl mx-auto px-6 lg:px-14 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Left Column: Image with Fixed 450px Height */}
                    <div className="relative h-[450px] flex items-center group order-1 lg:order-1">
                        <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-2 border-white/5 transition-transform duration-500 hover:scale-[1.02]">
                            <img
                                src={aboutimg}
                                alt="About Livedigit"
                                className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1422]/60 via-transparent to-transparent" />

                            {/* Experience Badge on Image */}
                            <div className="absolute bottom-10 right-10 bg-orange-500 p-6 rounded-3xl shadow-[0_20px_50px_rgba(249,115,22,0.3)] animate-pulse-slow">
                                <span className="block text-4xl font-black text-white">05+</span>
                                <span className="block text-md font-medium pt-3 text-white/90 uppercase tracking-widest ">Years of Trusted <br /> Service</span>
                            </div>
                        </div>

                        {/* Geometric Decorations */}
                        <div className="absolute -top-10 -left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl animate-pulse" />
                        <div className="absolute -bottom-6 -left-6 w-24 h-24 border-4 border-orange-500/20 rounded-[2rem] rotate-12 -z-1" />
                    </div>

                    {/* Right Column: Text Content */}
                    <div className="flex flex-col justify-center space-y-10 order-2 lg:order-2">
                        <div className="space-y-6">
                            <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 animate-fade-in">
                                <FaRocket className="text-orange-500 text-sm" />
                                <span className="text-orange-500 text-xs font-black uppercase tracking-[0.2em]">About Livedigit</span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-5xl font-medium text-white leading-[1.15]">
            Livedigit helps businesses grow <span className="text-orange-500">  with powerful, tailored digital marketing strategies.

               
                                </span>
                            </h1>

                            <h2 className="text-xl md:text-2xl font-bold text-gray-200 opacity-90">
                                Empowering startups and brands with 5 years of innovation and strategic growth.
                            </h2>

                            <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                                We combine creative design with technical excellence to build digital products that people love. Our mission is to accelerate your business through data-driven strategies and premium development.
                            </p>
                        </div>

                        {/* Stats Cards with #101828 Background */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                            <div className="flex items-center space-x-5 p-6 bg-[#101828] rounded-xl border-2 border-white/5 shadow-xl transition-all duration-300 hover:border-orange-500/30 hover:shadow-orange-500/10 transform hover:-translate-y-2 group">
                                <div className="w-16 h-16 bg-orange-500 rounded-3xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                                    <FaAward className="text-white text-2xl" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-white text-3xl font-black">05+</h3>
                                    <p className="text-gray-450 font-black uppercase text-[10px] tracking-[0.2em] text-gray-400">Years Exp</p>
                                </div>
                            </div>

                         <div className="flex items-center space-x-10 p-6 bg-[#101828] rounded-xl border-2 border-white/5 shadow-xl transition-all duration-300 hover:border-orange-500/30 hover:shadow-orange-500/10 transform hover:-translate-y-2 group">
                                <div className="w-16 h-16 bg-orange-500 rounded-3xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                                    <FaAward className="text-white text-2xl" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-white text-3xl font-black">100+</h3>
                                    <p className="text-gray-450 font-black uppercase text-[10px] tracking-[0.2em] text-gray-400">Happy Clients</p>
                                </div>
                            </div>
                        </div>

                    
                    </div>

                </div>
            </div>

            <style jsx>{`
                @keyframes pulse-slow {
                    0%, 100% { transform: scale(1); box-shadow: 0 20px 50px rgba(249,115,22,0.3); }
                    50% { transform: scale(1.05); box-shadow: 0 25px 60px rgba(249,115,22,0.4); }
                }
                .animate-pulse-slow {
                    animation: pulse-slow 4s ease-in-out infinite;
                }
                .animate-fade-in {
                    animation: fadeIn 1s ease-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    );
};

export default Aboutus;