import React, { useState } from 'react';
import { audio } from '../utils/audio';
import { Terminal, Database, Code, Sliders } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { name: 'All', icon: <Sliders size={14} /> },
    { name: 'Languages & Algorithms', icon: <Terminal size={14} /> },
    { name: 'Web Development', icon: <Code size={14} /> },
    { name: 'Databases & Tools', icon: <Database size={14} /> },
  ];

  const skillsData = [
    { name: 'Java', level: 90, category: 'Languages & Algorithms', percentColor: 'text-cyber-cyan', strokeColor: '#00f0ff' },
    { name: 'DSA', level: 85, category: 'Languages & Algorithms', percentColor: 'text-cyber-cyan', strokeColor: '#00f0ff' },
    
    { name: 'HTML5', level: 95, category: 'Web Development', percentColor: 'text-cyber-purple', strokeColor: '#bd00ff' },
    { name: 'CSS3', level: 90, category: 'Web Development', percentColor: 'text-cyber-purple', strokeColor: '#bd00ff' },
    { name: 'JavaScript', level: 85, category: 'Web Development', percentColor: 'text-cyber-purple', strokeColor: '#bd00ff' },
    
    { name: 'MySQL', level: 80, category: 'Databases & Tools', percentColor: 'text-cyber-pink', strokeColor: '#ff007a' },
    { name: 'Git', level: 85, category: 'Databases & Tools', percentColor: 'text-cyber-pink', strokeColor: '#ff007a' },
    { name: 'GitHub', level: 90, category: 'Databases & Tools', percentColor: 'text-cyber-pink', strokeColor: '#ff007a' },
    { name: 'VS Code', level: 90, category: 'Databases & Tools', percentColor: 'text-cyber-pink', strokeColor: '#ff007a' },
  ];

  const filteredSkills = activeCategory === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeCategory);

  const handleCategoryClick = (categoryName) => {
    audio.playClick();
    setActiveCategory(categoryName);
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-cyber-dark/50 grid-bg">
      {/* Background neon ambient light */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl w-[90%] mx-auto relative z-10 font-outfit">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-cyan font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_03: TECHNICAL CAPABILITIES
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            TECH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">STACK</span>
            <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-cyan to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex flex-wrap items-center gap-3 mb-12 font-space">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => handleCategoryClick(cat.name)}
              onMouseEnter={() => audio.playHover()}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs md:text-sm tracking-wider font-semibold transition-all duration-300 ${
                activeCategory === cat.name
                  ? 'bg-cyber-cyan/15 border-cyber-cyan text-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                  : 'bg-cyber-cardDark border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            // Circular SVG calculations
            const radius = 35;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = circumference - (skill.level / 100) * circumference;

            return (
              <div
                key={index}
                onMouseEnter={() => audio.playHover()}
                className="glass-panel border border-white/5 rounded-2xl p-6 flex items-center justify-between gap-6 hover:border-white/10 hover:shadow-[0_4px_30px_rgba(0,240,255,0.03)] hover:scale-[1.02] transition-all duration-300"
              >
                {/* Left: Skill name & progress bar */}
                <div className="flex-1 space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">
                      {skill.category}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Horizontal visual progress track */}
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                    <div 
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${skill.level}%`,
                        backgroundColor: skill.strokeColor,
                        boxShadow: `0 0 8px ${skill.strokeColor}`
                      }}
                    />
                  </div>
                </div>

                {/* Right: Circular Progress Dial */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    {/* Background Dial Track */}
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      className="stroke-white/5 fill-transparent"
                      strokeWidth="4"
                    />
                    {/* Foreground Glowing Value */}
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      className="fill-transparent transition-all duration-1000"
                      strokeWidth="4"
                      stroke={skill.strokeColor}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      style={{
                        filter: `drop-shadow(0 0 5px ${skill.strokeColor})`
                      }}
                    />
                  </svg>
                  {/* Percentage text overlay */}
                  <div className="absolute text-sm font-extrabold font-orbitron text-white">
                    {skill.level}%
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
