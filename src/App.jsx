import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import OpeningCinematic from './components/OpeningCinematic';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Coursework from './components/Coursework';
import PersonalSkills from './components/PersonalSkills';
import Certificates from './components/Certificates';
import LiveCoding from './components/LiveCoding';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Chatbot from './components/Chatbot';
import ResumeModal from './components/ResumeModal';

function App() {
  const [cinematicComplete, setCinematicComplete] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Smooth Scroll Initialization with Lenis
  useEffect(() => {
    if (!cinematicComplete) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [cinematicComplete]);

  // Dark/Light Class Setter
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.backgroundColor = '#08080a';
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      root.style.backgroundColor = '#f3f4f6';
    }
  }, [darkMode]);

  return (
    <>
      {!cinematicComplete ? (
        <OpeningCinematic onComplete={() => setCinematicComplete(true)} />
      ) : (
        <div className={`transition-colors duration-500 ${
          darkMode ? 'bg-cyber-dark text-white' : 'bg-cyber-light text-gray-900'
        }`}>
          {/* Glowing cursor follower */}
          <CustomCursor />

          {/* Navigation Bar */}
          <Navbar 
            soundEnabled={soundEnabled} 
            setSoundEnabled={setSoundEnabled} 
            darkMode={darkMode} 
            setDarkMode={setDarkMode} 
            onOpenResume={() => setIsResumeOpen(true)}
          />

          {/* Main Portfolio Sections */}
          <main>
            <Hero onOpenResume={() => setIsResumeOpen(true)} />
            <About onOpenResume={() => setIsResumeOpen(true)} />
            <Education />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Coursework />
            <PersonalSkills />
            <Certificates />
            <LiveCoding />
            <Contact />
          </main>

          {/* Interactive Resume Modal */}
          <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

          {/* Chatbot System */}
          <Chatbot />

          {/* System Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
