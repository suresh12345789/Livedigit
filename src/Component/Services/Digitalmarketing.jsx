import React from 'react';
import aboutImg from "../../assets/images/about/About.png";
const Digitalmarketing = () => {


  return (
    <div>
      <section className="relative min-h-[60vh] md:min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden bg-[#0B1422]">

        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={aboutImg}
            alt="About Us"
            className="w-full h-full object-cover opacity-40"
          />
          {/* Gradient Overlay */}
          <div className="" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-8xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">

          <h1 className="
          text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold  text-white mb-6 uppercase tracking-tight">
            Our <span className="text-orange-500">Services</span>
          </h1>

          <p className=" text-base  sm:text-lg  md:text-xl  lg:text-2xl  text-gray-300  leading-relaxed  max-w-3xl mb-8">
            Driven by innovation and a passion for excellence, we transform ideas
            into digital realities. Since our inception, we've been dedicated to
            pushing the boundaries of what's possible in the tech landscape.
          </p>

          {/* Decorative Line */}
          <div className="w-16 sm:w-20 md:w-24 h-1.5 bg-orange-500 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.5)]" />

        </div>
      </section>
    </div>
  );
};

export default Digitalmarketing;