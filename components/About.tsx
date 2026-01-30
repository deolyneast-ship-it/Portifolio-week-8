
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-32">
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        {/* Left Side: Visual Asset Concept */}
        <div className="w-full lg:w-1/2 relative group">
          <div className="absolute -inset-4 bg-[#B19CD9]/10 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] bg-black border border-white/10 group-hover:border-[#B19CD9]/30 transition-all duration-500">
            {/* Image Placeholder mimicking high-end lilac 3D glass geometries */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-black to-[#1a1122]"></div>
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000" 
              alt="Cyber Lavender Abstract" 
              className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000"
            />
            <div className="absolute inset-0 flex items-center justify-center p-12">
               <div className="border border-[#B19CD9]/20 p-8 rounded-full backdrop-blur-sm">
                  <div className="w-32 h-32 border-4 border-[#B19CD9]/40 rounded-full animate-spin-slow"></div>
               </div>
            </div>
          </div>
        </div>

        {/* Right Side: Bio */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl md:text-6xl font-bold mb-10 tracking-tight leading-none">
            Architect of <br /> <span className="text-[#B19CD9]">Intelligent</span> Interfaces
          </h2>
          
          <div className="space-y-8 text-gray-400 leading-relaxed text-lg font-light">
            <p>
              Deolyn Taylon East is a 21-year-old developer and creative technologist based in Johannesburg, Gauteng. Her professional evolution began at the <span className="text-white font-medium">St Barnabas School of Specialization</span>, where she first discovered her passion for digital systems. She furthered her technical mastery through an <span className="text-white font-medium">IT Software Specialist</span> certification at Boston City Campus and is currently an elite candidate at the <span className="text-white font-medium">FNB App Academy (2025)</span>.
            </p>
            <p>
              With a background spanning <span className="text-white font-medium">IT Support at Capaciti</span> to diverse administrative leadership, she brings a unique, dependable perspective as a woman in tech. Her mission is to merge her deep understanding of data systems with an uncompromising eye for UI/UX aesthetics. Whether she is orchestrating complex AI flows or prototyping high-fidelity brand systems, she remains committed to delivering innovative, human-centric solutions that define the "Deep Space Lilac" aesthetic.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-8">
            <div>
              <p className="text-[#B19CD9] text-xs font-bold uppercase tracking-widest mb-2">Location</p>
              <p className="text-white font-medium">Johannesburg, ZA</p>
            </div>
            <div>
              <p className="text-[#B19CD9] text-xs font-bold uppercase tracking-widest mb-2">Current Focus</p>
              <p className="text-white font-medium">AI & App Architecture</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Horizontal Education/Experience Timeline */}
      <div className="mt-40">
        <div className="flex items-center gap-6 mb-16">
          <h3 className="text-2xl font-bold whitespace-nowrap">Career Timeline</h3>
          <div className="h-px bg-white/10 w-full"></div>
        </div>
        
        <div className="relative">
          {/* Vertical Line for Mobile, Horizontal for Desktop */}
          <div className="hidden md:block absolute top-0 left-0 w-full h-px bg-gradient-to-r from-[#B19CD9]/50 via-white/10 to-transparent"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-12">
            {[
              { label: 'Matric', place: 'St Barnabas School', year: 'Foundations' },
              { label: 'IT Specialist', place: 'Boston City Campus', year: '2023' },
              { label: 'IT Support', place: 'Capaciti', year: '2024' },
              { label: 'App Academy', place: 'FNB / AI Dev', year: '2025' }
            ].map((item, i) => (
              <div key={i} className="group cursor-default">
                <div className="mb-4 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#B19CD9] group-hover:scale-150 transition-transform"></div>
                  <span className="text-[#B19CD9] text-xs font-bold tracking-widest">{item.year}</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-1 group-hover:translate-x-1 transition-transform">{item.label}</h4>
                <p className="text-gray-500 text-sm">{item.place}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
