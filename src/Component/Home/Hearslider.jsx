import React, { useState, useEffect, useCallback } from 'react';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Hearslider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    const slides = [
        {
            id: 1,
            backgroundImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426",
            h1: 'Digital Marketing',
            h2: 'Boost visibility and drive quality leads with smart digital marketing that delivers real growth.',
            h1Color: 'text-white',
            h2Color: 'text-gray-200',
            gradient: 'from-black/80 via-black/40 to-transparent'
        },
        {
            id: 2,
            backgroundImage: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=2340",
            h1: 'Graphic Design',
            h2: 'Creative designs that We create impactful logos, banners, and brand visuals that capture attention, build trust, and strengthen your brand identity everywhere.',
            h1Color: 'text-white',
            h2Color: 'text-blue-50',
            gradient: 'from-blue-900/80 via-blue-900/40 to-transparent'
        },
        {
            id: 3,
            backgroundImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=2340",
            h1: 'Mobile App Development',
            h2: 'High-performance mobile applications with smooth UI and smart functionality for Android and iOS devices.',
            h1Color: 'text-white',
            h2Color: 'text-gray-100',
            gradient: 'from-indigo-900/80 via-indigo-900/40 to-transparent'
        },
        {
            id: 4,
            backgroundImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2344",
            h1: 'Web Development',
            h2: 'Responsive, modern websites that help your business grow online and generate more leads with a professional presence.',
            h1Color: 'text-white',
            h2Color: 'text-orange-50',
            gradient: 'from-orange-950/80 via-black/40 to-transparent'
        },
     
    ];

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, [slides.length]);

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 6000);
        return () => clearInterval(interval);
    }, [nextSlide]);

    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;
        if (isLeftSwipe) nextSlide();
        if (isRightSwipe) prevSlide();
    };

    return (
        <section className="relative w-full overflow-hidden bg-gray-900 group mt-20">
            {/* Main Slider Container */}
            <div
                className="flex transition-transform duration-1000 ease-[cubic-bezier(0.7,0,0.3,1)] h-[500px] md:h-[600px] "
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                {slides.map((slide) => (
                    <div
                        key={slide.id}
                        className="relative min-w-full h-full flex items-center overflow-hidden"
                    >
                        {/* Background Image with Zoom Effect */}
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 ease-linear scale-110 group-hover:scale-100"
                            style={{ backgroundImage: `url(${slide.backgroundImage})` }}
                        />

                        {/* Gradient Overlay */}
                        <div className={`absolute inset-0 bg-linear-to-r ${slide.gradient}`} />

                        {/* Content Container */}
                        <div className="relative container mx-auto px-6 md:px-12 lg:px-20 z-10 text-left">
                            <div className="max-w-4xl space-y-4 md:space-y-6">

                                <h1 className={`${slide.h1Color} text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight drop-shadow-2xl`}>
                                    {slide.h1}
                                </h1>
                                <p className={`${slide.h2Color} text-base md:text-xl lg:text-2xl font-medium max-w-2xl drop-shadow-lg opacity-95`}>
                                    {slide.h2}
                                </p>
                                <div className="flex flex-wrap gap-4 pt-4 md:pt-8">
                                    <Link
                                        to="/booking"
                                        className="bg-orange-500 hover:bg-orange-600 text-white px-8 md:px-10 py-2 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-orange-500/30 active:scale-95 transform hover:-translate-y-1 inline-flex items-center justify-center"
                                    >
                                        Book Now
                                    </Link>
                                    <Link
                                        to="/services"
                                        className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 md:px-10 py-4 rounded-2xl text-lg font-bold transition-all active:scale-95 inline-flex items-center justify-center"
                                    >
                                        View All Services
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Controls */}
            <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 md:px-8 pointer-events-none z-30">
                <button
                    onClick={prevSlide}
                    className="pointer-events-auto bg-black/40 hover:bg-orange-500 backdrop-blur-lg text-white p-4 md:p-5 rounded-3xl transition-all duration-300 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100 -translate-x-10 group-hover:translate-x-0 border border-white/10"
                    aria-label="Previous slide"
                >
                    <FaChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>

                <button
                    onClick={nextSlide}
                    className="pointer-events-auto bg-black/40 hover:bg-orange-500 backdrop-blur-lg text-white p-4 md:p-5 rounded-3xl transition-all duration-300 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100 translate-x-10 group-hover:translate-x-0 border border-white/10"
                    aria-label="Next slide"
                >
                    <FaChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
            </div>

            {/* Pagination Indicators */}
            <div className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 flex items-center space-x-3 md:space-x-4 z-30 bg-black/30 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`group relative h-1.5 md:h-2 rounded-full transition-all duration-500 overflow-hidden ${index === currentSlide ? 'w-10 md:w-16 bg-white' : 'w-2 md:w-3 bg-white/40 hover:bg-white/60'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    >
                        {index === currentSlide && (
                            <div className="absolute inset-0 bg-orange-500 animate-[progress_6s_linear]" />
                        )}
                    </button>
                ))}
            </div>

            <style jsx>{`
                @keyframes progress {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(0); }
                }
            `}</style>
        </section>
    );
};

export default Hearslider;