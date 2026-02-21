import React, { useState, useEffect } from 'react';
import { FaTimes, FaUser, FaPhone, FaEnvelope, FaCommentAlt, FaPaperPlane, FaRocket } from 'react-icons/fa';

const WelcomeModal = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        message: ''
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            const hasSeenModal = sessionStorage.getItem('hasSeenWelcomeModal');
            if (!hasSeenModal) {
                setIsMounted(true);
                // Trigger animation in next tick
                setTimeout(() => setIsVisible(true), 10);
                // sessionStorage.setItem('hasSeenWelcomeModal', 'true');
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        // Wait for animation to finish before unmounting
        setTimeout(() => setIsMounted(false), 500);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);
        handleClose();
        // Custom success notification could go here
    };

    if (!isMounted) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-500 ease-in-out ${isVisible ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent backdrop-blur-0 pointer-events-none'}`}
            onClick={handleClose}
        >
            <div
                className={`relative w-full max-w-2xl bg-[#0B1422] rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-10'}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="flex flex-col md:flex-row h-full max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible">
                    {/* Left Side - Info */}
                    <div className="md:w-5/12 bg-gradient-to-br from-orange-500 to-orange-600 p-8 md:p-10 text-white flex flex-col justify-center relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-md rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-xl border border-white/30">
                                <FaRocket className="text-2xl md:text-3xl animate-bounce" />
                            </div>
                            <h2 className="text-2xl md:text-4xl font-black leading-tight mb-3 md:mb-4 tracking-tighter uppercase text-white">
                                Ready to <br className="hidden md:block" /> <span className="text-orange-900/30 md:text-orange-950/40">Grow?</span>
                            </h2>
                            <p className="text-sm md:text-base text-orange-50 font-medium mb-6 md:mb-8 leading-relaxed opacity-90">
                                Connect with our experts and transform your digital presence today.
                            </p>

                            <div className="hidden sm:flex flex-col space-y-3 md:space-y-4 pt-4 border-t border-white/20">
                                <div className="flex items-center space-x-3 text-[10px] md:text-xs font-bold uppercase tracking-widest text-orange-100">
                                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                    <span>Fast Response</span>
                                </div>
                                <div className="flex items-center space-x-3 text-[10px] md:text-xs font-bold uppercase tracking-widest text-orange-100">
                                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse [animation-delay:200ms]" />
                                    <span>Expert Strategy</span>
                                </div>
                            </div>
                        </div>

                        {/* Abstract shapes */}
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                    </div>

                    {/* Right Side - Form */}
                    <div className="md:w-7/12 p-6 md:p-10 relative bg-[#0B1422]">
                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full bg-white/5 text-gray-400 hover:text-orange-500 hover:bg-orange-500/10 transition-all z-20 border border-white/10"
                        >
                            <FaTimes size={16} className="md:w-[18px] md:h-[18px]" />
                        </button>

                        <div className="mb-6 md:mb-8">
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-1 md:mb-2">Send us a message</h3>
                            <p className="text-gray-400 text-xs md:text-sm">We'll get back to you within 24 hours.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                            <div className="grid grid-cols-1 gap-3 md:gap-4">
                                <div className="relative group">
                                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-[#101828] border border-white/5 rounded-xl md:rounded-2xl py-3 md:py-3.5 pl-12 pr-4 text-white text-sm md:text-base focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-gray-600 font-medium"
                                    />
                                </div>

                                <div className="relative group">
                                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                                    <input
                                        type="tel"
                                        name="mobile"
                                        required
                                        placeholder="Mobile Number"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        className="w-full bg-[#101828] border border-white/5 rounded-xl md:rounded-2xl py-3 md:py-3.5 pl-12 pr-4 text-white text-sm md:text-base focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-gray-600 font-medium"
                                    />
                                </div>

                                <div className="relative group">
                                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-[#101828] border border-white/5 rounded-xl md:rounded-2xl py-3 md:py-3.5 pl-12 pr-4 text-white text-sm md:text-base focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-gray-600 font-medium"
                                    />
                                </div>

                                <div className="relative group">
                                    <FaCommentAlt className="absolute left-4 top-4 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                                    <textarea
                                        name="message"
                                        required
                                        placeholder="Briefly describe your project..."
                                        rows="2"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full bg-[#101828] border border-white/5 rounded-xl md:rounded-2xl py-3 md:py-3.5 pl-12 pr-4 text-white text-sm md:text-base focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-gray-600 resize-none font-medium"
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black uppercase tracking-widest py-3.5 md:py-4 rounded-xl md:rounded-2xl flex items-center justify-center space-x-3 transition-all transform active:scale-[0.98] shadow-[0_10px_20px_rgba(249,115,22,0.3)] hover:shadow-[0_15px_30px_rgba(249,115,22,0.4)] md:mt-2"
                            >
                                <span className="text-sm md:text-base">Get Your Quote</span>
                                <FaPaperPlane className="text-xs md:text-sm" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomeModal;
