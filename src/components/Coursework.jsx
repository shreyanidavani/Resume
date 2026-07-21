import React from 'react';
import { audio } from '../utils/audio';
import { BookOpen, Check } from 'lucide-react';

const Coursework = () => {
  const subjects = [
    { name: 'Data Structures & Algorithms', code: 'ISE-402', desc: 'Complexities, Trees, Graphs, Sorting algorithms, dynamic programming.' },
    { name: 'Object-Oriented Programming (Java)', code: 'ISE-304', desc: 'Encapsulation, Polymorphism, Inheritance, Exception handling, Multi-threading.' },
    { name: 'Database Management Systems', code: 'ISE-501', desc: 'Relational schemas, SQL queries, normalization, transaction isolation.' },
    { name: 'Operating Systems', code: 'ISE-405', desc: 'Process scheduling, virtual memory, concurrency, deadlock resolution.' },
    { name: 'Computer Networks', code: 'ISE-503', desc: 'OSI Model layers, TCP/UDP protocols, routing algorithms, socket communication.' },
    { name: 'Web Technologies', code: 'ISE-406', desc: 'HTML5 Semantic markup, responsive CSS layout architectures, Javascript runtime DOM.' }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-cyber-dark/50 grid-bg">
      <div className="max-w-5xl w-[90%] mx-auto relative z-10 font-outfit">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-cyan font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_07: CURRICULUM ARCHITECTURE
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            COURSEWORK <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-cyan to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Subjects Card Deck Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subj, idx) => (
            <div
              key={idx}
              onMouseEnter={() => audio.playHover()}
              className="glass-panel border border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-cyber-cyan/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.05)] transition-all duration-300 group"
            >
              <div className="space-y-4">
                {/* Header status bar */}
                <div className="flex justify-between items-center text-[9px] font-mono text-gray-500">
                  <span className="flex items-center gap-1"><BookOpen size={10} className="text-cyber-cyan" /> {subj.code}</span>
                  <span className="text-cyber-cyan font-bold">[COMPLETED]</span>
                </div>
                
                {/* Title */}
                <h3 className="text-base font-extrabold text-white tracking-wide group-hover:text-cyber-cyan transition-colors duration-300">
                  {subj.name}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed font-outfit">
                  {subj.desc}
                </p>
              </div>

              {/* Verified tag */}
              <div className="pt-4 mt-4 border-t border-white/5 flex items-center gap-1.5 text-[8px] font-mono text-cyber-cyan tracking-wider uppercase font-semibold">
                <Check size={10} /> SYLLABUS ALIGNED
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Coursework;
