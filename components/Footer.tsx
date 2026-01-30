
import React, { useState } from 'react';

const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = "deolyneast@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="bg-[#000000] border-t border-white/5 py-32 relative overflow-hidden">
      {/* Lilac Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#B19CD9]/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-[#B19CD9]/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-12">
             <span className="text-sm font-bold tracking-[0.3em] text-[#B19CD9] uppercase">Connect</span>
          </div>
          
          <h2 className="text-5xl md:text-8xl font-extrabold mb-12 tracking-tight leading-none">
            Let's build the <br /> <span className="bg-gradient-to-r from-white to-[#B19CD9] bg-clip-text text-transparent italic">future</span> together.
          </h2>
          
          <div className="flex flex-wrap justify-center gap-8 mb-24">
            <button 
              onClick={copyEmail}
              className="group flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-4 group-hover:border-[#B19CD9] group-hover:bg-[#B19CD9]/5 transition-all duration-500">
                <svg className="w-8 h-8 text-gray-400 group-hover:text-[#B19CD9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 group-hover:text-white transition-colors">Email</span>
              <span className="text-white text-sm font-medium">{copied ? 'Copied!' : email}</span>
            </button>

            <a 
              href="https://www.linkedin.com/in/deolyn-east-471794297/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-4 group-hover:border-[#B19CD9] group-hover:bg-[#B19CD9]/5 transition-all duration-500">
                <svg className="w-8 h-8 text-gray-400 group-hover:text-[#B19CD9]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <span className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 group-hover:text-white transition-colors">LinkedIn</span>
              <span className="text-white text-sm font-medium">Deolyn East</span>
            </a>

            <a 
              href="https://github.com/deolyneast-ship-it/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-4 group-hover:border-[#B19CD9] group-hover:bg-[#B19CD9]/5 transition-all duration-500">
                <svg className="w-8 h-8 text-gray-400 group-hover:text-[#B19CD9]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </div>
              <span className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1 group-hover:text-white transition-colors">GitHub</span>
              <span className="text-white text-sm font-medium">@deolyneast-ship-it</span>
            </a>
          </div>

          <div className="flex flex-col items-center gap-4">
             <div className="text-[10px] text-[#B19CD9] opacity-50 uppercase tracking-[0.5em] font-bold">Johannesburg &bull; Gauteng</div>
             <div className="text-gray-600 text-[10px] font-medium uppercase tracking-widest">
               Designed & Developed by Deolyn East &copy; 2026
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
