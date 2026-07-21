import React, { useState } from 'react';
import { audio } from '../utils/audio';
import { Award, Eye, X, ShieldCheck, CheckCircle } from 'lucide-react';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = [
    {
      title: 'Java Programming Foundations',
      issuer: 'RineX AI Technologies',
      credentialId: 'RX-JV-2023-908',
      date: 'Dec 2023',
      img: 'https://images.unsplash.com/photo-1589330694653-ded6df53f7ee?auto=format&fit=crop&q=80&w=600',
      desc: 'Completed training in core Java principles, inheritance hierarchies, interface structures, and multithreaded workflows.'
    },
    {
      title: 'Data Structures and Algorithms',
      issuer: 'NPTEL (Syllabus Aligned)',
      credentialId: 'NP-DSA-2024-510',
      date: 'April 2024',
      img: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=600',
      desc: 'Comprehensive syllabus covering trees, graphs, hashing tables, dynamic programming arrays, and sorting algorithm analysis.'
    },
    {
      title: 'Responsive Web Design',
      issuer: 'Developer Alliance',
      credentialId: 'DA-RWD-2024-112',
      date: 'Jan 2024',
      img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600',
      desc: 'Mastered responsive flexboxes, CSS grids, media queries, HTML5 semantic nodes, and viewport optimizations.'
    }
  ];

  const handleCardClick = (cert) => {
    audio.playClick();
    setSelectedCert(cert);
  };

  const handleCloseModal = () => {
    audio.playClick();
    setSelectedCert(null);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-cyber-dark/50 grid-bg font-outfit">
      {/* Background glow shadow */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyber-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl w-[90%] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-pink font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_09: VERIFIED CREDENTIALS
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            CERTIFICATES <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-pink to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Certificate Deck Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              onClick={() => handleCardClick(cert)}
              onMouseEnter={() => audio.playHover()}
              className="glass-panel border border-white/5 rounded-2xl overflow-hidden hover:border-cyber-pink/30 hover:shadow-[0_0_20px_rgba(255,0,122,0.06)] hover:scale-[1.02] transition-all duration-300 group cursor-pointer"
            >
              {/* Card Image Cover */}
              <div className="h-44 overflow-hidden relative border-b border-white/5 bg-gray-900">
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                  style={{ backgroundImage: `url(${cert.img})` }}
                />
                {/* Scanner sweep line over certificate cover */}
                <div className="scanner-line absolute left-0 w-full opacity-40" />
                
                {/* View Overlay icon */}
                <div className="absolute inset-0 bg-cyber-dark/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-3 bg-cyber-pink text-white rounded-full shadow-[0_0_15px_#ff007a] scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Eye size={18} />
                  </div>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 space-y-3">
                <span className="inline-flex items-center gap-1 text-[8px] font-mono tracking-widest text-cyber-pink uppercase font-semibold">
                  <Award size={10} /> {cert.issuer}
                </span>
                
                <h3 className="text-sm font-extrabold text-white tracking-wide group-hover:text-cyber-pink transition-colors duration-300">
                  {cert.title}
                </h3>

                <div className="flex justify-between items-center text-[9px] font-mono text-gray-500">
                  <span>DATE: {cert.date}</span>
                  <span className="text-cyber-cyan flex items-center gap-0.5"><ShieldCheck size={10} /> VERIFIED</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Preview Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4 bg-cyber-dark/95 backdrop-blur-md animate-fade-in font-outfit">
          <div className="relative w-full max-w-2xl glass-panel border border-cyber-pink/30 p-6 md:p-8 rounded-2xl shadow-2xl space-y-6 flex flex-col">
            
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 p-1.5 border border-white/5 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-cyber-pink/15 border border-cyber-pink/30 text-cyber-pink rounded-xl shrink-0">
                <Award size={24} />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg md:text-xl font-extrabold text-white tracking-wide">
                  {selectedCert.title}
                </h3>
                <p className="text-xs font-mono text-cyber-pink">
                  Issued by: {selectedCert.issuer}
                </p>
              </div>
            </div>

            {/* Simulated certificate vector graphics */}
            <div className="border border-white/5 bg-cyber-dark p-6 rounded-xl relative overflow-hidden flex flex-col justify-between h-56 select-none font-orbitron">
              {/* Scanline sweep */}
              <div className="scanner-line absolute left-0 w-full opacity-30" />
              
              <div className="flex justify-between items-start">
                <span className="text-[8px] font-mono text-gray-500">CREDENTIAL_RECORD.SYS</span>
                <CheckCircle size={22} className="text-cyber-pink" />
              </div>

              <div className="text-center space-y-2">
                <div className="text-[8px] font-mono text-gray-400">THIS CERTIFICATE PROVES RECOGNITION OF</div>
                <div className="text-sm md:text-base text-white tracking-widest font-black">SHREYA NIDAVANI</div>
                <div className="text-[7px] text-gray-500 max-w-sm mx-auto leading-relaxed font-sans mt-2">
                  for successfully satisfying all criteria and examinations required by {selectedCert.issuer} for {selectedCert.title} validation.
                </div>
              </div>

              <div className="flex justify-between items-end border-t border-white/5 pt-3 text-[7px] font-mono text-gray-500">
                <span>CRED_ID: {selectedCert.credentialId}</span>
                <span>DATE: {selectedCert.date}</span>
              </div>
            </div>

            {/* Decription */}
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              {selectedCert.desc}
            </p>

            {/* Verify Action button */}
            <div className="pt-4 border-t border-white/5 flex justify-end">
              <button
                onClick={() => {
                  audio.playClick();
                  alert('Verification call completed. Credentials matches online system registry.');
                }}
                className="px-5 py-2 bg-cyber-pink text-white rounded text-xs font-mono font-bold tracking-widest hover:shadow-[0_0_12px_rgba(255,0,122,0.4)] transition-all duration-300"
              >
                VERIFY CREDENTIALS
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
