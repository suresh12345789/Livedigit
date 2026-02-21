import React, { useState, useEffect } from 'react';
import { FaChevronUp } from 'react-icons/fa';

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Set the scroll to top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <div className="fixed bottom-8 right-8 z-50">
            <button
                type="button"
                onClick={scrollToTop}
                className={`
                    group relative p-4 rounded-2xl bg-orange-500 text-white shadow-2xl 
                    transition-all duration-500 ease-in-out transform
                    hover:bg-orange-600 hover:-translate-y-2 active:scale-90
                    ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-0 pointer-events-none'}
                `}
                aria-label="Back to top"
            >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-orange-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />

                {/* Icon */}
                <FaChevronUp className="text-xl relative z-10 transition-transform duration-300 group-hover:-translate-y-1" />

                {/* Tooltip */}
                <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#101828] text-white text-[10px] font-bold py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none uppercase tracking-widest">
                    Scroll to Top
                </span>
            </button>
        </div>
    );
};

export default BackToTop;
