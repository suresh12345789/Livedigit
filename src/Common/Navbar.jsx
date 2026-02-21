import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';
import logo from '../assets/images/Livedigitlogo.png'
import { FaHome, FaInfoCircle, FaBriefcase, FaNewspaper, FaUsers, FaPhoneAlt, FaChevronRight } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/', icon: <FaHome /> },
        { name: 'About', path: '/about', icon: <FaInfoCircle /> },
        { name: 'Services', path: '/services', icon: <FaBriefcase /> },
        { name: 'Blog', path: '/blog', icon: <FaNewspaper /> },
        { name: 'Our Team', path: '/our-team', icon: <FaUsers /> },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 w-full  z-50 bg-orange-400 border-b border-orange-500 shadow-xl transition-all duration-300">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20 gap-4 lg:gap-8">
                    {/* Logo Area */}
                    <div className="shrink-0 flex items-center">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <img src={logo} alt="" className='w-40 h-16' />
                        </Link>
                    </div>



                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-4 lg:space-x-8 border-l border-white pl-4 lg:pl-8">
                        <div className="flex items-center space-x-4 lg:space-x-14">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-[13px] lg:text-sm font-bold uppercase tracking-widest transition-all duration-300 relative group py-2 ${isActive(link.path)
                                        ? 'text-white'
                                        : 'text-white hover:text-white'
                                        }`}
                                >
                                    {link.name}
                                    <span className={`absolute bottom-0 left-0 h-0.5 bg-white transition-all duration-300 ${isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                                        }`}></span>
                                </Link>
                            ))}
                        </div>

                        <div className="flex items-center space-x-3 lg:space-x-4 border-l border-white pl-4 lg:pl-8">
                            {/* Sign-in with White Contrast */}


                            <Link
                                to="/booking"
                                className="bg-white text-orange-500 px-5 lg:px-7 py-2.5 rounded-xl text-[13px] lg:text-sm font-black uppercase tracking-tighter hover:bg-orange-50 transition-all duration-300 shadow-xl active:scale-95 transform hover:-translate-y-0.5"
                            >   CONTACT
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Controls */}
                    <div className="md:hidden flex items-center space-x-4">

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-xl text-white hover:bg-white/10 focus:outline-none transition-all border border-white/20"
                        >
                            {!isOpen ? <FaBars className="w-6 h-6" /> : <FaTimes className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay - Premium Design */}
            <div
                className={`md:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-in-out transform ${isOpen ? 'max-h-screen opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-4'
                    }`}
            >
                <div className="bg-orange-500/95 backdrop-blur-2xl border-t border-orange-400/30 shadow-2xl">
                    <div className="px-6 pt-8 pb-12 space-y-3">
                        {navLinks.map((link, index) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-center justify-between px-6 py-4 rounded-2xl text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300 group ${isActive(link.path)
                                    ? 'bg-white text-orange-600 shadow-xl scale-[1.02]'
                                    : 'text-white hover:bg-white/10'
                                    }`}
                                style={{
                                    transitionDelay: `${index * 50}ms`,
                                    transform: isOpen ? 'translateX(0)' : 'translateX(-20px)',
                                    opacity: isOpen ? 1 : 0
                                }}
                            >
                                <div className="flex items-center space-x-4">
                                    <span className={`text-xl ${isActive(link.path) ? 'text-orange-500' : 'text-orange-200'}`}>
                                        {link.icon}
                                    </span>
                                    <span>{link.name}</span>
                                </div>
                                <FaChevronRight className={`w-3 h-3 transition-transform duration-300 ${isActive(link.path) ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                                    }`} />
                            </Link>
                        ))}

                        <div className="pt-6 mt-4 border-t border-white/10">
                            <Link
                                to="/booking"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center justify-center space-x-3 w-full bg-white text-orange-600 py-5 rounded-2xl text-base font-black uppercase tracking-widest hover:bg-orange-50 transition-all duration-300 shadow-xl active:scale-95 transform hover:-translate-y-1"
                                style={{
                                    transitionDelay: `${navLinks.length * 50}ms`,
                                    transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                                    opacity: isOpen ? 1 : 0
                                }}
                            >
                                <FaPhoneAlt className="w-5 h-5" />
                                <span>Contact Us Now</span>
                            </Link>
                        </div>

                        {/* Social Links / Extra Info */}
                        <div
                            className="flex justify-center space-x-8 pt-8 opacity-60 transition-opacity duration-700"
                            style={{ transitionDelay: `${(navLinks.length + 1) * 50}ms` }}
                        >
                            <span className="text-[10px] text-white font-medium uppercase tracking-[0.3em]">Livedigit © 2026</span>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
