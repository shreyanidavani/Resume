import React, { useState } from 'react';
import { audio } from '../utils/audio';
import { Mail, Phone, MapPin, Send, CheckCircle, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isFocused, setIsFocused] = useState({ name: false, email: false, message: false });
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      label: 'Email Address',
      value: 'shreyanidavani203@gmail.com',
      href: 'mailto:shreyanidavani203@gmail.com',
      icon: <Mail className="text-cyber-cyan" size={18} />
    },
    {
      label: 'Phone Contact',
      value: '+91 6362220448',
      href: 'tel:6362220448',
      icon: <Phone className="text-cyber-purple" size={18} />
    },
    {
      label: 'Office Location',
      value: 'Belagavi, Karnataka, India',
      href: '#',
      icon: <MapPin className="text-cyber-pink" size={18} />
    }
  ];

  const handleFocus = (field) => {
    setIsFocused(prev => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    if (!formState[field]) {
      setIsFocused(prev => ({ ...prev, [field]: false }));
    }
  };

  const handleChange = (e, field) => {
    setFormState(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    audio.playClick();
    
    // Success feedback
    setSubmitted(true);
    
    // Blast confetti!
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#00f0ff', '#bd00ff', '#ff007a']
    });

    setFormState({ name: '', email: '', message: '' });
    setIsFocused({ name: false, email: false, message: false });

    // Reset success message
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-cyber-dark grid-bg font-outfit">
      {/* Background glow shadow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-cyber-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl w-[90%] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-cyan font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_11: SECURE PIPELINE
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            CONTACT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">ME</span>
            <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-cyan to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT: CONTACT CODES */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel border border-white/5 p-8 rounded-2xl">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white tracking-wider">
                System Coordinates
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                Connect through the secure system terminals below. Responses are typically compiled and returned within 24 operational hours.
              </p>

              {/* Coordinates List */}
              <div className="space-y-5 pt-4">
                {contactInfo.map((info, idx) => (
                  <a
                    key={idx}
                    href={info.href}
                    onClick={() => audio.playClick()}
                    onMouseEnter={() => audio.playHover()}
                    className="flex gap-4 items-center p-3 bg-white/[0.01] border border-white/5 rounded-xl hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 group"
                  >
                    <div className="p-2.5 bg-white/5 border border-white/5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      {info.icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                        {info.label}
                      </div>
                      <div className="text-xs md:text-sm font-semibold text-white tracking-wide group-hover:text-cyber-cyan transition-colors duration-300">
                        {info.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Visual cyber map dashboard */}
            <div className="border border-white/5 bg-cyber-dark/80 p-4 rounded-xl relative overflow-hidden flex flex-col justify-between h-32 select-none font-mono text-[9px] text-gray-600 mt-8">
              <div className="scanner-line absolute left-0 w-full opacity-20" />
              <div className="flex justify-between items-center text-cyber-cyan/60 font-bold">
                <span>SECURE_LOCATION.MAP</span>
                <span>STATE: ACTIVE</span>
              </div>
              <div className="space-y-1">
                <div>LATITUDE: 15.8497° N</div>
                <div>LONGITUDE: 74.4977° E</div>
                <div>GEOLOCATION: BELAGAVI, KARNATAKA, IND</div>
              </div>
              <div className="flex justify-between items-end border-t border-white/5 pt-2">
                <span>COORD_VERIFIED</span>
                <span className="text-green-500 flex items-center gap-0.5"><ShieldCheck size={10} /> ENCRYPTED</span>
              </div>
            </div>
          </div>

          {/* RIGHT: PREMIUM NEON FORM */}
          <div className="lg:col-span-7 glass-panel border border-white/5 p-8 rounded-2xl relative flex flex-col justify-center min-h-[400px]">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center space-y-4 animate-fade-in py-12">
                <CheckCircle size={48} className="text-cyber-cyan animate-pulse" />
                <h3 className="text-xl font-bold font-orbitron text-white tracking-wider">
                  TRANSMISSION COMPLETED
                </h3>
                <p className="text-xs text-gray-400 max-w-xs font-space leading-relaxed">
                  Your message payload has been securely routed to Shreya's inbox. Synchronizing logs. Thank you!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-xl font-bold text-white tracking-wider mb-2">
                  Direct Pipeline Terminal
                </h3>

                {/* Name Input */}
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none font-space text-xs tracking-wider ${
                      isFocused.name || formState.name
                        ? 'top-[-8px] text-[10px] text-cyber-cyan px-1.5 bg-cyber-dark/80 rounded border border-cyber-cyan/20'
                        : 'top-3.5 text-gray-500'
                    }`}
                  >
                    IDENTIFIER (NAME)
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onFocus={() => handleFocus('name')}
                    onBlur={() => handleBlur('name')}
                    onChange={(e) => handleChange(e, 'name')}
                    className={`w-full px-4 py-3.5 bg-white/5 border rounded font-space text-xs text-white focus:outline-none transition-all duration-300 ${
                      isFocused.name ? 'border-cyber-cyan shadow-[0_0_10px_rgba(0,240,255,0.15)] bg-white/[0.02]' : 'border-white/5'
                    }`}
                  />
                </div>

                {/* Email Input */}
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none font-space text-xs tracking-wider ${
                      isFocused.email || formState.email
                        ? 'top-[-8px] text-[10px] text-cyber-purple px-1.5 bg-cyber-dark/80 rounded border border-cyber-purple/20'
                        : 'top-3.5 text-gray-500'
                    }`}
                  >
                    TRANSMISSION ROUTE (EMAIL)
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onFocus={() => handleFocus('email')}
                    onBlur={() => handleBlur('email')}
                    onChange={(e) => handleChange(e, 'email')}
                    className={`w-full px-4 py-3.5 bg-white/5 border rounded font-space text-xs text-white focus:outline-none transition-all duration-300 ${
                      isFocused.email ? 'border-cyber-purple shadow-[0_0_10px_rgba(189,0,255,0.15)] bg-white/[0.02]' : 'border-white/5'
                    }`}
                  />
                </div>

                {/* Message Input */}
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-300 pointer-events-none font-space text-xs tracking-wider ${
                      isFocused.message || formState.message
                        ? 'top-[-8px] text-[10px] text-cyber-pink px-1.5 bg-cyber-dark/80 rounded border border-cyber-pink/20'
                        : 'top-3.5 text-gray-500'
                    }`}
                  >
                    MESSAGE PAYLOAD
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={formState.message}
                    onFocus={() => handleFocus('message')}
                    onBlur={() => handleBlur('message')}
                    onChange={(e) => handleChange(e, 'message')}
                    className={`w-full px-4 py-3.5 bg-white/5 border rounded font-space text-xs text-white focus:outline-none transition-all duration-300 resize-none ${
                      isFocused.message ? 'border-cyber-pink shadow-[0_0_10px_rgba(255,0,122,0.15)] bg-white/[0.02]' : 'border-white/5'
                    }`}
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  onMouseEnter={() => audio.playHover()}
                  className="w-full py-3.5 bg-gradient-to-r from-cyber-electric via-cyber-purple to-cyber-pink text-white rounded font-space font-bold tracking-widest text-xs hover:shadow-[0_0_20px_rgba(189,0,255,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  TRANSMIT PAYLOAD <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
