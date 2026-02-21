import React from "react";

import appDev from "../../assets/images/Services/APP DEVELOPMENT.png";
import branding from "../../assets/images/Services/BRANDING & IDENTITY.png";
import content from "../../assets/images/Services/CONTENT MARKETING.png";
import digitalMarketing from "../../assets/images/Services/DIGITAL MARKETING.png";
import ecommerce from "../../assets/images/Services/E-COMMERCE SOLUTIONS.png";
import graphicDesign from "../../assets/images/Services/GRAPHIC DESIGN.png";
import ppc from "../../assets/images/Services/PPC ADVERTISING.png";
import seo from "../../assets/images/Services/SEO OPTIMIZATION.png";
import smm from "../../assets/images/Services/SMM (SOCIAL MEDIA).png";
import uiux from "../../assets/images/Services/UI  UX DESIGN.png";
import videoEditing from "../../assets/images/Services/VIDEO EDITING.png";
import webDev from "../../assets/images/Services/WEB DEVELOPMENT.png";

const services = [
    { id: 1, title: "APP DEVELOPMENT", description: "We build scalable, secure mobile applications with seamless performance, intuitive design, and powerful features that drive business growth and engagement.", image: appDev },
    { id: 2, title: "WEB DEVELOPMENT", description: "We design responsive, fast-loading websites that enhance user experience and support long-term business growth.", image: webDev },
    { id: 3, title: "E-COMMERCE SOLUTIONS", description: "We develop powerful online stores with secure payments, smooth checkout, and conversion-focused shopping experiences.", image: ecommerce },
    { id: 4, title: "DIGITAL MARKETING", description: "We grow brands using data-driven digital strategies that increase visibility, engagement, and qualified customer leads.", image: digitalMarketing },
    { id: 5, title: "UI / UX DESIGN", description: "We craft intuitive, visually appealing designs that improve usability, engagement, and customer satisfaction.", image: uiux },
    { id: 6, title: "SEO OPTIMIZATION", description: "We optimize websites to rank higher on search engines, driving organic traffic and long-term visibility.", image: seo },
    { id: 7, title: "PPC ADVERTISING", description: "We execute high-impact pay-per-click campaigns that drive immediate traffic and maximize ROI.", image: ppc },
    { id: 8, title: "SMM (SOCIAL MEDIA)", description: "We build vibrant online communities through strategic social media management and targeted engagement.", image: smm },
    { id: 9, title: "CONTENT MARKETING", description: "We produce high-quality content that builds brand authority and long-term loyalty.", image: content },
    { id: 10, title: "GRAPHIC DESIGN", description: "We create stunning visuals that capture your brand’s essence and engage your audience.", image: graphicDesign },
    { id: 11, title: "VIDEO EDITING", description: "We craft compelling video content and animations that drive engagement.", image: videoEditing },
    { id: 12, title: "BRANDING & IDENTITY", description: "We develop cohesive brand identities that resonate and stand out.", image: branding },
];

const Servicesdesign = () => {
    return (
        <section className="py-24 bg-[#0B1422] relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full animate-blob" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full animate-blob animation-delay-4000" />

            <div className="max-w-8xl mx-auto px-14 relative z-10">

                {/* Section Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
                        Our <span className="text-orange-500">Services</span>
                    </h2>
                    <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full" />
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            className="group relative bg-[#101828] rounded-3xl overflow-hidden shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-orange-500/20 border border-white/5 animate-fade-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >

                            {/* Image */}
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1422] via-transparent to-transparent opacity-80" />
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col justify-between h-[220px]">
                                <div>
                                    <h3 className="text-2xl font-bold text-white uppercase group-hover:text-orange-500 transition-colors duration-300">
                                        {service.title}
                                    </h3>
                                    <p className="text-lg text-white mt-3 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Button */}

                            </div>

                            {/* Number Badge */}
                            <div className="absolute top-4 right-4 text-white/10 text-5xl font-extrabold pointer-events-none">
                                0{service.id}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Animations */}
            <style dangerouslySetInnerHTML={{
                __html: `
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .animate-fade-up {
            animation: fadeUp 0.8s ease forwards;
            opacity: 0;
          }

          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(30px, -40px) scale(1.1); }
            100% { transform: translate(-20px, 20px) scale(0.9); }
          }

          .animate-blob {
            animation: blob 18s infinite alternate ease-in-out;
          }

          .animation-delay-4000 {
            animation-delay: 4s;
          }
        `
            }} />
        </section>
    );
};

export default Servicesdesign;
