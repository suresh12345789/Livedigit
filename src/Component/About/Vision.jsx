import React from "react";
import { FaBullseye, FaLightbulb } from "react-icons/fa";

const Vision = () => {
    return (
        <section className="py-10 bg-[#0B1422] relative overflow-hidden">
            <div className="text-center mb-7 space-y-4">
                <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white tracking-tight">
                    Our <span className="text-orange-500">Vision-Mission</span>
                </h2>
                <div className="h-1.5 w-20 bg-orange-500 mx-auto rounded-full" />
            </div>
            {/* Background Accent */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-orange-500/20 to-transparent" />

            <div className="max-w-8xl mx-auto px-6 lg:px-14 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                    {/* Mission Card */}
                    <div className="group relative p-10 lg:p-14 rounded-[3rem] bg-white/3 border border-white/5 backdrop-blur-xl hover:bg-white/5 hover:border-orange-500/30 transition-all duration-700 overflow-hidden">
                        {/* Animated Background Pulse */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full translate-x-16 -translate-y-16 group-hover:bg-orange-500/20 transition-all duration-700" />

                        <div className="relative z-10 space-y-6">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-orange-500/10 text-orange-500 text-4xl transform transition-all duration-700 group-hover:scale-110 group-hover:rotate-180 shadow-[0_0_20px_rgba(249,115,22,0.1)]">
                                <FaBullseye />
                            </div>

                            <div className="space-y-4 text-start">
                                <h2 className="text-3xl lg:text-4xl font-bold text-white uppercase tracking-tight">
                                    Our <span className="text-orange-500">Mission</span>
                                </h2>
                                <p className="text-gray-400 text-lg leading-relaxed">
                                    To empower businesses with cutting-edge digital products that drive growth and
                                    meaningful impact. We strive for engineering excellence and user-centric
                                    innovation in every pixel we craft.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Vision Card */}
                    <div className="group relative p-10 lg:p-14 rounded-[3rem] bg-white/3 border border-white/5 backdrop-blur-xl hover:bg-white/5 hover:border-orange-500/30 transition-all duration-700 overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full translate-x-16 -translate-y-16 group-hover:bg-orange-500/20 transition-all duration-700" />

                        <div className="relative z-10 space-y-6">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-orange-500/10 text-orange-500 text-4xl transform transition-all duration-700 group-hover:scale-110 group-hover:rotate-180 shadow-[0_0_20px_rgba(249,115,22,0.1)]">
                                <FaLightbulb />
                            </div>

                            <div className="space-y-4 text-start">
                                <h2 className="text-3xl lg:text-4xl font-bold text-white uppercase tracking-tight">
                                    Our <span className="text-orange-500">Vision</span>
                                </h2>
                                <p className="text-gray-400 text-lg leading-relaxed">
                                    To be the global benchmark for digital transformation, setting new standards
                                    in technology and design. We envision a future where technology is
                                    intuitively woven into success for every client we serve.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Vision;