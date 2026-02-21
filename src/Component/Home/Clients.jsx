import React, { useState, useEffect } from 'react';
import { FaUser, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = [
    {
        id: 1,
        quote: "The subscription-based meal delivery system streamlined our operations completely. Admin dashboards, mobile apps, and hub management helped us scale while maintaining quality and punctuality.",
        project: "Meal Subscription System",
        name: "Millet Wala House",
        role: "Food Subscription Platform",
        company: "Millet Wala",
        rating: 5
    },
    {
        id: 2,
        quote: "Their FinTech dashboard implementation transformed how we visualize our data. The intuitive UI/UX design significantly increased our team's efficiency in tracking market trends.",
        project: "FinTech Analytics Dashboard",
        name: "TechNova Solutions",
        role: "Founder & CEO",
        company: "TechNova",
        rating: 5
    },
    {
        id: 3,
        quote: "The e-commerce mobile app they built for us is exceptional. Our customer engagement rates have doubled, and the checkout process is faster than ever. Highly recommended!",
        project: "EcoStore Mobile App",
        name: "EcoStore Global",
        role: "Operations Manager",
        company: "EcoStore",
        rating: 5
    },
    {
        id: 4,
        quote: "HealthSync's telemedicine platform is a game-changer. The developers delivered a secure, reliable solution that allows us to provide quality care to patients remotely with ease.",
        project: "Telemedicine Platform",
        name: "HealthSync Medical",
        role: "Chief Medical Officer",
        company: "HealthSync",
        rating: 5
    },
    {
        id: 5,
        quote: "EduMaster's online learning experience is top-notch. The platform is robust, interactive, and has been instrumental in growing our student base across the country.",
        project: "Mastery Learning LMS",
        name: "EduMaster Academy",
        role: "Academic Director",
        company: "EduMaster",
        rating: 5
    },
    {
        id: 6,
        quote: "Our brand identity was completely redefined by their creative team. From logos to style guides, they captured our essence perfectly. A truly collaborative experience.",
        project: "FashionHub Rebranding",
        name: "FashionHub Inc.",
        role: "Marketing Head",
        company: "FashionHub",
        rating: 5
    }
];

const Clients = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const handleSlideChange = (newIndex) => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentIndex(newIndex);
        setTimeout(() => setIsAnimating(false), 1000);
    };

    const nextSlide = () => {
        handleSlideChange(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
    };

    const prevSlide = () => {
        handleSlideChange(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
    };

    const goToSlide = (index) => {
        handleSlideChange(index);
    };

    // Auto-slide
    useEffect(() => {
        const interval = setInterval(nextSlide, 7000);
        return () => clearInterval(interval);
    }, [currentIndex]);

    return (
        <section className="py-14 bg-[#0B1422] relative overflow-hidden">
            {/* Ambient Background Visuals */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-14">

                    <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                        What Our <span className="text-orange-500">Clients Say</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-orange-500 mx-auto mt-8 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]" />
                </div>

                {/* Creative Slider Container */}
                <div className="relative max-w-5xl mx-auto">
                    <div className="bg-[#101828]/60 backdrop-blur-xl rounded-4xl shadow-[0_30px_100px_rgba(0,0,0,0.5)] relative overflow-hidden border border-white/5">
                        {/* Background Floating Marks */}
                        <div className="absolute top-2 right-2 text-[10rem] font-black text-white/[0.02] leading-none pointer-events-none select-none">
                            "
                        </div>

                        {/* Sliding Canvas */}
                        <div
                            className="flex transition-transform duration-[1200ms] ease-[cubic-bezier(0.7,0,0.3,1)]"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {testimonials.map((item) => (
                                <div
                                    key={item.id}
                                    className="min-w-full flex flex-col items-center justify-center text-center p-5 md:p-12 relative"
                                >
                                    {/* Profile Avatar with Orange Glow */}
                                    <div className="relative mb-8 pt-4">
                                        <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center text-white text-4xl shadow-[0_0_30px_rgba(249,115,22,0.3)] ring-8 ring-orange-500/10 transform transition-transform duration-700 group-hover:scale-110">
                                            <FaUser />
                                        </div>
                                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#101828] border-4 border-orange-500 rounded-full flex items-center justify-center">
                                            <FaStar className="text-orange-500 text-xs" />
                                        </div>
                                    </div>

                                    {/* Stars Rating */}
                                    <div className="flex justify-center space-x-1.5 mb-8">
                                        {[...Array(item.rating)].map((_, i) => (
                                            <FaStar key={i} className="text-yellow-400 text-xl drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
                                        ))}
                                    </div>

                                    {/* Quote Content */}
                                    <div className="relative max-w-4xl px-4">
                                        <p className="text-white text-xl md:text-3xl font-medium leading-[1.6] mb-10 italic tracking-tight">
                                            "{item.quote}"
                                        </p>
                                    </div>

                                    {/* Project Badge */}
                                    <div className="mb-10">
                                        <span className="text-orange-500 font-black uppercase tracking-[0.15em] text-xs px-6 py-2.5 rounded-full bg-orange-500/10 border border-orange-500/20 shadow-inner">
                                            {item.project}
                                        </span>
                                    </div>

                                    {/* Identity Footer */}
                                    <div className="space-y-2">
                                        <h4 className="text-2xl font-black text-white tracking-tight uppercase">
                                            {item.name}
                                        </h4>
                                        <div className="flex items-center justify-center space-x-3 text-gray-400">
                                            <span className="font-bold text-sm uppercase tracking-widest">{item.role}</span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                            <span className="text-orange-400 font-black text-sm uppercase tracking-widest">{item.company}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Side Navigation Buttons */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-6 top-1/2 -translate-y-1/2 group w-14 h-14 rounded-full bg-[#101828]/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-all duration-500 hover:bg-orange-500 hover:border-orange-500 hover:scale-110 shadow-lg z-30 disabled:opacity-50"
                            aria-label="Previous slide"
                            disabled={isAnimating}
                        >
                            <FaChevronLeft className="text-xl transition-transform group-hover:-translate-x-0.5" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-6 top-1/2 -translate-y-1/2 group w-14 h-14 rounded-full bg-[#101828]/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-all duration-500 hover:bg-orange-500 hover:border-orange-500 hover:scale-110 shadow-lg z-30 disabled:opacity-50"
                            aria-label="Next slide"
                            disabled={isAnimating}
                        >
                            <FaChevronRight className="text-xl transition-transform group-hover:translate-x-0.5" />
                        </button>
                    </div>

                    {/* Progress Dots */}
                    <div className="mt-12 flex justify-center">
                        <div className="flex space-x-4">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`group relative h-1.5 transition-all duration-500 rounded-full overflow-hidden ${index === currentIndex
                                        ? 'w-16 bg-white'
                                        : 'w-4 bg-white/10 hover:bg-white/30'
                                        }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                >
                                    {index === currentIndex && (
                                        <div className="absolute inset-0 bg-orange-500 animate-slide-progress origin-left" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Animations */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes slideProgress {
                    from { transform: scaleX(0); }
                    to { transform: scaleX(1); }
                }
                .animate-slide-progress {
                    animation: slideProgress 7s linear forwards;
                }
            `}} />
        </section>
    );
};

export default Clients;