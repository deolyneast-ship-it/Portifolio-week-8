
import React from 'react';

const Skills: React.FC = () => {
  const categories = [
    {
      title: "AI & Intelligence",
      skills: ["Flowise", "LangChain", "Prompt Engineering", "OpenAI API", "Vector Stores"],
      icon: (
        <svg className="w-6 h-6 text-[#B19CD9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Design Systems",
      skills: ["Figma", "High-Fidelity Prototyping", "Design Thinking", "Branding"],
      icon: (
        <svg className="w-6 h-6 text-[#B19CD9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      )
    }
  ];

  return (
    <section id="skills">
      <div className="mb-16">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">Technical <br /> <span className="text-[#B19CD9]">Proficiencies</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 grid-rows-auto md:grid-rows-2 gap-4 h-auto md:h-[650px]">
        {/* Box 1: AI (Big) */}
        <div className="md:col-span-3 md:row-span-2 bg-[#050505] border border-white/5 rounded-3xl p-10 flex flex-col justify-between group hover:border-[#B19CD9]/30 transition-all duration-500">
          <div>
            <div className="w-14 h-14 bg-[#B19CD9]/5 border border-[#B19CD9]/20 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#B19CD9]/10 transition-all">
              {categories[0].icon}
            </div>
            <h3 className="text-3xl font-bold mb-4 tracking-tight">AI Orchestration</h3>
            <p className="text-gray-500 max-w-sm mb-8 font-light text-lg">
              Specializing in the deployment of Large Language Models and building automated agentic workflows.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories[0].skills.map(s => (
              <span key={s} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-gray-400 group-hover:text-white transition-colors">{s}</span>
            ))}
          </div>
        </div>

        {/* Box 2: Frontend (Wide) */}
        <div className="md:col-span-3 bg-[#050505] border border-white/5 rounded-3xl p-10 group hover:border-[#B19CD9]/30 transition-all duration-500">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-12 h-12 bg-[#B19CD9]/5 border border-[#B19CD9]/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-[#B19CD9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold tracking-tight">Software Engineering</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Tailwind', 'Vercel', 'PostgreSQL'].map(s => (
              <span key={s} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-gray-500 group-hover:text-white">{s}</span>
            ))}
          </div>
        </div>

        {/* Box 3: Design (Small) */}
        <div className="md:col-span-2 bg-[#050505] border border-white/5 rounded-3xl p-8 group hover:border-[#B19CD9]/30 transition-all duration-500">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-[#B19CD9]/5 border border-[#B19CD9]/20 rounded-xl flex items-center justify-center">
              {categories[1].icon}
            </div>
            <h3 className="text-xl font-bold">Creative</h3>
          </div>
          <div className="space-y-2">
             {categories[1].skills.slice(0, 3).map(s => (
               <div key={s} className="flex items-center gap-2 text-sm text-gray-500">
                  <div className="w-1 h-1 bg-[#B19CD9] rounded-full"></div>
                  {s}
               </div>
             ))}
          </div>
        </div>

        {/* Box 4: Human (Small) */}
        <div className="md:col-span-1 bg-[#B19CD9] rounded-3xl p-8 flex flex-col justify-center items-center text-black group transition-all duration-500 hover:scale-[1.02]">
           <div className="text-center">
              <span className="block text-3xl font-black leading-none mb-1">100%</span>
              <span className="text-[10px] uppercase font-bold tracking-widest opacity-70">Dedication</span>
           </div>
           <div className="mt-4 pt-4 border-t border-black/10 text-center">
              <p className="text-[10px] font-bold uppercase tracking-tight">Critical <br /> Problem <br /> Solver</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
