import React, { useState } from 'react';
import { audio } from '../utils/audio';
import { X, Download, Printer, ExternalLink, GraduationCap, Code2, Briefcase, Mail, Phone, MapPin, Award, Check } from 'lucide-react';
import shreyaPhoto from '../assets/profile';

const ResumeModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    audio.playClick();
    window.print();
  };

  const handleCopyEmail = () => {
    audio.playClick();
    navigator.clipboard.writeText('shreyanidavani203@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in font-outfit">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-cyber-dark border border-cyber-cyan/30 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.15)] flex flex-col overflow-hidden">
        
        {/* Header Bar */}
        <div className="p-5 bg-cyber-cardDark border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-cyber-cyan/40 bg-cover bg-center" style={{ backgroundImage: `url('${shreyaPhoto}')` }} />
            <div>
              <h3 className="font-orbitron font-extrabold text-white text-base md:text-lg tracking-wider flex items-center gap-2">
                SHREYA NIDAVANI <span className="text-xs font-mono text-cyber-cyan px-2 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/30">RESUME.PDF</span>
              </h3>
              <p className="text-xs text-gray-400 font-mono">Information Science Engineer • CGPA: 9.40</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              onMouseEnter={() => audio.playHover()}
              className="px-3 py-1.5 bg-cyber-cyan/10 border border-cyber-cyan/30 hover:border-cyber-cyan text-cyber-cyan rounded-md text-xs font-mono font-bold transition-all flex items-center gap-1.5"
              title="Print / Save as PDF"
            >
              <Printer size={14} /> PRINT / PDF
            </button>
            <button
              onClick={() => {
                audio.playClick();
                onClose();
              }}
              onMouseEnter={() => audio.playHover()}
              className="p-2 border border-white/10 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/10 bg-black/40 px-5 gap-2 font-mono text-xs overflow-x-auto">
          {['Overview', 'Academics', 'Projects & Work', 'Technical Stack'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                audio.playClick();
                setActiveTab(tab);
              }}
              className={`py-3 px-4 font-semibold transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab
                  ? 'border-cyber-cyan text-cyber-cyan bg-cyber-cyan/5'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Modal Body Content */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 text-gray-300">
          
          {activeTab === 'Overview' && (
            <div className="space-y-6 animate-fade-in">
              {/* Executive Summary */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                <h4 className="font-orbitron font-bold text-cyber-cyan text-sm tracking-wider uppercase">// EXECUTIVE SUMMARY</h4>
                <p className="text-sm leading-relaxed text-gray-300">
                  Motivated Information Science student at KLS Gogte Institute of Technology (CGPA: 9.40) with strong practical expertise in Java, Data Structures, Algorithms, MySQL, and Modern React Frontend Engineering. Proven track record of building production-grade web applications and leading team hackathons.
                </p>
              </div>

              {/* Contact & Links Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs">
                    <Mail size={14} className="text-cyber-cyan" />
                    <span className="truncate">shreyanidavani203@gmail.com</span>
                  </div>
                  <button onClick={handleCopyEmail} className="text-[10px] text-cyber-cyan hover:underline font-mono">
                    {copied ? <Check size={12} /> : 'COPY'}
                  </button>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center gap-2 text-xs">
                  <Phone size={14} className="text-cyber-purple" />
                  <span>+91 6362220448</span>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-center gap-2 text-xs">
                  <MapPin size={14} className="text-cyber-pink" />
                  <span>Belagavi, Karnataka</span>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center font-mono">
                <div className="p-4 rounded-xl border border-cyber-cyan/30 bg-cyber-cyan/5">
                  <div className="text-2xl font-black text-white font-orbitron">9.40</div>
                  <div className="text-[10px] text-cyber-cyan mt-1">B.E. CGPA</div>
                </div>
                <div className="p-4 rounded-xl border border-cyber-purple/30 bg-cyber-purple/5">
                  <div className="text-2xl font-black text-white font-orbitron">96%</div>
                  <div className="text-[10px] text-cyber-purple mt-1">PUC 12th Score</div>
                </div>
                <div className="p-4 rounded-xl border border-cyber-pink/30 bg-cyber-pink/5">
                  <div className="text-2xl font-black text-white font-orbitron">94%</div>
                  <div className="text-[10px] text-cyber-pink mt-1">SSLC 10th Score</div>
                </div>
                <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5">
                  <div className="text-2xl font-black text-white font-orbitron">10+</div>
                  <div className="text-[10px] text-amber-400 mt-1">Projects Built</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Academics' && (
            <div className="space-y-4 animate-fade-in">
              <h4 className="font-orbitron font-bold text-cyber-cyan text-sm tracking-wider uppercase">// ACADEMIC TIMELINE</h4>
              
              <div className="space-y-4 font-outfit">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-cyber-cyan/30 flex justify-between items-start">
                  <div>
                    <h5 className="font-bold text-white text-base">B.E. in Information Science and Engineering</h5>
                    <p className="text-xs text-cyber-cyan font-mono mt-0.5">KLS Gogte Institute of Technology, Belagavi</p>
                    <p className="text-xs text-gray-400 mt-2">Core: Data Structures, Object Oriented Programming, DBMS, Web Development</p>
                  </div>
                  <div className="text-right font-mono">
                    <span className="px-2 py-1 bg-cyber-cyan/20 text-cyber-cyan rounded text-xs font-bold">CGPA: 9.40</span>
                    <p className="text-[10px] text-gray-500 mt-1">2023 - 2027</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex justify-between items-start">
                  <div>
                    <h5 className="font-bold text-white text-base">Pre-University Course (12th Grade)</h5>
                    <p className="text-xs text-gray-400 font-mono mt-0.5">PCMB Stream</p>
                  </div>
                  <div className="text-right font-mono">
                    <span className="px-2 py-1 bg-cyber-purple/20 text-cyber-purple rounded text-xs font-bold">96.00%</span>
                    <p className="text-[10px] text-gray-500 mt-1">2022</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex justify-between items-start">
                  <div>
                    <h5 className="font-bold text-white text-base">SSLC (10th Grade)</h5>
                    <p className="text-xs text-gray-400 font-mono mt-0.5">State Board</p>
                  </div>
                  <div className="text-right font-mono">
                    <span className="px-2 py-1 bg-cyber-pink/20 text-cyber-pink rounded text-xs font-bold">94.00%</span>
                    <p className="text-[10px] text-gray-500 mt-1">2020</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Projects & Work' && (
            <div className="space-y-4 animate-fade-in">
              <h4 className="font-orbitron font-bold text-cyber-pink text-sm tracking-wider uppercase">// FEATURED PROJECTS & INTERNSHIP</h4>
              
              <div className="p-4 rounded-xl bg-white/[0.02] border border-cyber-pink/30 space-y-2">
                <div className="flex justify-between items-center">
                  <h5 className="font-bold text-white text-base">Recipe Management System</h5>
                  <span className="text-xs font-mono text-cyber-pink">Full Stack</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Developed a web application for creating, updating, and deleting recipe entries with full CRUD capabilities, secure user login, and live search filtering.
                </p>
                <div className="flex gap-2 pt-1 font-mono text-[10px]">
                  <span className="px-2 py-0.5 bg-white/5 rounded text-gray-400">Java</span>
                  <span className="px-2 py-0.5 bg-white/5 rounded text-gray-400">React.js</span>
                  <span className="px-2 py-0.5 bg-white/5 rounded text-gray-400">MySQL</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex justify-between items-center">
                  <h5 className="font-bold text-white text-base">Software Development Internship</h5>
                  <span className="text-xs font-mono text-cyber-cyan">Industry Experience</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Gained practical software craftsmanship skills, built object-oriented modules in Java, and optimized SQL database queries for web components.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'Technical Stack' && (
            <div className="space-y-4 animate-fade-in font-mono text-xs">
              <h4 className="font-orbitron font-bold text-cyber-purple text-sm tracking-wider uppercase">// TECHNICAL SKILL MATRIX</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="text-cyber-cyan font-bold block">PROGRAMMING & DATA STRUCTURES</span>
                  <ul className="space-y-1 text-gray-300">
                    <li>• Java (Advanced OOP & Collections)</li>
                    <li>• Data Structures & Algorithms</li>
                    <li>• Problem Solving (LeetCode / Hackerrank Silver)</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="text-cyber-purple font-bold block">WEB & DATABASE</span>
                  <ul className="space-y-1 text-gray-300">
                    <li>• React.js & Modern JavaScript (ES6+)</li>
                    <li>• HTML5, CSS3, Tailwind CSS</li>
                    <li>• MySQL Database Architecture</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-cyber-cardDark border-t border-white/10 flex justify-between items-center font-mono text-xs text-gray-400">
          <span>KLS GIT • SHREYA NIDAVANI</span>
          <button
            onClick={() => {
              audio.playClick();
              onClose();
            }}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded transition-all font-bold"
          >
            CLOSE PREVIEW
          </button>
        </div>

      </div>

    </div>
  );
};

export default ResumeModal;
