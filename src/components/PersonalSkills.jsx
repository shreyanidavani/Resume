import React from 'react';
import { motion } from 'framer-motion';
import { audio } from '../utils/audio';
import { BrainCircuit, Compass, Users2, Timer, Lightbulb } from 'lucide-react';

const PersonalSkills = () => {
  const personalSkills = [
    {
      name: 'Problem Solving',
      desc: 'Approaching computational limitations systematically with clean algorithms.',
      icon: <BrainCircuit size={22} className="text-cyber-cyan" />,
      color: 'hover:border-cyber-cyan/40 hover:shadow-[0_0_15px_rgba(0,240,255,0.08)]'
    },
    {
      name: 'Logical Thinking',
      desc: 'Decoupling application layers to build scalable and highly testable modules.',
      icon: <Compass size={22} className="text-cyber-purple" />,
      color: 'hover:border-cyber-purple/40 hover:shadow-[0_0_15px_rgba(189,0,255,0.08)]'
    },
    {
      name: 'Team Collaboration',
      desc: 'Integrating with Git branch pipelines and participating in sprint reviews.',
      icon: <Users2 size={22} className="text-cyber-pink" />,
      color: 'hover:border-cyber-pink/40 hover:shadow-[0_0_15px_rgba(255,0,122,0.08)]'
    },
    {
      name: 'Time Management',
      desc: 'Balancing academic milestones with software coding sprints and hackathons.',
      icon: <Timer size={22} className="text-cyber-electric" />,
      color: 'hover:border-cyber-electric/40 hover:shadow-[0_0_15px_rgba(0,82,255,0.08)]'
    },
    {
      name: 'Quick Learner',
      desc: 'Acquiring proficiency in modern frameworks (React/Vite) and AI tools.',
      icon: <Lightbulb size={22} className="text-cyber-cyan" />,
      color: 'hover:border-cyber-cyan/40 hover:shadow-[0_0_15px_rgba(0,240,255,0.08)]'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 12 } }
  };

  return (
    <section className="py-24 relative overflow-hidden bg-cyber-dark">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl w-[90%] mx-auto relative z-10 font-outfit">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-purple font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_08: PROFESSIONAL TRAITS
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            SOFT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple to-cyber-pink">SKILLS</span>
            <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-purple to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Flex layout cards with Framer Motion stagger */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {personalSkills.map((trait, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              onMouseEnter={() => audio.playHover()}
              className={`glass-panel border border-white/5 p-6 rounded-2xl flex flex-col justify-between items-start space-y-6 transition-all duration-300 cursor-pointer ${trait.color}`}
            >
              {/* Icon Container */}
              <div className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                {trait.icon}
              </div>

              {/* Title & Desc */}
              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-white tracking-wide">
                  {trait.name}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed font-outfit">
                  {trait.desc}
                </p>
              </div>

              <div className="text-[8px] font-mono text-gray-500 uppercase tracking-widest mt-4">
                TRAIT_RESOLVED
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default PersonalSkills;
