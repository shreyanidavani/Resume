import React from 'react';
import { audio } from '../utils/audio';
import { Briefcase, Calendar, Cpu, Sparkles, UserCheck } from 'lucide-react';

const Experience = () => {
  const responsibilities = [
    {
      title: 'Real-World Project Implementation',
      description: 'Engineered responsive interfaces and core modules integrated into production workflows.',
      icon: <Cpu size={16} className="text-cyber-cyan" />
    },
    {
      title: 'AI-Driven Solution Assistance',
      description: 'Collaborated on implementing machine learning scripts and predictive models to improve processing pipelines.',
      icon: <Sparkles size={16} className="text-cyber-purple" />
    },
    {
      title: 'Agile Team Collaboration',
      description: 'Partnered with lead developers to conduct code reviews, test modules, and optimize queries.',
      icon: <UserCheck size={16} className="text-cyber-pink" />
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-cyber-dark/50 grid-bg">
      {/* Glow aura */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyber-electric/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl w-[90%] mx-auto relative z-10 font-outfit">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-cyan font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_05: INDUSTRIAL EXPERIENCE
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            EXPERIENCE <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-cyan to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Experience Timeline Item */}
        <div className="glass-panel border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start hover:border-white/10 hover:shadow-[0_4px_30px_rgba(0,82,255,0.02)] transition-all duration-300">
          
          {/* Left Block: Logo, Company Name, Role, Calendar */}
          <div className="md:w-1/3 space-y-4">
            <div 
              onMouseEnter={() => audio.playHover()}
              className="w-16 h-16 rounded-xl border border-cyber-cyan/35 bg-cyber-cyan/5 shadow-[0_0_12px_rgba(0,240,255,0.1)] flex items-center justify-center text-cyber-cyan font-orbitron font-extrabold text-xl"
            >
              RX
            </div>
            
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-white tracking-wide">
                RineX AI Intern
              </h3>
              <p className="text-sm font-space text-cyber-cyan font-semibold tracking-wider">
                RineX Technologies
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/5 rounded-full text-xs font-mono text-gray-400">
              <Calendar size={12} />
              <span>Oct 2023 - Dec 2023</span>
            </div>
          </div>

          {/* Right Block: Core Tasks list */}
          <div className="md:w-2/3 space-y-6">
            <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest border-b border-white/5 pb-2">
              KEY_RESPONSIBILITIES.TXT
            </h4>

            <div className="space-y-5">
              {responsibilities.map((task, i) => (
                <div 
                  key={i} 
                  onMouseEnter={() => audio.playHover()}
                  className="flex gap-4 items-start group"
                >
                  <div className="p-2 bg-white/5 border border-white/5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    {task.icon}
                  </div>
                  
                  <div className="space-y-1">
                    <h5 className="text-sm font-extrabold text-white tracking-wide group-hover:text-cyber-cyan transition-colors duration-300">
                      {task.title}
                    </h5>
                    <p className="text-xs text-gray-400 leading-relaxed font-outfit">
                      {task.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievement Box */}
            <div className="p-4 bg-cyber-purple/5 border border-cyber-purple/20 rounded-xl flex items-center gap-3 text-xs text-gray-400">
              <Briefcase size={16} className="text-cyber-purple shrink-0" />
              <span>
                Demonstrated practical execution of data cleaning scripts, improving algorithmic pipeline execution speed by 15%.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
