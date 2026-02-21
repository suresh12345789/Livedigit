import React from 'react';
import appDev from '../../assets/images/Home/Services/APP DEVELOPMENT.png';
import branding from '../../assets/images/Home/Services/BRANDING & IDENTITY.png';
import content from '../../assets/images/Home/Services/CONTENT MARKETING.png';
import digitalMarketing from '../../assets/images/Home/Services/DIGITAL MARKETING.png';
import ecommerce from '../../assets/images/Home/Services/E-COMMERCE SOLUTIONS.png';
import graphicDesign from '../../assets/images/Home/Services/GRAPHIC DESIGN.png';
import ppc from '../../assets/images/Home/Services/PPC ADVERTISING.png';
import seo from '../../assets/images/Home/Services/SEO OPTIMIZATION.png';
import smm from '../../assets/images/Home/Services/SMM (SOCIAL MEDIA).png';
import uiux from '../../assets/images/Home/Services/UI  UX DESIGN.png';
import videoEditing from '../../assets/images/Home/Services/VIDEO EDITING.png';
import webDev from '../../assets/images/Home/Services/WEB DEVELOPMENT.png';

const services = [
    {
        id: 1,
        title: "APP DEVELOPMENT",
        description: "We build scalable, secure mobile applications delivering seamless performance, usability, and business-driven digital experiences.",
        image: appDev,
        color: "from-blue-500 to-cyan-400",
        shadow: "shadow-blue-500/20"
    },
    {
        id: 2,
        title: "WEB DEVELOPMENT",
        description: "We design responsive, fast-loading websites that enhance user experience and support long-term business growth.",
        image: webDev,
        color: "from-orange-500 to-amber-400",
        shadow: "shadow-orange-500/20"
    },
    {
        id: 3,
        title: "E-COMMERCE SOLUTIONS",
        description: "We develop powerful online stores with secure payments, smooth checkout, and conversion-focused shopping experiences.",
        image: ecommerce,
        color: "from-purple-500 to-indigo-400",
        shadow: "shadow-purple-500/20"
    },
    {
        id: 4,
        title: "DIGITAL MARKETING",
        description: "We grow brands using data-driven digital strategies that increase visibility, engagement, and qualified customer leads.",
        image: digitalMarketing,
        color: "from-emerald-500 to-teal-400",
        shadow: "shadow-emerald-500/20"
    },
    {
        id: 5,
        title: "UI / UX DESIGN",
        description: "We craft intuitive, visually appealing designs that improve usability, engagement, and customer satisfaction.",
        image: uiux,
        color: "from-pink-500 to-rose-400",
        shadow: "shadow-pink-500/20"
    },
    {
        id: 6,
        title: "SEO OPTIMIZATION",
        description: "We optimize websites to rank higher on search engines, driving organic traffic and long-term visibility.",
        image: seo,
        color: "from-amber-400 to-orange-500",
        shadow: "shadow-amber-500/20"
    },
    {
        id: 7,
        title: "PPC ADVERTISING",
        description: "We execute high-impact pay-per-click campaigns that drive immediate traffic, optimize ad spend, and maximize your return on investment.",
        image: ppc,
        color: "from-blue-600 to-indigo-500",
        shadow: "shadow-blue-600/20"
    },
    {
        id: 8,
        title: "SMM (SOCIAL MEDIA)",
        description: "We build vibrant online communities through strategic social media management, brand storytelling, and targeted audience engagement.",
        image: smm,
        color: "from-cyan-500 to-blue-400",
        shadow: "shadow-cyan-500/20"
    },
    {
        id: 9,
        title: "CONTENT MARKETING",
        description: "We produce high-quality, relevant content that establishes authority, educates your audience, and builds long-term brand loyalty.",
        image: content,
        color: "from-rose-500 to-orange-400",
        shadow: "shadow-rose-500/20"
    },
    {
        id: 10,
        title: "GRAPHIC DESIGN",
        description: "We create stunning visuals, from logos to marketing materials, that capture your brand's essence and engage your audience.",
        image: graphicDesign,
        color: "from-teal-500 to-emerald-400",
        shadow: "shadow-teal-500/20"
    },
    {
        id: 11,
        title: "VIDEO EDITING",
        description: "We craft compelling video content and animations that tell your brand's story and drive high engagement across all platforms.",
        image: videoEditing,
        color: "from-blue-400 to-indigo-500",
        shadow: "shadow-blue-400/20"
    },
    {
        id: 12,
        title: "BRANDING & IDENTITY",
        description: "We develop cohesive brand identities, including logos and style guides, that resonate with your target audience and stand out.",
        image: branding,
        color: "from-orange-400 to-red-500",
        shadow: "shadow-orange-400/20"
    }
];

const Servicesour = () => {
    return (
        <section className="py-24 bg-[#0B1422] relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 left-0 w-64 h-64 bg-orange-500/5 blur-[120px] rounded-full" />
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />

            <div className="max-w-8xl mx-auto px-6 lg:px-14 relative z-10">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-2">

               

     <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white tracking-tight">
                            Our <span className="text-orange-500">Services</span>
                        </h2>
                        <div className="h-1.5 w-20 bg-orange-500 mx-auto rounded-full" />
                    </div>


                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
Livedigit offers end-to-end digital solutions designed to strengthen your brand, enhance online presence, and drive business growth.                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="group relative p-10 rounded-[2.5rem] bg-[#101828] border border-white/20 overflow-hidden transition-all duration-500 hover:border-orange-500 hover:-translate-y-3 cursor-pointer"
                        >
                            {/* Card Background Glow */}
                            <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500`} />

                            <div className="relative mb-8">
                                <div className="w-32 h-32 flex items-center justify-center transform transition-transform duration-500 group-hover:rotate-[15deg] group-hover:scale-110">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-32 h-32 object-contain relative z-10 drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
                                    />
                                </div>
                                {/* 3D Glow Backdrop - Dynamic based on service color */}
                                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br ${service.color} opacity-10 blur-2xl transition-all duration-500 group-hover:opacity-30 group-hover:scale-150`} />
                            </div>

                            {/* Content */}
                            <div className="space-y-4 relative z-10">
                                <h3 className="text-2xl font-bold text-white group-hover:text-orange-500 transition-colors duration-300">
                                    {service.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed text-sm lg:text-base opacity-80 group-hover:opacity-100 transition-opacity">
                                    {service.description}
                                </p>
                            </div>

                            {/* Hover Arrow Link */}


                            {/* Corner Decorative Element */}
                            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/5 to-transparent rounded-tl-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Servicesour;