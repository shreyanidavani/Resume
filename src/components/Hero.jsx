import React, { useState, useEffect, useRef } from 'react';
import { audio } from '../utils/audio';
import { Github, Linkedin, Mail, Phone, ArrowDown, ExternalLink, FileText } from 'lucide-react';
import shreyaPhoto from '../assets/profile';

const Hero = ({ onOpenResume }) => {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const cardRef = useRef(null);

  const roles = [
    'Information Science Engineer',
    'Java Developer',
    'Frontend Developer',
    'Creative Problem Solver',
  ];

  // Typing effect loop
  useEffect(() => {
    const activeRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && charIndex === activeRole.length) {
      typingSpeed = 2000; // Pause at end of text
      setIsDeleting(true);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    const timer = setTimeout(() => {
      setTypedText(
        isDeleting
          ? activeRole.substring(0, charIndex - 1)
          : activeRole.substring(0, charIndex + 1)
      );
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  // Card mouse interaction for 3D rotate
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Normalize coordinates (-1 to 1)
    const normX = x / (rect.width / 2);
    const normY = y / (rect.height / 2);
    
    setMousePos({ x: normX, y: normY });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const handleCTAClick = (e, targetId) => {
    e.preventDefault();
    audio.playClick();
    const el = document.querySelector(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden grid-bg"
    >
      {/* Background neon ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-cyber-electric/10 blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyber-purple/10 blur-[100px] pointer-events-none animate-pulse-slow" />

      {/* Floating abstract code background snippets */}
      <div className="absolute top-1/3 left-10 text-[10px] font-mono text-white/5 opacity-20 pointer-events-none select-none hidden md:block leading-relaxed">
        {`class Solution {`} <br />
        {`  public void solve() {`} <br />
        {`    // Initializing high performance system...`} <br />
        {`    System.out.println("Shreya Nidavani Port...");`} <br />
        {`  }`} <br />
        {`}`}
      </div>
      <div className="absolute bottom-1/3 right-10 text-[10px] font-mono text-white/5 opacity-20 pointer-events-none select-none hidden md:block leading-relaxed">
        {`<div className="neon-border-cyan">`} <br />
        {`  <h1 className="cyber-glow">`} <br />
        {`    { Shreya }`} <br />
        {`  </h1>`} <br />
        {`</div>`}
      </div>

      <div className="max-w-7xl w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT: TEXT CONTENT */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 text-cyber-cyan text-xs font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
            READY_TO_DEPLOY.BIN
          </div>
          
          <div className="space-y-2">
            <h2 className="text-gray-400 font-space text-lg md:text-xl tracking-wider">Hello, I'm</h2>
            <h1 className="text-4xl md:text-7xl font-black font-orbitron text-white leading-tight tracking-wider select-none">
              SHREYA <br className="hidden md:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-electric to-cyber-purple drop-shadow-[0_0_20px_rgba(0,0,0,0.3)]">
                NIDAVANI
              </span>
            </h1>
          </div>

          {/* Typing Role */}
          <div className="h-8 md:h-10 flex items-center font-space text-lg md:text-2xl text-gray-300">
            <span className="text-cyber-cyan font-bold">{typedText}</span>
            <span className="w-1 h-6 md:h-8 bg-cyber-cyan ml-1 animate-pulse" />
          </div>

          <p className="text-gray-400 text-sm md:text-base font-outfit max-w-lg leading-relaxed">
            I am a motivated Information Science student with a strong foundation in Java, 
            Data Structures, and Modern Web Development. I build highly-interactive, responsive, and performance-optimized digital platforms.
          </p>

          {/* Floating Actions */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => {
                audio.playClick();
                if (onOpenResume) onOpenResume();
              }}
              onMouseEnter={() => audio.playHover()}
              className="px-6 py-3 bg-cyber-cyan text-black rounded-md tracking-wider font-bold hover:shadow-[0_0_20px_#00f0ff] transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm flex items-center gap-2"
            >
              <FileText size={16} /> View Resume
            </button>

            <a
              href="#projects"
              onClick={(e) => handleCTAClick(e, '#projects')}
              onMouseEnter={() => audio.playHover()}
              className="px-6 py-3 border border-cyber-cyan text-cyber-cyan rounded-md tracking-wider font-semibold hover:bg-cyber-cyan/15 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm"
            >
              Explore Projects
            </a>
            
            <a
              href="mailto:shreyanidavani203@gmail.com"
              onMouseEnter={() => audio.playHover()}
              onClick={() => audio.playClick()}
              className="px-6 py-3 bg-gradient-to-r from-cyber-electric to-cyber-purple text-white rounded-md tracking-wider font-semibold hover:shadow-[0_0_20px_rgba(189,0,255,0.4)] transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm flex items-center gap-2"
            >
              Contact Me <Mail size={16} />
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5 pt-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => audio.playHover()}
              onClick={() => audio.playClick()}
              className="text-gray-400 hover:text-cyber-cyan transition-colors duration-300 transform hover:scale-110"
              title="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/shreya-nidavani"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => audio.playHover()}
              onClick={() => audio.playClick()}
              className="text-gray-400 hover:text-cyber-cyan transition-colors duration-300 transform hover:scale-110"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:shreyanidavani203@gmail.com"
              onMouseEnter={() => audio.playHover()}
              onClick={() => audio.playClick()}
              className="text-gray-400 hover:text-cyber-cyan transition-colors duration-300 transform hover:scale-110"
              title="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="tel:6362220448"
              onMouseEnter={() => audio.playHover()}
              onClick={() => audio.playClick()}
              className="text-gray-400 hover:text-cyber-cyan transition-colors duration-300 transform hover:scale-110"
              title="Phone"
            >
              <Phone size={20} />
            </a>
          </div>
        </div>

        {/* RIGHT: 3D CARD / INTERACTIVE PROFILE PHOTO */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-72 h-96 md:w-80 md:h-[420px] rounded-2xl cursor-pointer select-none transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(1000px) rotateY(${mousePos.x * 20}deg) rotateX(${-mousePos.y * 20}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Background glowing frame */}
            <div className="absolute inset-0 rounded-2xl animated-border" />

            {/* Inner Glass Card Content */}
            <div
              className="absolute inset-[3px] rounded-2xl glass-panel p-6 flex flex-col justify-between items-center text-center overflow-hidden"
              style={{ transform: 'translateZ(30px)' }}
            >
              {/* Scanline Sweep inside photo card */}
              <div className="scanner-line absolute left-0 w-full opacity-60" />

              {/* Top Stats Label */}
              <div className="w-full flex justify-between items-center text-[10px] font-mono text-gray-500">
                <span>COORD_SYS: ONLINE</span>
                <span className="text-cyber-cyan animate-pulse">ACTIVE</span>
              </div>

              {/* Profile Photo Placeholder / Cyber Render */}
              <div className="relative w-40 h-40 rounded-full border-2 border-cyber-cyan/30 flex items-center justify-center p-1.5 group shadow-[0_0_20px_rgba(0,240,255,0.15)] bg-cyber-dark overflow-hidden">
                {/* Simulated cybernetic profile graphic */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyber-electric/20 to-cyber-purple/20 animate-spin" style={{ animationDuration: '10s' }} />
                <div 
                  className="w-full h-full rounded-full bg-cover bg-center bg-gray-900 border border-cyber-cyan/50 flex items-center justify-center z-10"
                  style={{
                    backgroundImage: `url('${shreyaPhoto}')`
                  }}
                >
                  {/* Overlay text in case image doesn't load */}
                  <span className="hidden font-orbitron font-bold text-cyber-cyan tracking-wider">SN</span>
                </div>
              </div>

              {/* Stats & Identity labels */}
              <div className="space-y-2 z-10">
                <h3 className="font-orbitron font-extrabold text-xl text-white tracking-widest">SHREYA.N</h3>
                <div className="inline-block px-3 py-1 rounded bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-[10px] font-mono tracking-widest uppercase">
                  9.40 CGPA VERIFIED
                </div>
              </div>

              {/* Card Footer details */}
              <div className="w-full text-[10px] font-mono text-gray-500 border-t border-white/5 pt-3">
                <span>YEAR: 2023 - 2027</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        onClick={(e) => handleCTAClick(e, '#about')}
        onMouseEnter={() => audio.playHover()}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-cyber-cyan transition-colors duration-300 cursor-pointer animate-bounce z-10"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">SCROLL DOWN</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
};

export default Hero;
