import React, { useState } from 'react';
import { audio } from '../utils/audio';
import { GraduationCap, Award, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const Education = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const educationData = [
    {
      institution: 'KLS Gogte Institute of Technology, Belagavi',
      degree: 'B.E. in Information Science and Engineering',
      duration: '2023 – 2027 (Ongoing)',
      result: 'CGPA: 9.40 / 10.0',
      details: [
        'Core coursework: Data Structures, OOP Java, Database Management, OS, Networks.',
        'Actively participating in technical hackathons and coding challenges.',
        'Maintaining a high academic rank with a focus on practical applications and software systems.'
      ],
      icon: <GraduationCap className="text-cyber-cyan" size={20} />,
      color: 'border-cyber-cyan/30 text-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.05)]'
    },
    {
      institution: 'Konnur PU College, Yellatti',
      degree: '12th Pre-University Course (PUC) - Science',
      duration: '2020 – 2022',
      result: 'Percentage: 96%',
      details: [
        'Specialization in Physics, Chemistry, Mathematics, and Computer Science.',
        'Distinction holder, securing 96% in the state board examinations.'
      ],
      icon: <Award className="text-cyber-purple" size={20} />,
      color: 'border-cyber-purple/30 text-cyber-purple shadow-[0_0_15px_rgba(189,0,255,0.05)]'
    },
    {
      institution: 'Adarsh School RMSA, Mekhali',
      degree: '10th Secondary School Leaving Certificate (SSLC)',
      duration: '2019 – 2020',
      result: 'Percentage: 94%',
      details: [
        'Completed secondary education with top honors.',
        'Secured 94% with high marks in Mathematics and Science.'
      ],
      icon: <Award className="text-cyber-pink" size={20} />,
      color: 'border-cyber-pink/30 text-cyber-pink shadow-[0_0_15px_rgba(255,0,122,0.05)]'
    }
  ];

  const handleCardToggle = (idx) => {
    audio.playClick();
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-cyber-dark">
      {/* Background glow Node */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-cyber-electric/5 blur-[150px] pointer-events-none" />

      <div className="max-w-4xl w-[90%] mx-auto relative z-10 font-outfit">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-purple font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_02: EDUCATION RECORD
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            EDUCATION <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-purple to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-cyber-purple/30 ml-4 md:ml-12 pl-6 md:pl-10 space-y-12">
          
          {educationData.map((item, idx) => (
            <div 
              key={idx}
              className="relative transition-all duration-300 group"
            >
              {/* Timeline Connector node */}
              <div 
                className={`absolute -left-[35px] md:-left-[51px] top-1 w-6 h-6 rounded-full border bg-cyber-dark z-15 flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg ${
                  idx === 0 
                    ? 'border-cyber-cyan group-hover:shadow-[0_0_12px_#00f0ff]' 
                    : idx === 1 
                      ? 'border-cyber-purple group-hover:shadow-[0_0_12px_#bd00ff]' 
                      : 'border-cyber-pink group-hover:shadow-[0_0_12px_#ff007a]'
                }`}
              >
                {item.icon}
              </div>

              {/* Glassmorphic timeline card */}
              <div 
                className={`glass-panel border rounded-2xl p-6 transition-all duration-300 hover:bg-white/[0.04] ${
                  expandedIndex === idx ? 'border-white/10' : 'hover:border-white/10'
                }`}
                style={{
                  boxShadow: expandedIndex === idx ? '0 10px 30px -10px rgba(0, 240, 255, 0.1)' : ''
                }}
              >
                {/* Header click area */}
                <div 
                  className="cursor-pointer flex items-start justify-between gap-4"
                  onClick={() => handleCardToggle(idx)}
                  onMouseEnter={() => audio.playHover()}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-wider text-cyber-cyan uppercase">
                        <Calendar size={12} /> {item.duration}
                      </span>
                      <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-mono tracking-widest font-bold bg-white/5 border ${item.color}`}>
                        {item.result}
                      </span>
                    </div>
                    
                    <h3 className="text-lg md:text-xl font-bold text-white tracking-wide group-hover:text-cyber-cyan transition-colors duration-300">
                      {item.institution}
                    </h3>
                    
                    <p className="text-gray-400 font-space text-sm">
                      {item.degree}
                    </p>
                  </div>

                  <button 
                    className="p-1 rounded-full border border-white/5 hover:bg-white/5 text-gray-500 hover:text-white transition-colors duration-300"
                  >
                    {expandedIndex === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>

                {/* Animated expandable content body */}
                <div 
                  className={`grid transition-all duration-500 overflow-hidden ${
                    expandedIndex === idx 
                      ? 'grid-rows-[1fr] opacity-100 mt-6 pt-4 border-t border-white/5' 
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="list-disc list-inside space-y-2 text-sm text-gray-400 font-outfit">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="leading-relaxed">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Education;
