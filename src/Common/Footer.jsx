import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/Livedigitlogo.png';
import {
    FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter,
    FaPhoneAlt, FaEnvelope, FaChevronRight
} from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'About Us', path: '/about' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' }
    ];

    const serviceLinks = [
        { name: 'App Development', path: '/services' },
        { name: 'Web Development', path: '/services' },
        { name: 'E-Commerce Solutions', path: '/services' },
        { name: 'Digital Marketing', path: '/services' },
        { name: 'UI / UX Design', path: '/services' },
        { name: 'SEO Optimization', path: '/services' }
    ];

    const socialLinks = [
        { icon: <FaFacebookF />, path: '#', color: 'hover:bg-blue-600 hover:shadow-blue-600/50' },
        { icon: <FaInstagram />, path: '#', color: 'hover:bg-pink-600 hover:shadow-pink-600/50' },
        { icon: <FaLinkedinIn />, path: '#', color: 'hover:bg-blue-700 hover:shadow-blue-700/50' },
        { icon: <FaTwitter />, path: '#', color: 'hover:bg-sky-500 hover:shadow-sky-500/50' }
    ];

    return (
        <footer className="bg-[#0B1422] pt-28 pb-12 relative overflow-hidden border-t border-white/5">
            {/* Creative Background Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2" />

            {/* Subtle Floating Branded Text */}
            <div className="absolute top-10 left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.02] z-0">
                <h2 className="text-[15vw] font-black uppercase tracking-tighter whitespace-nowrap">
                    LIVEDEGITY SUCCESS
                </h2>
            </div>

            <div className="max-w-8xl mx-auto px-6 lg:px-14 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

                    {/* Column 1: Logo & Branding */}
                    <div className="space-y-8 animate-fade-in-up">
                        <div className="relative group inline-block">
                            <img
                                src={logo}
                                alt="Livedegiy Logo"
                                className="w-48 h-auto transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute -inset-2 bg-orange-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                        </div>
                        <p className="text-white hover:text-orange-500 transition-colors duration-300 text-lg leading-relaxed max-w-xs font-medium">
                            We help businesses grow with powerful, tailored digital marketing strategies for digital success.
                        </p>

                        {/* Social Icons with Glow */}
                        <div className="flex items-center space-x-4 pt-4">
                            {socialLinks.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.path}
                                    className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white text-3xl transition-all duration-300 ${social.color} hover:scale-115 hover:-translate-y-2 hover:shadow-2xl active:scale-95 group relative`}
                                >
                                    <div className="relative z-10">{social.icon}</div>
                                    <div className="absolute inset-0 bg-white/10 rounded-2xl scale-0 group-hover:scale-100 transition-transform duration-300" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Navigation Links */}
                    <div className="space-y-8 animate-fade-in-up [animation-delay:100ms]">
                        <h4 className="text-xl font-bold text-white relative inline-block group">
                             Links
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500 rounded-full transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                        </h4>
                        <ul className="space-y-4">
                            {navLinks.map((link, idx) => (
                                <li key={idx} className="overflow-hidden">
                                    <Link
                                        to={link.path}
                                        className="group flex items-center text-white hover:text-orange-500 transition-all duration-300 text-lg relative"
                                    >
                                        <FaChevronRight className="mr-3 text-[10px] text-orange-500 transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                                        <span className="relative">
                                            {link.name}
                                            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Our Services */}
                    <div className="space-y-8 animate-fade-in-up [animation-delay:200ms]">
                        <h4 className="text-xl font-bold text-white relative inline-block group">
                            Our Services
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500 rounded-full transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                        </h4>
                        <ul className="space-y-4">
                            {serviceLinks.map((link, idx) => (
                                <li key={idx} className="overflow-hidden">
                                    <Link
                                        to={link.path}
                                        className="group flex items-center text-white hover:text-orange-500 transition-all duration-300 text-lg relative"
                                    >
                                        <FaChevronRight className="mr-3 text-[10px] text-orange-500 transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                                        <span className="relative">
                                            {link.name}
                                            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact & Social */}
                    <div className="space-y-8 animate-fade-in-up [animation-delay:300ms]">
                        <h4 className="text-xl font-bold text-white relative inline-block group">
                            Contact Info
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500 rounded-full transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                        </h4>
                        <div className="space-y-6">
                            <a href="tel:+91XXXXXXXXXX" className="flex items-center space-x-4 text-white hover:text-orange-500 transition-all duration-300 group">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-orange-500 transition-all duration-500 shadow-xl group-hover:shadow-orange-500/20 group-hover:scale-110">
                                    <FaPhoneAlt className="text-orange-500 group-hover:text-white transition-colors" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Call Us</span>
                                    <span className="text-lg font-bold">+91 1234567844</span>
                                </div>
                            </a>

                            <a href="mailto:support@livedegiy.com" className="flex items-center space-x-4 text-white hover:text-orange-500 transition-all duration-300 group">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-orange-500 transition-all duration-500 shadow-xl group-hover:shadow-orange-500/20 group-hover:scale-110">
                                    <FaEnvelope className="text-orange-500 group-hover:text-white transition-colors" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Us</span>
                                    <span className="text-lg font-bold break-all">support@livedegiy.com</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar with Glassmorphism */}
             <div className="mt-20 pt-10 border-t border-white/5 relative">
  <div className="flex flex-col md:flex-row items-center justify-center text-center">
    <p className="text-gray-500 text-sm font-medium">
      &copy; {currentYear}{" "}
      <span className="text-white font-black tracking-widest">
        LIVEDIGIT
      </span>
      . All Rights Reserved.
    </p>
  </div>
</div>

            </div>

            {/* Custom Animations */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
            `}} />
        </footer>
    );
};

export default Footer;