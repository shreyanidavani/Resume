import React from 'react';
import { audio } from '../utils/audio';
import { ChevronUp, Cpu, Server } from 'lucide-react';

const Footer = () => {
  const handleScrollUp = (e) => {
    e.preventDefault();
    audio.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cyber-dark py-12 border-t border-white/5 relative z-10 font-outfit select-none text-gray-500">
      <div className="max-w-6xl w-[90%] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright branding */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center gap-2 font-orbitron font-extrabold text-sm tracking-wider text-white">
            <span className="text-cyber-cyan">⚡</span>
            <span>SHREYA NIDAVANI</span>
          </div>
          <p className="text-[10px] font-space tracking-wide">
            © {new Date().getFullYear()} - PORTFOLIO CORE. ALL RIGHTS RESERVED.
          </p>
        </div>

        {/* Diagnostics mock logs */}
        <div className="hidden lg:flex items-center gap-6 text-[10px] font-mono">
          <span className="flex items-center gap-1"><Cpu size={12} className="text-cyber-cyan" /> SYS_LOAD: 0.12ms</span>
          <span className="flex items-center gap-1"><Server size={12} className="text-cyber-purple" /> SERVERS: ACTIVE</span>
        </div>

        {/* Scroll back to top */}
        <button
          onClick={handleScrollUp}
          onMouseEnter={() => audio.playHover()}
          className="p-2.5 border border-white/5 rounded-full hover:border-cyber-cyan/40 hover:bg-white/5 text-gray-400 hover:text-white transition-all duration-300 shadow-[0_0_5px_rgba(0,0,0,0.5)]"
          title="Scroll Back to Top"
        >
          <ChevronUp size={16} />
        </button>

      </div>
    </footer>
  );
};

export default Footer;
