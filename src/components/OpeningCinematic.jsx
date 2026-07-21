import React, { useEffect, useRef, useState } from 'react';
import { audio } from '../utils/audio';
import { Sparkles, Terminal, Volume2, VolumeX, ShieldAlert } from 'lucide-react';

const OpeningCinematic = ({ onComplete }) => {
  const canvasRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [stage, setStage] = useState('loading'); // loading, reveal, resume, sync, done
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Starfield Canvas Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.color = Math.random() > 0.5 ? '#00f0ff' : '#bd00ff';
        this.opacity = Math.random() * 0.5 + 0.2;
        this.fadeDirection = Math.random() > 0.5 ? 0.005 : -0.005;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around screen
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Fade pulse
        this.opacity += this.fadeDirection;
        if (this.opacity >= 0.8) this.fadeDirection = -0.005;
        if (this.opacity <= 0.1) this.fadeDirection = 0.005;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const particles = Array.from({ length: 90 }, () => new Particle());

    const animate = () => {
      ctx.fillStyle = '#08080a';
      ctx.fillRect(0, 0, width, height);

      // Soft center glowing auroras
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        50,
        width / 2,
        height / 2,
        width * 0.7
      );
      gradient.addColorStop(0, 'rgba(15, 12, 40, 0.4)');
      gradient.addColorStop(0.5, 'rgba(8, 8, 10, 0.8)');
      gradient.addColorStop(1, '#08080a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Loading progress simulator
  useEffect(() => {
    if (stage !== 'loading') return;
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStage('reveal');
          return 100;
        }
        // Accelerate loading as it gets near completion
        const inc = prev > 80 ? 4 : Math.floor(Math.random() * 7) + 2;
        return Math.min(prev + inc, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [stage]);

  const toggleSound = () => {
    const newSoundState = !soundEnabled;
    setSoundEnabled(newSoundState);
    audio.setMute(!newSoundState);
    if (newSoundState) {
      audio.startAmbient();
      audio.playClick();
    } else {
      audio.stopAmbient();
    }
  };

  const handleRevealClick = () => {
    audio.playClick();
    setStage('resume');
  };

  const startHologramSync = () => {
    audio.playClick();
    setStage('sync');
    
    // Simulate digital transformation sequence
    setTimeout(() => {
      audio.playClick();
      setStage('done');
      setTimeout(() => {
        onComplete();
      }, 800);
    }, 3500); // Time for the scan animation
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-cyber-dark select-none flex items-center justify-center font-orbitron">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Futuristic Scanline Effect */}
      <div className="hologram-overlay absolute inset-0 pointer-events-none" />

      {/* Audio Controls */}
      <button
        onClick={toggleSound}
        className="absolute top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 border border-cyber-cyan/30 rounded-full glass-panel text-cyber-cyan text-sm tracking-wider hover:border-cyber-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300"
      >
        {soundEnabled ? <Volume2 size={16} className="animate-pulse" /> : <VolumeX size={16} />}
        {soundEnabled ? 'AUDIO: ONLINE' : 'AUDIO: OFFLINE'}
      </button>

      {/* STAGE 1: LOADING PROGRESS */}
      {stage === 'loading' && (
        <div className="flex flex-col items-center max-w-md px-6 text-center z-10">
          <Terminal size={40} className="text-cyber-cyan mb-4 animate-bounce" />
          <h2 className="text-xl md:text-2xl text-white tracking-[0.25em] font-bold mb-6">
            BOOTING PORTFOLIO.SYS
          </h2>
          {/* Neon Loading Line */}
          <div className="w-64 h-1.5 bg-gray-900 rounded-full overflow-hidden border border-cyber-cyan/20 mb-3 relative">
            <div
              className="h-full bg-gradient-to-r from-cyber-electric to-cyber-cyan rounded-full transition-all duration-200 shadow-[0_0_8px_#00f0ff]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="text-cyber-cyan font-mono text-sm tracking-widest">{percent}% LOADED</div>
        </div>
      )}

      {/* STAGE 2: NAME REVEAL */}
      {stage === 'reveal' && (
        <div className="flex flex-col items-center text-center z-10 px-6 animate-fade-in">
          <h1 className="text-4xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyber-cyan tracking-[0.15em] mb-4 drop-shadow-[0_0_30px_rgba(0,240,255,0.2)]">
            SHREYA NIDAVANI
          </h1>
          <p className="text-cyber-purple font-space text-sm md:text-base tracking-[0.3em] uppercase mb-10 max-w-lg">
            Information Science Engineer & Developer
          </p>
          <button
            onClick={handleRevealClick}
            className="px-8 py-3 bg-transparent text-white border border-cyber-cyan rounded-md tracking-[0.2em] font-semibold hover:bg-cyber-cyan/15 hover:shadow-[0_0_25px_rgba(0,240,255,0.35)] transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            INITIALIZE DIGITAL PORTFOLIO
          </button>
        </div>
      )}

      {/* STAGE 3 & 4: PAPER RESUME TO HOLOGRAPHIC PORTFOLIO TRANSFORMATION */}
      {(stage === 'resume' || stage === 'sync' || stage === 'done') && (
        <div className="flex flex-col items-center z-10 max-w-4xl px-4 text-center w-full">
          
          <div className="mb-6 font-space text-sm tracking-widest text-cyber-cyan uppercase">
            {stage === 'resume' ? 'Traditional Asset Detected' : stage === 'sync' ? 'Synchronizing digital nodes...' : 'Sync Complete.'}
          </div>

          <div className="relative w-80 h-[420px] md:w-[350px] md:h-[480px] perspective-1000 mb-10">
            {/* Hologram Scanner Bar */}
            {stage === 'sync' && (
              <div className="scanner-line absolute left-0 w-full" />
            )}

            {/* Resume Container */}
            <div
              className={`w-full h-full relative transition-all duration-1000 transform-style-3d ${
                stage === 'sync' ? 'animate-pulse scale-95 rotate-3' : ''
              } ${stage === 'done' ? 'scale-110 opacity-0 duration-700' : ''}`}
            >
              {/* Front Side: Traditional Paper Resume */}
              <div
                className={`absolute inset-0 bg-white text-gray-800 p-6 rounded-md shadow-2xl flex flex-col justify-between text-left transition-all duration-1000 backface-hidden ${
                  stage !== 'resume' ? 'opacity-10 scale-90 border-cyber-purple border-2' : ''
                }`}
              >
                <div>
                  <div className="border-b border-gray-400 pb-2 mb-3">
                    <h3 className="font-sans font-bold text-lg text-gray-900 tracking-wide">SHREYA NIDAVANI</h3>
                    <p className="text-xs text-gray-600 font-mono">shreyanidavani203@gmail.com | Belagavi</p>
                  </div>
                  <div className="mb-3">
                    <h4 className="text-xs font-bold text-gray-700 tracking-wider uppercase border-b border-gray-200">Education</h4>
                    <p className="text-[10px] font-semibold text-gray-800 mt-1">KLS Gogte Institute of Technology</p>
                    <p className="text-[9px] text-gray-600">B.E. Information Science (CGPA: 9.40)</p>
                  </div>
                  <div className="mb-3">
                    <h4 className="text-xs font-bold text-gray-700 tracking-wider uppercase border-b border-gray-200">Skills</h4>
                    <p className="text-[9px] text-gray-600 font-mono">Java, DSA, HTML, CSS, JavaScript, MySQL, Git</p>
                  </div>
                  <div className="mb-3">
                    <h4 className="text-xs font-bold text-gray-700 tracking-wider uppercase border-b border-gray-200">Projects</h4>
                    <p className="text-[10px] font-semibold text-gray-800 mt-1">Recipe Management System</p>
                    <p className="text-[9px] text-gray-600">Full CRUD operations, user auth, recipe dashboard.</p>
                  </div>
                </div>
                <div className="text-[8px] text-gray-400 border-t border-gray-200 pt-2 text-center font-mono">
                  RESUME_V1.PDF - TRADITIONAL PRINT COPY
                </div>
              </div>

              {/* Holographic Tablet Screen backing the transformation */}
              {stage !== 'resume' && (
                <div
                  className="absolute inset-0 bg-cyber-cardDark border border-cyber-cyan/50 text-cyber-cyan p-6 rounded-lg flex flex-col justify-between text-left shadow-[0_0_35px_rgba(0,240,255,0.15)] backdrop-blur-xl animate-fade-in pointer-events-none"
                  style={{
                    boxShadow: '0 0 30px rgba(0, 240, 255, 0.2), inset 0 0 20px rgba(0, 240, 255, 0.1)',
                  }}
                >
                  <div className="flex items-center justify-between border-b border-cyber-cyan/30 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Terminal size={14} className="animate-pulse" />
                      <span className="text-[10px] font-mono tracking-widest text-white">PORTFOLIO.OS v2.0</span>
                    </div>
                    <div className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-ping" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center space-y-4">
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono text-white/50">SYSTEM SYNCHRONIZATION:</div>
                      <div className="text-sm font-bold text-white tracking-widest">SHREYA_NIDAVANI.JSON</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono text-white/50">INTEGRITY CHECK:</div>
                      <div className="text-xs text-cyber-pink tracking-widest font-bold font-mono">9.40 CGPA VERIFIED</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono text-white/50">CORE MODULES INSTANTIATED:</div>
                      <div className="grid grid-cols-2 gap-1 text-[8px] font-mono">
                        <div>[✓] JAVA_CORE</div>
                        <div>[✓] WEB_DEV</div>
                        <div>[✓] DSA_ENGINE</div>
                        <div>[✓] CHATBOT_AI</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-[9px] font-mono text-cyber-purple border-t border-cyber-cyan/20 pt-2 flex justify-between items-center">
                    <span>STATUS: INJECTING UI</span>
                    <span className="animate-pulse">LOAD_SYS...</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Trigger Button */}
          {stage === 'resume' && (
            <button
              onClick={startHologramSync}
              className="px-8 py-3 bg-gradient-to-r from-cyber-electric via-cyber-purple to-cyber-cyan text-white rounded-md tracking-widest font-semibold hover:shadow-[0_0_30px_rgba(189,0,255,0.4)] transition-all duration-300 transform hover:scale-105 active:scale-95 animate-pulse"
            >
              INITIATE HOLOGRAM CONVERSION
            </button>
          )}

          {stage === 'sync' && (
            <div className="flex flex-col items-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-cyber-cyan">
                <Sparkles className="animate-spin" size={18} />
                <span className="font-mono tracking-widest text-sm font-semibold animate-pulse">
                  DEFRAGMENTING & CONVERTING PAPERS...
                </span>
              </div>
              <p className="text-xs text-gray-500 font-space font-mono max-w-sm leading-relaxed">
                Loading GSAP modules, Three.js coordinates, and initializing floating particle environments.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OpeningCinematic;
