
import React from 'react';

interface Project {
  title: string;
  tagline: string;
  description: string;
  link: string;
  image: string;
  tags: string[];
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "Flowise AI Chatbot",
      tagline: "The 'Intelligence' Piece",
      description: "A sophisticated AI orchestration engine that streamlines complex conversation flows using LLMs and visual nodes.",
      link: "https://cloud.flowiseai.com/chatbot/4d3e60d1-f87d-4252-86a6-16a35b2b8016",
      image: "https://picsum.photos/id/180/800/600",
      tags: ["AI", "Flowise", "LLMs"]
    },
    {
      title: "Sentiment Compass",
      tagline: "The 'Data' Piece",
      description: "An analytical tool designed to navigate human emotions through data visualization and natural language processing.",
      link: "https://sentiment-compass-oulu.vercel.app/",
      image: "https://picsum.photos/id/201/800/600",
      tags: ["React", "NLP", "Vercel"]
    },
    {
      title: "Whale Jet / DermaScan",
      tagline: "The 'Design' Piece",
      description: "A high-fidelity Figma prototype showcasing premium branding and intuitive user journeys for medical imaging.",
      link: "https://whale-jet-96625023.figma.site/",
      image: "https://picsum.photos/id/2/800/600",
      tags: ["UI/UX", "Figma", "Branding"]
    }
  ];

  return (
    <section id="projects" className="scroll-mt-32">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">Featured Projects</h2>
        <div className="h-px bg-[#B19CD9]/30 flex-grow ml-8 hidden md:block"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div 
            key={idx}
            className="group relative bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-[#B19CD9]/50 lilac-glow-hover"
          >
            <div className="aspect-video overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
              />
            </div>
            
            <div className="p-8">
              <div className="flex gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-[#B19CD9]">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-[#B19CD9] transition-colors">
                {project.title}
              </h3>
              <p className="text-[#B19CD9] text-xs font-semibold mb-4 uppercase tracking-tighter">
                {project.tagline}
              </p>
              <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                {project.description}
              </p>
              
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-white font-semibold hover:text-[#B19CD9] transition-colors"
              >
                Launch Project 
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
