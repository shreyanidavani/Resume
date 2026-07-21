import React, { useState, useEffect } from 'react';
import { audio } from '../utils/audio';
import { Menu, X, Volume2, VolumeX, Sun, Moon, FileText } from 'lucide-react';

const Navbar = ({ soundEnabled, setSoundEnabled, darkMode, setDarkMode, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Terminal', href: '#terminal' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    audio.playClick();
    setMobileMenuOpen(false);
    
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSoundToggle = () => {
    audio.playClick();
    const target = !soundEnabled;
    setSoundEnabled(target);
    audio.setMute(!target);
    if (target) {
      audio.startAmbient();
    } else {
      audio.stopAmbient();
    }
  };

  const handleThemeToggle = () => {
    audio.playClick();
    setDarkMode(!darkMode);
  };

  return (
    <>
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyber-electric via-cyber-purple to-cyber-cyan z-50 transition-all duration-75 shadow-[0_0_8px_#00f0ff]" 
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-40 rounded-full transition-all duration-300 ${
          scrolled
            ? 'glass-panel py-3 px-6 border-cyber-cyan/20 shadow-[0_4px_25px_rgba(0,0,0,0.4)]'
            : 'bg-transparent py-5 px-6 border-transparent'
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            onMouseEnter={() => audio.playHover()}
            className="flex items-center gap-2 font-orbitron font-extrabold text-lg md:text-xl tracking-wider text-white select-none group"
          >
            <span className="text-cyber-cyan group-hover:text-cyber-purple transition-colors duration-300">⚡</span>
            <span>SHREYA<span className="text-cyber-cyan">.N</span></span>
          </a>

          <div className="hidden lg:flex items-center gap-7 font-space text-sm tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => audio.playHover()}
                className="text-gray-300 hover:text-cyber-cyan font-medium transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyber-cyan transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* View Resume Button */}
            <button
              onClick={() => {
                audio.playClick();
                onOpenResume();
              }}
              onMouseEnter={() => audio.playHover()}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-cyber-cyan/10 border border-cyber-cyan/30 hover:border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/20 rounded-full text-xs font-mono font-bold transition-all shadow-[0_0_10px_rgba(0,240,255,0.15)]"
            >
              <FileText size={14} />
              <span>RESUME</span>
            </button>

            <button
              onClick={handleSoundToggle}
              onMouseEnter={() => audio.playHover()}
              className="p-2 border border-cyber-cyan/20 rounded-full hover:bg-cyber-cyan/10 hover:border-cyber-cyan text-cyber-cyan transition-all duration-300"
              title={soundEnabled ? 'Mute Background Music' : 'Unmute Background Music'}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            <button
              onClick={handleThemeToggle}
              onMouseEnter={() => audio.playHover()}
              className={`p-2 border rounded-full transition-all duration-300 ${
                darkMode
                  ? 'border-cyber-purple/20 hover:bg-cyber-purple/10 hover:border-cyber-purple text-cyber-purple'
                  : 'border-amber-500/20 hover:bg-amber-500/10 hover:border-amber-500 text-amber-500'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={() => {
                audio.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              onMouseEnter={() => audio.playHover()}
              className="p-2 border border-white/10 rounded-full hover:bg-white/5 text-white lg:hidden transition-all duration-300"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 w-full mt-2 glass-panel border border-cyber-cyan/20 rounded-2xl p-6 lg:hidden flex flex-col space-y-4 font-space shadow-2xl animate-fade-in">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => audio.playHover()}
                className="text-gray-300 hover:text-cyber-cyan text-base py-2 border-b border-white/5 transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                audio.playClick();
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="py-2.5 px-4 bg-cyber-cyan text-black font-mono font-bold rounded-xl text-sm flex items-center justify-center gap-2"
            >
              <FileText size={16} /> VIEW RESUME PDF
            </button>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
