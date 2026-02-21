import React from 'react';
import { FaUser, FaEnvelope, FaPhone, FaPaperPlane, FaEdit } from 'react-icons/fa';

const Contant = () => {
    return (
        <section className="py-10 bg-[#0B1422] relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/5 blur-[120px] rounded-full" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />

            <div className="max-w-8xl mx-auto px-6 lg:px-14 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">


                    {/* Right Side: Map */}
                    <div className="h-[450px] w-full rounded-[3rem] overflow-hidden border-8 border-[#101828] shadow-2xl animate-fade-in-right relative order-2 lg:order-1">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3805.2317650846862!2d78.3569917751674!3d17.496446483409546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDI5JzQ3LjIiTiA3OMKwMjEnMzQuNCJF!5e0!3m2!1sen!2sin!4v1770719065500!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location"
                        ></iframe>
                        <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-[2.5rem]" />
                    </div>

                    {/* Left Side: Contact Form */}
                    <div className="h-[450px] flex flex-col justify-center animate-fade-in-left order-1 lg:order-2">
                        <div className="space-y-4 mb-8 text-center lg:text-left">
                            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
                                Contact <span className="text-orange-500">Us</span>
                            </h2>
                        </div>

                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="relative group">
                                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        className="w-full bg-[#101828] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-orange-500/50 transition-all shadow-inner"
                                    />
                                </div>
                                <div className="relative group">
                                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="w-full bg-[#101828] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-orange-500/50 transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="relative group">
                                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                                    <input
                                        type="tel"
                                        placeholder="Mobile"
                                        className="w-full bg-[#101828] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-orange-500/50 transition-all shadow-inner"
                                    />
                                </div>
                                <div className="relative group">
                                    <FaEdit className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                                    <input
                                        type="text"
                                        placeholder="Subject"
                                        className="w-full bg-[#101828] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-orange-500/50 transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            <div className="relative group">
                                <textarea
                                    rows="3"
                                    placeholder="Message"
                                    className="w-full bg-[#101828] border border-white/5 rounded-2xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-orange-500/50 transition-all shadow-inner resize-none"
                                ></textarea>
                            </div>

                            <button className="group relative w-full inline-flex items-center justify-center px-8 py-4 font-black text-white bg-orange-500 rounded-xl overflow-hidden transition-all duration-300 hover:bg-orange-600 hover:shadow-[0_10px_30px_rgba(249,115,22,0.3)] active:scale-95">
                                <span className="relative z-10 flex items-center tracking-widest uppercase text-sm">
                                    Send Message
                                    <FaPaperPlane className="ml-3 text-xs transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </span>
                                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contant;
