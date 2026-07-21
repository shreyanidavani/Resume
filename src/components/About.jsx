import React from 'react';
import { audio } from '../utils/audio';
import { GraduationCap, Code2, Briefcase, Award, ArrowUpRight, FileText } from 'lucide-react';
import shreyaPhoto from '../assets/profile';

const About = ({ onOpenResume }) => {
  const stats = [
    {
      label: 'CGPA',
      value: '9.40',
      icon: <GraduationCap size={20} className="text-cyber-cyan" />,
      color: 'border-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.1)]',
    },
    {
      label: 'Projects',
      value: '10+',
      icon: <Code2 size={20} className="text-cyber-purple" />,
      color: 'border-cyber-purple shadow-[0_0_15px_rgba(189,0,255,0.1)]',
    },
    {
      label: 'Internships',
      value: '1+',
      icon: <Briefcase size={20} className="text-cyber-electric" />,
      color: 'border-cyber-electric shadow-[0_0_15px_rgba(0,82,255,0.1)]',
    },
    {
      label: 'Hackathons',
      value: '5+',
      icon: <Award size={20} className="text-cyber-pink" />,
      color: 'border-cyber-pink shadow-[0_0_15px_rgba(255,0,122,0.1)]',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-cyber-dark/50">
      {/* Background glow node */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-[90%] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-cyan font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_01: ACADEMICS & BIO
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-electric">ME</span>
            <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-cyan to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Dashboard */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl flex items-center justify-center">
              {/* Spinning tech accent rings */}
              <div 
                className="absolute inset-0 rounded-full border-2 border-dashed border-cyber-cyan/20 animate-spin" 
                style={{ animationDuration: '20s' }}
              />
              <div 
                className="absolute inset-4 rounded-full border border-dashed border-cyber-purple/35 animate-spin" 
                style={{ animationDuration: '12s', animationDirection: 'reverse' }}
              />
              
              {/* Centered Image Frame */}
              <div className="w-48 h-48 md:w-60 md:h-60 rounded-full border border-white/10 glass-panel p-2 shadow-2xl z-10 flex items-center justify-center overflow-hidden">
                <div 
                  className="w-full h-full rounded-full bg-cover bg-center border border-cyber-cyan/30 transform hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: `url('${shreyaPhoto}')`
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Interactive Stats Cards */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                Bridging Theory and Innovation
              </h3>
              <p className="text-gray-400 font-outfit text-sm md:text-base leading-relaxed">
                Motivated and detail-oriented Information Science student with a strong foundation in Java and Data Structures. 
                Passionate about web development and building user-friendly applications. Eager to learn, contribute, and grow in a challenging environment.
              </p>
              <p className="text-gray-400 font-outfit text-sm md:text-base leading-relaxed">
                I enjoy resolving algorithmic bottlenecks and developing high-fidelity user interfaces. My academic path is focused on software craftsmanship and building production-ready architectures.
              </p>
            </div>

            {/* Grid of Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  onMouseEnter={() => audio.playHover()}
                  className={`glass-panel border p-4 rounded-xl flex flex-col justify-between items-start space-y-4 hover:border-white/20 transition-all duration-300 hover:scale-[1.03] ${stat.color}`}
                >
                  <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-extrabold font-orbitron text-white">
                      {stat.value}
                    </div>
                    <div className="text-[10px] md:text-xs font-space text-gray-500 tracking-wider uppercase font-semibold mt-1">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div className="pt-4 flex flex-wrap gap-6 items-center">
              <button
                onClick={() => {
                  audio.playClick();
                  if (onOpenResume) onOpenResume();
                }}
                onMouseEnter={() => audio.playHover()}
                className="px-5 py-2.5 bg-cyber-cyan/15 border border-cyber-cyan text-cyber-cyan rounded-md font-mono text-xs font-bold tracking-wider hover:bg-cyber-cyan hover:text-black hover:shadow-[0_0_15px_#00f0ff] transition-all flex items-center gap-2"
              >
                <FileText size={14} /> VIEW FULL RESUME PDF
              </button>

              <a
                href="#education"
                onMouseEnter={() => audio.playHover()}
                onClick={(e) => {
                  audio.playClick();
                  document.querySelector('#education').scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-cyber-cyan font-mono text-xs tracking-wider group hover:text-white transition-colors duration-300"
              >
                <span>ACADEMIC TIMELINE</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
