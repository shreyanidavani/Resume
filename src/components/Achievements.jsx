import React from 'react';
import { audio } from '../utils/audio';
import { Trophy, Code, Award, Target, ExternalLink } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: 'Coding Contests',
      description: 'Maintained active ratings in competitive programming, solving 150+ problems in Java & DSA.',
      metrics: '150+ Solved',
      icon: <Code size={20} className="text-cyber-cyan" />,
      color: 'border-cyber-cyan/30 text-cyber-cyan shadow-[0_0_12px_rgba(0,240,255,0.05)]'
    },
    {
      title: 'Hackathon Contributor',
      description: 'Co-developed prototype solutions for health-tech and smart assistant modules under tight timelines.',
      metrics: 'Top Competitor',
      icon: <Trophy size={20} className="text-cyber-purple" />,
      color: 'border-cyber-purple/30 text-cyber-purple shadow-[0_0_12px_rgba(189,0,255,0.05)]'
    },
    {
      title: 'Academic Honors',
      description: 'Consistently secured top honors in Department of Information Science with a 9.40 cumulative CGPA.',
      metrics: 'CGPA: 9.40',
      icon: <Award size={20} className="text-cyber-pink" />,
      color: 'border-cyber-pink/30 text-cyber-pink shadow-[0_0_12px_rgba(255,0,122,0.05)]'
    },
    {
      title: 'Problem Solving Badge',
      description: 'Earned multiple badges for consistency and mastery of core concepts in Data Structures and Algorithms.',
      metrics: 'Silver Badge',
      icon: <Target size={20} className="text-cyber-electric" />,
      color: 'border-cyber-electric/30 text-cyber-electric shadow-[0_0_12px_rgba(0,82,255,0.05)]'
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-cyber-dark">
      {/* Background glow circle */}
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyber-pink/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl w-[90%] mx-auto relative z-10 font-outfit">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-purple font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_06: RECOGNITIONS & BADGES
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            ACHIEVEMENTS <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-purple to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Card Deck Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => audio.playHover()}
              className={`glass-panel border p-6 rounded-2xl flex flex-col justify-between items-start space-y-6 hover:scale-[1.03] hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300 ${item.color}`}
            >
              {/* Header Icon */}
              <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                {item.icon}
              </div>

              {/* Body Content */}
              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-white tracking-wide">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed font-outfit">
                  {item.description}
                </p>
              </div>

              {/* Card Footer Metric Label */}
              <div className="w-full pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono tracking-widest uppercase font-semibold text-gray-500">
                <span>METRIC_STATUS</span>
                <span className="text-white">{item.metrics}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
