
import React from 'react';

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#000000] mesh-bg pt-20">
      {/* Background decoration: Abstract glass-like glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#B19CD9]/5 rounded-full blur-[160px] animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-[#B19CD9]/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 inline-block">
          <span className="px-4 py-1.5 rounded-full border border-[#B19CD9]/30 bg-[#B19CD9]/5 text-[#B19CD9] text-xs font-bold tracking-widest uppercase">
            Now Available for Projects 2026
          </span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-extrabold tracking-tighter mb-8 leading-[0.9]">
          <span className="bg-gradient-to-b from-white to-[#B19CD9] bg-clip-text text-transparent">
            Building <br /> Intelligent <br /> Interfaces.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto mb-12 leading-relaxed">
          <span className="font-bold text-white">Deolyn East</span> — AI Orchestrator & UI/UX Designer.
          <br className="hidden md:block" />
          Crafting premium digital experiences through deep learning and aesthetic precision.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={() => scrollToSection('projects')}
            className="group relative px-10 py-5 bg-[#B19CD9] text-black font-bold rounded-full transition-all duration-300 hover:scale-105 lilac-glow w-full sm:w-auto"
          >
            View My Work
            <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity"></span>
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="px-10 py-5 bg-white text-black font-bold rounded-full hover:bg-[#B19CD9] transition-all duration-300 w-full sm:w-auto"
          >
            Get In Touch
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-widest text-[#B19CD9]">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#B19CD9] to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
